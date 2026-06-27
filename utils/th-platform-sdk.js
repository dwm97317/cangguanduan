/**
 * TH-PlatformSDK 封装（需自定义基座并放入 UniPluginScanSDK-xxx.aar）
 * 参考：sdk/UNI-APP SDK2025-09-23 开发文档与 ext-module-device-scan.nvue
 * 功能：扫码广播、openPreview(1) 打开预览、acquireImage(callback) 获取拍照路径
 */

let _module = null;

function getModule() {
	if (_module !== undefined) return _module;
	// #ifdef APP-PLUS
	try {
		_module = uni.requireNativePlugin('TH-PlatformSDK');
	} catch (e) {
		_module = null;
	}
	// #endif
	// #ifndef APP-PLUS
	_module = null;
	// #endif
	return _module;
}

/**
 * 是否支持 SDK 扫码/拍照（仅 Android 自定义基座且已集成 AAR 时为 true）
 */
function isAvailable() {
	return !!getModule();
}

/**
 * 调用 SDK 拍照并返回本地路径（不弹出相册选择）
 * @param {Function} successCallback - 成功回调，参数为 { path: string }
 * @param {Function} failCallback - 失败回调
 */
function captureImage(successCallback, failCallback) {
	const m = getModule();
	if (!m || !m.openPreview || !m.acquireImage) {
		if (failCallback) failCallback({ message: 'TH-PlatformSDK 不可用，请使用自定义基座并集成 UniPluginScanSDK aar' });
		return;
	}
	try {
		m.openPreview(1);
		m.acquireImage(function (res) {
			if (res && res.path && successCallback) {
				successCallback({ path: res.path });
			} else if (failCallback) {
				failCallback(res || { message: '未返回图片路径' });
			}
		});
	} catch (e) {
		if (failCallback) failCallback(e && e.message ? e : { message: String(e) });
	}
}

module.exports = {
	getModule,
	isAvailable,
	captureImage
};
