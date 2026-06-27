<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-bottom: 130rpx;'">
            <view class="dizhi_add_center">
					<view class="dizhi_add_list">
							<view class="dizhi_add_cont">
							    <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>{{ $t('扫码入库时用户信息是否自动清空') }}</view>
							    <view class="dizhi_add_cont_r">
							        <picker @change="bindPickerChangeMesaage" :value="mindex" :range="message">
							            <view class="baoguo_item2_cont_r">
							                <text>{{ message[mindex] }}</text>
							                <image :src="imgUrl+'/dzx_img25.png'"></image>
							            </view>
							        </picker>
							    </view>
							</view>
							<view class="dizhi_add_cont">
							    <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>{{ $t('默认语言') }}</view>
							    <view class="dizhi_add_cont_r">
							        <picker @change="bindPickerChangeLang" :value="lindex" :range="languages">
							            <view class="baoguo_item2_cont_r">
							                <text>{{ languages[lindex] }}</text>
							                <image :src="imgUrl+'/dzx_img25.png'"></image>
							            </view>
							        </picker>
							    </view>
							</view>
							<view class="dizhi_add_cont">
							    <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>{{ $t('PDA广播') }}</view>
							    <view class="dizhi_add_cont_r">
							        <picker @change="bindPickerChangePda" :value="pindex" :range="pdalist">
							            <view class="baoguo_item2_cont_r">
							                <text>{{ pdalist[pindex] }}</text>
							                <image :src="imgUrl+'/dzx_img25.png'"></image>
							            </view>
							        </picker>
							    </view>
							</view>
							<view class="dizhi_add_cont">
							    <view class="dizhi_add_cont_t1">{{ $t('PDA扫描单号时自动拍照') }}</view>
							    <view class="dizhi_add_cont_r">
							        <picker @change="bindPickerChangeAutoPhoto" :value="autoPhotoIndex" :range="autoPhotoOptions">
							            <view class="baoguo_item2_cont_r">
							                <text>{{ autoPhotoOptions[autoPhotoIndex] }}</text>
							                <image :src="imgUrl+'/dzx_img25.png'"></image>
							            </view>
							        </picker>
							    </view>
							</view>
							<view class="dizhi_add_cont_tip">{{ $t('说明：仅当后台仓管设置中已开启「是否需要拍照」时，自动拍照才会生效') }}</view>

                    <!-- 新增：应用更新设置 -->
                    <view class="dizhi_add_cont">
                        <view class="dizhi_add_cont_t1">{{ $t('应用更新') }}</view>
                        <view class="dizhi_add_cont_r">
                            <view class="dizhi_add_btns_small" @tap="checkUpdate">
                                {{ $t('检查更新') }}
                            </view>
                        </view>
                    </view>
                </view>

                <view class="dizhi_add_btn">
                    <view class="dizhi_add_btns" @tap="baocun">{{ $t('保存') }}</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
const app = getApp();
let request = require('../../utils/require');

	export default {
		data() {
			return {
				navH: 0,
				gaodu: app.globalData.height,
				gaodutops: app.globalData.top,
				imgUrl:app.globalData.imgUrl,
				height: 0,
				heights: 0,
				cindex:0,
				mindex:0,
				lindex:0,
				pindex:0,
				message:[this.$t('清空'),this.$t('不清空')],
				autoPhotoIndex: 0,
				autoPhotoOptions: [this.$t('关'), this.$t('开')],
				languages:[
					this.$t('简体中文'),
					this.$t('英文'),
					this.$t('泰语'),
					this.$t('韩语'),
					this.$t('繁体中文'),
					this.$t('越南语'),
					this.$t('俄语'),
			    ],
				pdalist:["优博讯i6310","优博讯i6310 pro","智联天地NT20","新大陆MT95L(新固件)",'新大陆MT95L(老固件)']
			}
		},
		/**
		 * 生命周期函数--监听页面加载
		 */
		onLoad(options) {
		    var that = this;
		},
		onShow() {
		    var that = this;
			var shopsetting = uni.getStorageSync("shopsetting") || {};
			this.mindex = shopsetting.mes_status ?? 0;
			this.pindex = shopsetting.pindex ?? 0;
			this.autoPhotoIndex = (shopsetting.auto_photo_on_scan !== undefined && shopsetting.auto_photo_on_scan !== null) ? Number(shopsetting.auto_photo_on_scan) : 0;
		},
		/**
		 * 生命周期函数--监听页面初次渲染完成
		 */
		onReady: function () {},
		/**
		 * 生命周期函数--监听页面隐藏
		 */
		onHide: function () {},
		/**
		 * 生命周期函数--监听页面卸载
		 */
		onUnload: function () {},
		/**
		 * 页面相关事件处理函数--监听用户下拉动作
		 */
		onPullDownRefresh: function () {},
		/**
		 * 页面上拉触底事件的处理函数
		 */
		onReachBottom: function () {},
		/**
		 * 用户点击右上角分享
		 */
		onShareAppMessage: function () {},
		methods: {
			//选择状态
			bindPickerChange: function (e) {
			    this.cindex = e.detail.value
			},
			//选择状态
			bindPickerChangeMesaage: function (e) {
			    this.mindex = e.detail.value
			},
			bindPickerChangeLang: function (e) {
			    this.lindex = e.detail.value
			},
			bindPickerChangePda: function (e) {
			    this.pindex = e.detail.value
			},
			bindPickerChangeAutoPhoto: function (e) {
			    this.autoPhotoIndex = e.detail.value
			},
			usernameFun(e) {
			    this.realname = e.detail.value
			},
			baocun(e) {
			    var that = this;
				// 确保 pindex 为数字（picker 返回的可能是字符串）
				var pindexNum = parseInt(that.pindex, 10);
				if (isNaN(pindexNum) || pindexNum < 0 || pindexNum >= that.pdalist.length) {
					uni.showToast({
						title: '请选择正确的PDA型号',
						icon: 'none'
					});
					return;
				}
				var data = {
					mes_status:that.mindex,
					lang:that.lindex,
					pindex:pindexNum,
					auto_photo_on_scan: parseInt(that.autoPhotoIndex, 10) || 0
				};
				switch(pindexNum) {
					case 0:
					case 1:
						// 优博讯、霍尼韦尔等品牌
						data['action'] = 'android.intent.ACTION_DECODE_DATA';
						data['label'] = 'barcode_string';
						break;
						
					case 2:
						// 自定义广播（用户自行配置）
						data['action'] = 'android.intent.action.RECEIVE_SCANDATA_BROADCAST';
						data['label'] = 'android.intent.extra.SCANDATA';
						break;
						
					case 3:
						// 新大陆 MT95L - 新固件
						data['action'] = 'nlscan.action.SCANNER_RESULT';
						data['label'] = 'SCAN_BARCODE1';
						break;
						
					case 4:
						// 新大陆 MT95L - 老固件
						data['action'] = 'com.android.server.scannerservice.broadcast';
						data['label'] = 'SCAN_BARCODE1';
						break;
				    }
				uni.setStorageSync("shopsetting",data);
				uni.showToast({
					title: '保存成功'
				});
				uni.hideLoading();
				//动态插入内容到i18n
				var type = 'zh'
				if(that.lindex==0){
					 type = 'zh'
				}
				if(that.lindex==1){
					 type = 'en'
				}
				if(that.lindex==2){
					 type = 'th'
				}
				if(that.lindex==3){
					 type = 'korean'
				}
				if(that.lindex==4){
					 type = 'traditional'
				}
				if(that.lindex==5){
					 type = 'vietnamese'
				}
				if(that.lindex==6){
					 type = 'russian'
				}
				//本地语言开关切换
				that.$i18n.locale = type;
				setTimeout(function(){
					uni.navigateBack(-1);
				},1000)
			},
			jumpzuo() {
			    uni.navigateBack()
			},

        // 新增：检查更新方法
        checkUpdate() {
            var that = this;
            uni.showLoading({
                title: that.$t('检查更新中...'),
                mask: true
            });

            // 动态导入更新管理器
            import('@/utils/updateManager.js').then(module => {
                const updateManager = module.default;

                // 获取当前版本信息
                const currentVersion = updateManager.getCurrentVersion();

                // 请求后端接口检查更新
                uni.request({
                    url: app.globalData.api_root + 'app_update/checkUpdate&wxapp_id=' + uni.getStorageSync('web_id'),
                    method: 'POST',
                    data: {
                        version: currentVersion.version,
                        versionCode: currentVersion.versionCode,
                        platform: 'app'
                    },
                    success: (res) => {
                        uni.hideLoading();

                        if (res.data.code === 200) {
                            const updateInfo = res.data.data;

                            if (updateInfo.hasUpdate) {
                                // 显示更新对话框
                                that.showUpdateDialog(updateInfo);
                            } else {
                                uni.showToast({
                                    title: that.$t('当前已是最新版本'),
                                    icon: 'success'
                                });
                            }
                        } else {
                            uni.showToast({
                                title: res.data.msg || that.$t('检查更新失败'),
                                icon: 'none'
                            });
                        }
                    },
                    fail: (err) => {
                        uni.hideLoading();
                        console.log('检查更新请求失败:', err);
                        uni.showToast({
                            title: that.$t('网络请求失败'),
                            icon: 'none'
                        });
                    }
                });
            }).catch(err => {
                uni.hideLoading();
                console.log('导入更新管理器失败:', err);
                uni.showToast({
                    title: that.$t('更新功能暂不可用'),
                    icon: 'none'
                });
            });
        },

        // 显示更新对话框
        showUpdateDialog(updateInfo) {
            const that = this;
            const title = updateInfo.forceUpdate ? that.$t('强制更新') : that.$t('发现新版本');
            const content = that.$t('发现新版本 {0}\n\n更新内容：\n{1}', [updateInfo.version, updateInfo.updateLog || that.$t('优化体验，修复问题')]);

            uni.showModal({
                title: title,
                content: content,
                showCancel: !updateInfo.forceUpdate,
                confirmText: that.$t('立即更新'),
                cancelText: that.$t('稍后再说'),
                success: (res) => {
                    if (res.confirm) {
                        that.downloadUpdate(updateInfo);
                    } else if (updateInfo.forceUpdate) {
                        // 强制更新时，用户取消则退出应用
                        that.exitApp();
                    }
                }
            });
        },

        // 下载更新
        downloadUpdate(updateInfo) {
            const that = this;
            uni.showLoading({
                title: that.$t('正在下载更新...'),
                mask: true
            });

            const downloadTask = uni.downloadFile({
                url: updateInfo.downloadUrl,
                success: (res) => {
                    uni.hideLoading();
                    if (res.statusCode === 200) {
                        that.installUpdate(res.tempFilePath, updateInfo);
                    } else {
                        uni.showToast({
                            title: that.$t('下载失败'),
                            icon: 'none'
                        });
                    }
                },
                fail: (err) => {
                    uni.hideLoading();
                    console.log('下载失败:', err);
                    uni.showToast({
                        title: that.$t('下载失败'),
                        icon: 'none'
                    });
                }
            });

            // 监听下载进度
            downloadTask.onProgressUpdate((res) => {
                const progress = Math.round(res.progress);
                uni.showLoading({
                    title: that.$t('下载中 {0}%', [progress]),
                    mask: true
                });
            });
        },

        // 安装更新
        installUpdate(filePath, updateInfo) {
            const that = this;
            // #ifdef APP-PLUS
            if (updateInfo.updateType === 'wgt') {
                // 热更新安装
                plus.runtime.install(filePath, {
                    force: true
                }, () => {
                    uni.showToast({
                        title: that.$t('更新成功'),
                        icon: 'success',
                        complete: () => {
                            plus.runtime.restart();
                        }
                    });
                }, (err) => {
                    uni.showToast({
                        title: that.$t('安装失败'),
                        icon: 'none'
                    });
                });
            } else {
                // APK安装
                plus.runtime.openFile(filePath, {}, (err) => {
                    uni.showToast({
                        title: that.$t('请手动安装'),
                        icon: 'none'
                    });
                });
            }
            // #endif

            // #ifdef H5
            uni.showToast({
                title: that.$t('请手动下载安装'),
                icon: 'none'
            });
            // #endif
        },

        // 退出应用
        exitApp() {
            // #ifdef APP-PLUS
            plus.runtime.quit();
            // #endif
        }
    }
}
</script>

<style>
    @import './shopsetting.css';

    /* 新增样式 */
    .dizhi_add_cont_tip {
        font-size: 24rpx;
        color: #999;
        padding: 8rpx 0 16rpx 0;
        line-height: 1.4;
    }
    .dizhi_add_btns_small {
        font-size: 28rpx;
        padding: 10rpx 20rpx;
        background: linear-gradient(180deg, #3174ff 0%, #1b66ff 100%);
        border-radius: 20rpx;
        text-align: center;
        font-weight: 400;
        color: #ffffff;
    }
</style>
