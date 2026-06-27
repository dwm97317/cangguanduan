# PDA 扫描单号时自动拍照 - 功能规划

**状态：已实现（激光扫码时自动拍照，支持 Scanner 广播收图 / TH-PlatformSDK / plus.camera）**

- **方案 3**：仓管设置中「PDA 扫描单号时自动拍照」开关已保留。
- **扫码**：仍由 `qs-scanlistener` 接收 PDA 激光扫码，仅激光扫码（`scan(code)`）时触发自动拍照。
- **拍照来源**：仅使用 **Scanner 广播收图**（4.2 自动回传）。若在约 800ms 内收到 `com.ubx.scanner_capture_image_result` 广播的图片路径则上传该图；**不支持的设备不调起相机**（无 TH-PlatformSDK / plus.camera 回退）。

## Scanner 广播收图与 platform_sdk（重要）

部分 PDA 设备要求**应用内必须集成** Scanner SDK 的 **platform_sdk jar**（如 `sdk/Scanner-SDK-20241121(2)/lib/platform_sdk_v3.1.221124.jar`），系统扫描服务才会响应配置广播并回传 `com.ubx.scanner_capture_image_result`；未集成时可能**无法收到广播图片**。

- **已提供原生插件占位**：`nativeplugins/Scanner-SDK`，需按其中 `android/README.txt` 的步骤：
  1. 将 `platform_sdk_v3.1.221124.jar` 放入 `android/libs/`；
  2. 使用 Android Studio 制作包含该 jar 与占位 Module 的 **aar**，放入 `android/`；
  3. 在 manifest.json → App 原生插件配置中勾选 **Scanner-SDK**，重新打自定义基座或云打包。
- 集成完成后，页面侧仍使用 `utils/scanner-broadcast-image.js` 发送配置与接收广播，无需调用插件 JS 接口。

## TH-PlatformSDK 集成说明（可选，当前未用于自动拍照）

若使用项目提供的 `sdk/UNI-APP SDK2025-09-23` 技术说明与示例：

1. 将 **UniPluginScanSDK-xxx.aar**（基础 SDK，含扫码与 acquireImage 拍照）放入 `main_shopkeeper/nativeplugins/TH-PlatformSDK/android/` 目录。
2. 在 HBuilderX 中制作 **自定义调试基座**（见 SDK 目录下 `RedMe(重要).md`）。
3. 使用该自定义基座运行/打包后，激光扫码触发自动拍照时将优先调用 SDK 的 `acquireImage` 获取图片路径并上传。

未集成 AAR 时，TH-PlatformSDK 相关能力不可用（当前自动拍照仅用广播收图，不调起相机）。

## 一、需求简述

在 PDA 设备上使用**扫码入库**（如 `cangkuyuan_saomaruku` 发货仓扫码入库）时，希望**扫描包裹单号后自动调起相机拍照**，减少“扫完码再点一次拍照”的步骤，提升入库效率。

---

## 二、现状梳理

### 2.1 当前扫码入库流程（cangkuyuan_saomaruku）

| 步骤 | 说明 |
|------|------|
| 1 | 输入/扫描包裹单号 → `scan(code)`（PDA 用 `qs-scanlistener`）或 `getScancode()`（摄像头扫码） |
| 2 | 调用 `rukusaomas(code)` → 请求 `checkPack` 校验包裹 |
| 3 | 若开启“拍照上传”（`keeper.fahuocang.is_photo==1`），页面上展示“拍照上传”区域，用户需**手动点击**“+”调用 `toSelectImage()` |
| 4 | `uni.chooseImage({ sourceType: ['album', 'camera'] })` 选择相册或相机，上传后写入 `imageSrc` / `imageIds` |
| 5 | 提交入库时，若 `is_photo_force==1` 则校验必须至少有一张照片 |

### 2.2 PDA 扫码方式

- **APP-PLUS** 下使用组件：`<qs-scanlistener @scan="scan">`，通过 Android 广播接收扫码结果（广播动作在仓管设置里可选：优博讯、智联天地、新大陆等）。
- 扫码结果统一进入 `scan(code)`，再执行 `that.danhao = code; that.rukusaomas(code);`。

### 2.3 涉及页面

- **发货仓扫码入库**：`pages/cangkuyuans/cangkuyuan_saomaruku/cangkuyuan_saomaruku.vue`
- **直邮扫码入库**：`pages/cangkuyuans/cangkuyuan_directsaomaruku/cangkuyuan_directsaomaruku.vue`
- **到达仓扫码入库**：`pages/cangkuyuans/cangkuyuan_haiwaisaomaruku/cangkuyuan_saomaruku.vue`

三处逻辑类似，若需统一体验，可一并支持“扫描单号后自动拍照”。

---

## 三、方案规划

### 方案一：扫码成功后自动调起相机（推荐）

**思路**：在“扫码并校验包裹成功”后，若开启“扫描单号时自动拍照”，则**自动调起相机拍一张**，拍完沿用现有上传逻辑写入当前包裹的 `imageSrc` / `imageIds`。

**要点**：

- **触发时机**：`rukusaomas` 请求成功且 `res.data.code == 1` 时（即已识别到预登记或已存在包裹）。
- **调起方式**：`uni.chooseImage({ count: 1, sourceType: ['camera'] })`，仅相机，不出现相册选择，符合 PDA 手持拍照场景。
- **上传**：在 `chooseImage` 的 `success` 里复用现有 `uploadImgFile`，将返回的 `file_path` / `file_id`  push 到 `imageSrc` / `imageIds`。
- **用户取消**：若用户取消拍照，不强制，仍可后续手动点击“拍照上传”补拍。
- **防抖**：可加短延时（如 300–500ms）再调起相机，避免与页面刷新、toast 等冲突。

**适用端**：建议仅 **APP-PLUS** 生效（PDA 多为 APP），可通过 `#ifdef APP-PLUS` 或运行时判断实现；小程序/H5 可不自动调起相机，保持原有点击拍照即可。

**配置**：需要增加“扫描单号时自动拍照”开关，见下文配置设计。

---

### 方案二：仅“预登记”或仅“已存在”时自动拍照（可选策略）

在方案一基础上，用配置控制**仅在部分业务状态下自动拍照**：

- **仅预登记（新单）**：`res.data.data.is_pre == 0` 时自动拍照，已存在包裹不自动拍。
- **仅已存在包裹**：`res.data.data.is_pre == 1` 时自动拍照（补拍场景）。
- **不区分**：只要 `code == 1` 就自动拍照（实现最简单）。

产品可根据实际作业习惯选择其一，默认建议“不区分”或“仅预登记”。

---

### 方案三：通过仓管/后端配置开关

**位置建议**：

- **前端仓管设置**（`pages/shopsetting/shopsetting.vue`）：增加一项“PDA 扫描单号时自动拍照”，保存到 `uni.setStorageSync('shopsetting', ...)`，例如 `shopsetting.auto_photo_on_scan = 0/1`。
- **或后端配置**：若已有仓管/发货仓配置接口（如 `api/page/service` 返回的 `keeper.fahuocang`），可增加字段如 `is_auto_photo_on_scan`，前端根据该字段决定是否在扫码成功后调起相机。

**逻辑**：  
仅当 **“入库需拍照”已开启**（`keeper.fahuocang.is_photo == 1`）且 **“扫描单号时自动拍照”开启** 时，才执行自动调起相机，避免在不需要拍照的仓库也弹相机。

---

### 方案四：PDA 物理按键/扫码枪配置（补充）

部分 PDA 支持“扫码后发送自定义按键或广播”。若设备支持，可配置为“扫码后发送某按键”，APP 监听该按键再调起相机。该方式依赖设备厂商能力，可作为后续增强，与方案一并行。

---

## 四、推荐实现步骤（按方案一 + 方案三）

1. **配置项**
   - 在仓管设置页增加“PDA 扫描单号时自动拍照”开关（或由后端 `keeper.fahuocang` 提供），并持久化（本地或跟随接口）。
2. **cangkuyuan_saomaruku.vue**
   - 在 `rukusaomas` 的 `checkPack` 成功回调（`res.data.code == 1`）中：
     - 判断当前为 APP-PLUS、且“入库需拍照”开启、且“扫描单号时自动拍照”开启；
     - 满足时，`setTimeout` 约 400ms 后调用 `uni.chooseImage({ count: 1, sourceType: ['camera'] })`；
     - 在 `chooseImage` 的 `success` 中循环调用现有 `uploadImgFile`，将结果 push 到 `imageSrc` / `imageIds`。
3. **可选**：对直邮入库、到达仓入库同一逻辑复制或抽成 mixin/公共方法，保持行为一致。
4. **测试**
   - 真机 PDA：扫单号 → 应自动弹出相机 → 拍一张 → 上传成功并显示在“拍照上传”区域；
   - 关闭“扫描单号时自动拍照”或“入库需拍照”时，不自动弹相机；
   - 用户取消拍照时，仍可手动点击“+”补拍，提交逻辑不变。

---

## 五、注意事项

- **权限**：APP 需已有相机权限，首次可引导用户授权。
- **Scanner 广播收图（4.2）**：仅当设备支持（Android 11+、OS 2024+）并发送带图广播时，才会自动上传扫码图。条码往往先通过 `qs-scanlistener` 到达，图片广播可能稍晚，因此会**先等 800ms** 再检查是否收到广播图片；**不支持的设备不会调起相机**，用户可手动点击“拍照上传”补拍。
- **调试广播**：真机调试时可在 logcat 中搜索 `[ScannerBroadcast]`，若看到 `received: barcode=xxx imageName=xxx` 说明设备已发送广播；若始终无该日志，多为设备/系统不支持 4.2 或未正确配置扫描头。

**日志标签说明（logcat 过滤 `[ScannerBroadcast]`）：**

| 日志内容 | 含义 |
|----------|------|
| `enableAutoSendImage: 已发送配置广播` | 页面 onShow 时已向系统发送 4.2 配置广播 |
| `registerImageReceiver: 准备注册接收器` | 即将注册结果接收器 |
| `registerImageReceiver: 已注册成功` | 接收器注册成功，可接收扫码+图片广播 |
| `onReceive 收到广播 action=xxx` | 收到任意一条匹配的广播（先于解析） |
| `onReceive 解析结果: barcode=xxx imageName=xxx imagePath=xxx` | 解析出条码和图片路径，即将回调页面 |
| `扫码入库页 onShow: 开启自动拍照且入库需拍照` | 满足条件，已调用 enable + register |
| `扫码入库页 收到广播回调: barcode=xxx imagePath=xxx` | 页面收到广播回调，设置 lastBroadcastImagePath 并调用 rukusaomas |
| `rukusaomas 成功 fromPdaLaser: lastBroadcastImagePath=xxx` | 校验包裹成功，当前是否有广播图路径 |
| `立即上传广播图片` / `上传延迟收到的广播图片` | 使用广播图上传，不调起相机 |
| `800ms 后 lastBroadcastImagePath=null`、`未收到广播图片，不调起相机` | 未收到广播图，不调起相机 |
| `unregisterImageReceiver: 已注销接收器` | 页面 onUnload 时已注销接收器 |
- **体验**：自动拍照为“补充一张”，若业务需要多张，用户仍可通过“拍照上传”继续添加；若需“每次扫单只允许一张”，需在产品上明确并在逻辑上限制（如清空旧图或仅保留最新一张）。
- **与现有逻辑一致**：`imageIds` 提交给 `inStoragePlus` 的规则不变，无需改后端接口，仅在前端增加一次“扫码成功后的自动拍照+上传”即可。

---

## 六、小结

| 项目     | 说明 |
|----------|------|
| 功能目标 | PDA 扫描包裹单号后，自动调起相机拍一张并上传，减少一次点击 |
| 推荐方案 | 扫码校验成功（code==1）后，若开启“扫描单号时自动拍照”且开启“入库需拍照”，则延迟调起 `uni.chooseImage` 仅相机，拍完复用现有上传与提交逻辑 |
| 配置     | 仓管设置或后端增加“扫描单号时自动拍照”开关，仅当“入库需拍照”开启时生效 |
| 适用范围 | 建议仅 APP-PLUS（PDA）；可同步应用到发货仓/直邮/到达仓三个扫码入库页 |

如需，我可以再按“步骤 1–4”在 `cangkuyuan_saomaruku.vue` 里写出具体修改位置和代码片段（含配置读取与 `rukusaomas` 内调用自动拍照的示例）。
