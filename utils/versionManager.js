/**
 * 版本管理工具类
 * 用于管理应用版本信息和更新策略
 */

class VersionManager {
    constructor() {
        this.versionConfig = {
            // 当前版本信息
            current: {
                version: '1.104',
                versionCode: 1104,
                buildTime: '2025-01-27'
            },
            // 更新策略配置
            updateStrategy: {
                // 检查更新间隔（小时）
                checkInterval: 24,
                // 是否在WiFi下自动下载
                autoDownloadOnWifi: true,
                // 是否强制更新
                forceUpdate: false,
                // 静默更新（不显示弹窗）
                silentUpdate: false
            }
        };
        
        this.storageKey = 'version_info';
        this.lastCheckTime = this.getLastCheckTime();
    }

    /**
     * 获取当前版本信息
     */
    getCurrentVersion() {
        return this.versionConfig.current;
    }

    /**
     * 检查是否需要检查更新
     */
    shouldCheckUpdate() {
        const now = Date.now();
        const interval = this.versionConfig.updateStrategy.checkInterval * 60 * 60 * 1000; // 转换为毫秒
        
        if (!this.lastCheckTime) {
            return true;
        }
        
        return (now - this.lastCheckTime) > interval;
    }

    /**
     * 更新最后检查时间
     */
    updateLastCheckTime() {
        this.lastCheckTime = Date.now();
        uni.setStorageSync('last_check_update_time', this.lastCheckTime);
    }

    /**
     * 获取最后检查时间
     */
    getLastCheckTime() {
        return uni.getStorageSync('last_check_update_time') || 0;
    }

    /**
     * 比较版本号
     * @param {string} version1 版本1
     * @param {string} version2 版本2
     * @returns {number} 1: version1 > version2, -1: version1 < version2, 0: 相等
     */
    compareVersion(version1, version2) {
        const v1Parts = version1.split('.').map(Number);
        const v2Parts = version2.split('.').map(Number);
        
        const maxLength = Math.max(v1Parts.length, v2Parts.length);
        
        for (let i = 0; i < maxLength; i++) {
            const v1Part = v1Parts[i] || 0;
            const v2Part = v2Parts[i] || 0;
            
            if (v1Part > v2Part) return 1;
            if (v1Part < v2Part) return -1;
        }
        
        return 0;
    }

    /**
     * 比较版本号（数字）
     * @param {number} versionCode1 版本号1
     * @param {number} versionCode2 版本号2
     * @returns {number} 1: versionCode1 > versionCode2, -1: versionCode1 < versionCode2, 0: 相等
     */
    compareVersionCode(versionCode1, versionCode2) {
        if (versionCode1 > versionCode2) return 1;
        if (versionCode1 < versionCode2) return -1;
        return 0;
    }

    /**
     * 检查是否有新版本
     * @param {Object} serverVersion 服务器版本信息
     * @returns {Object} 更新信息
     */
    checkForUpdate(serverVersion) {
        const current = this.getCurrentVersion();
        const hasVersionUpdate = this.compareVersion(serverVersion.version, current.version) > 0;
        const hasCodeUpdate = this.compareVersionCode(serverVersion.versionCode, current.versionCode) > 0;
        
        return {
            hasUpdate: hasVersionUpdate || hasCodeUpdate,
            isForceUpdate: serverVersion.forceUpdate || false,
            updateType: serverVersion.updateType || 'wgt', // wgt: 热更新, apk: 整包更新
            version: serverVersion.version,
            versionCode: serverVersion.versionCode,
            updateLog: serverVersion.updateLog || '优化体验，修复问题',
            downloadUrl: serverVersion.downloadUrl,
            fileSize: serverVersion.fileSize || 0,
            minVersion: serverVersion.minVersion || current.version
        };
    }

    /**
     * 保存版本信息到本地
     * @param {Object} versionInfo 版本信息
     */
    saveVersionInfo(versionInfo) {
        const info = {
            ...versionInfo,
            updateTime: Date.now()
        };
        uni.setStorageSync(this.storageKey, info);
    }

    /**
     * 获取本地保存的版本信息
     * @returns {Object} 版本信息
     */
    getLocalVersionInfo() {
        return uni.getStorageSync(this.storageKey) || {};
    }

    /**
     * 检查网络状态
     * @returns {Promise<Object>} 网络状态信息
     */
    checkNetworkStatus() {
        return new Promise((resolve) => {
            uni.getNetworkType({
                success: (res) => {
                    resolve({
                        networkType: res.networkType,
                        isWifi: res.networkType === 'wifi',
                        isConnected: res.networkType !== 'none'
                    });
                },
                fail: () => {
                    resolve({
                        networkType: 'unknown',
                        isWifi: false,
                        isConnected: false
                    });
                }
            });
        });
    }

    /**
     * 格式化文件大小
     * @param {number} bytes 字节数
     * @returns {string} 格式化后的大小
     */
    formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    /**
     * 获取更新提示内容
     * @param {Object} updateInfo 更新信息
     * @returns {string} 提示内容
     */
    getUpdateMessage(updateInfo) {
        const sizeText = updateInfo.fileSize > 0 ? `\n更新包大小：${this.formatFileSize(updateInfo.fileSize)}` : '';
        return `发现新版本 ${updateInfo.version}${sizeText}\n\n更新内容：\n${updateInfo.updateLog}`;
    }

    /**
     * 检查是否支持热更新
     * @returns {boolean} 是否支持
     */
    isHotUpdateSupported() {
        // #ifdef APP-PLUS
        return true;
        // #endif
        
        // #ifdef MP-WEIXIN
        return true;
        // #endif
        
        return false;
    }

    /**
     * 获取平台信息
     * @returns {Object} 平台信息
     */
    getPlatformInfo() {
        const systemInfo = uni.getSystemInfoSync();
        
        return {
            platform: systemInfo.platform,
            system: systemInfo.system,
            version: systemInfo.version,
            model: systemInfo.model,
            brand: systemInfo.brand,
            appVersion: this.getCurrentVersion().version,
            appVersionCode: this.getCurrentVersion().versionCode
        };
    }
}

export default new VersionManager();
