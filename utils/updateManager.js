/**
 * 应用更新管理器
 * 支持App端热更新和小程序版本检查
 */

import versionManager from './versionManager.js';

class UpdateManager {
    constructor() {
        this.isApp = false;
        this.isMiniProgram = false;
        this.isH5 = false;
        this.initPlatform();
    }

    // 初始化平台判断
    initPlatform() {
        // #ifdef APP-PLUS
        this.isApp = true;
        // #endif
        
        // #ifdef MP-WEIXIN
        this.isMiniProgram = true;
        // #endif
        
        // #ifdef H5
        this.isH5 = true;
        // #endif
    }

    /**
     * 检查应用更新
     */
    async checkUpdate() {
        // 检查是否需要检查更新
        if (!versionManager.shouldCheckUpdate()) {
            console.log('未到检查更新时间');
            return;
        }

        // 检查网络状态
        const networkInfo = await versionManager.checkNetworkStatus();
        if (!networkInfo.isConnected) {
            console.log('网络未连接，跳过更新检查');
            return;
        }

        if (this.isApp) {
            this.checkAppUpdate();
        } else if (this.isMiniProgram) {
            this.checkMiniProgramUpdate();
        } else if (this.isH5) {
            this.checkH5Update();
        }

        // 更新最后检查时间
        versionManager.updateLastCheckTime();
    }

    /**
     * App端热更新检查
     */
    checkAppUpdate() {
        // #ifdef APP-PLUS
        const app = getApp();
        const currentVersion = plus.runtime.version;
        const currentVersionCode = plus.runtime.versionCode;
        
        console.log('当前版本:', currentVersion, '版本号:', currentVersionCode);
        
        // 检查是否有新版本
        plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
            this.requestUpdateInfo(widgetInfo.version, widgetInfo.versionCode);
        });
        // #endif
    }

    /**
     * 请求服务器检查更新信息
     */
    requestUpdateInfo(currentVersion, currentVersionCode) {
        const app = getApp();
        const platformInfo = versionManager.getPlatformInfo();
        
        uni.request({
            url: app.globalData.api_root + 'app/checkUpdate',
            method: 'POST',
            data: {
                version: currentVersion,
                versionCode: currentVersionCode,
                platform: this.isApp ? 'app' : (this.isMiniProgram ? 'miniprogram' : 'h5'),
                ...platformInfo
            },
            success: (res) => {
                if (res.data.code === 200) {
                    const serverVersion = res.data.data;
                    const updateInfo = versionManager.checkForUpdate(serverVersion);
                    console.log(url,999)
                    if (updateInfo.hasUpdate) {
                        // 保存版本信息
                        versionManager.saveVersionInfo(updateInfo);
                        this.showUpdateDialog(updateInfo);
                    } else {
                        console.log('当前已是最新版本');
                    }
                }
            },
            fail: (err) => {
                console.log('检查更新失败:', err);
            }
        });
    }

    /**
     * 显示更新对话框
     */
    showUpdateDialog(updateInfo) {
        const title = updateInfo.isForceUpdate ? '强制更新' : '发现新版本';
        const content = versionManager.getUpdateMessage(updateInfo);
        
        uni.showModal({
            title: title,
            content: content,
            showCancel: !updateInfo.isForceUpdate,
            confirmText: '立即更新',
            cancelText: '稍后再说',
            success: (res) => {
                if (res.confirm) {
                    this.downloadUpdate(updateInfo);
                } else if (updateInfo.isForceUpdate) {
                    // 强制更新时，用户取消则退出应用
                    this.exitApp();
                }
            }
        });
    }

    /**
     * 下载更新包
     */
    downloadUpdate(updateInfo) {
        if (this.isApp) {
            this.downloadAppUpdate(updateInfo);
        } else if (this.isMiniProgram) {
            this.downloadMiniProgramUpdate(updateInfo);
        }
    }

    /**
     * App端下载更新包
     */
    downloadAppUpdate(updateInfo) {
        // #ifdef APP-PLUS
        uni.showLoading({
            title: '正在下载更新...',
            mask: true
        });

        const downloadTask = uni.downloadFile({
            url: updateInfo.downloadUrl,
            success: (res) => {
                uni.hideLoading();
                if (res.statusCode === 200) {
                    this.installAppUpdate(res.tempFilePath, updateInfo);
                } else {
                    uni.showToast({
                        title: '下载失败',
                        icon: 'none'
                    });
                }
            },
            fail: (err) => {
                uni.hideLoading();
                uni.showToast({
                    title: '下载失败',
                    icon: 'none'
                });
            }
        });

        // 监听下载进度
        downloadTask.onProgressUpdate((res) => {
            const progress = Math.round(res.progress);
            uni.showLoading({
                title: `下载中 ${progress}%`,
                mask: true
            });
        });
        // #endif
    }

    /**
     * 安装App更新包
     */
    installAppUpdate(filePath, updateInfo) {
        // #ifdef APP-PLUS
        if (updateInfo.updateType === 'wgt') {
            // 热更新安装
            plus.runtime.install(filePath, {
                force: true
            }, () => {
                uni.showToast({
                    title: '更新成功',
                    icon: 'success',
                    complete: () => {
                        plus.runtime.restart();
                    }
                });
            }, (err) => {
                uni.showToast({
                    title: '安装失败',
                    icon: 'none'
                });
            });
        } else {
            // APK安装
            plus.runtime.openFile(filePath, {}, (err) => {
                uni.showToast({
                    title: '请手动安装',
                    icon: 'none'
                });
            });
        }
        // #endif
    }

    /**
     * 小程序更新检查
     */
    checkMiniProgramUpdate() {
        // #ifdef MP-WEIXIN
        if (uni.canIUse('getUpdateManager')) {
            const updateManager = uni.getUpdateManager();
            
            updateManager.onCheckForUpdate((res) => {
                console.log('检查更新结果:', res.hasUpdate);
            });

            updateManager.onUpdateReady(() => {
                uni.showModal({
                    title: '更新提示',
                    content: '新版本已经准备好，是否重启应用？',
                    success: (res) => {
                        if (res.confirm) {
                            updateManager.applyUpdate();
                        }
                    }
                });
            });

            updateManager.onUpdateFailed(() => {
                uni.showToast({
                    title: '更新失败',
                    icon: 'none'
                });
            });
        }
        // #endif
    }

    /**
     * H5端更新检查
     */
    checkH5Update() {
        // 检查是否有新版本
        this.requestUpdateInfo('1.0.0', 1);
    }

    /**
     * 小程序下载更新
     */
    downloadMiniProgramUpdate(updateInfo) {
        // #ifdef MP-WEIXIN
        const updateManager = uni.getUpdateManager();
        updateManager.applyUpdate();
        // #endif
    }

    /**
     * 退出应用
     */
    exitApp() {
        // #ifdef APP-PLUS
        plus.runtime.quit();
        // #endif
    }

    /**
     * 获取当前版本信息
     */
    getCurrentVersion() {
        // #ifdef APP-PLUS
        return {
            version: plus.runtime.version,
            versionCode: plus.runtime.versionCode
        };
        // #endif
        
        // #ifdef MP-WEIXIN
        return {
            version: '1.0.0', // 小程序版本从app.json获取
            versionCode: 1
        };
        // #endif
        
        return {
            version: '1.0.0',
            versionCode: 1
        };
    }
}

export default new UpdateManager();
