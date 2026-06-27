<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 130rpx;">
            <view class="cangkuyuan_saomaruku_center">
                <view class="cangkuyuan_saomaruku_item2">
                    <view class="cangkuyuan_saomaruku_item1_cont">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img186.png'"></image>
                            <text>{{ $t('包裹单号') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <input type="text" :placeholder="$t('请输入包裹单号')" @blur="getdanhao" :data-type="type" :value="scanCodeMsg" />
                            <view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancode" :data-type="type">
                                <image :src="imgUrl+'/dzx_img196.png'" ></image>
                                <text>{{ $t('扫码') }}</text>
                            </view>
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img187.png'"></image>
                            <text>{{ $t('入库仓库') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <text>{{ arrlist.storage.shop_name }}</text>
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show!=1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img188.png'"></image>
                            <text>{{ $t('所属用户ID') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="text" @input="yonghuidFun" :placeholder="$t('请输入所属用户ID')" :value="yonghuid" />
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show!=0">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img188.png'"></image>
					        <text>{{ $t('用户CODE') }}</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @input="userCodeFun" :placeholder="$t('请输入用户CODE')" :value="userCode" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img186.png'"></image>
					        <text>{{ $t('集运路线') }}</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r" >
					        <input type="text" disabled="true" :placeholder="$t('请输入集运路线')" v-model="linename" />
					    </view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img189.png'"></image>
                            <text>{{ $t('所在货架') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <input type="text" :placeholder="$t('包裹不在货架上')" :value="scanCodeMsghuojia" @blur="suozaihuojia" />
                            <view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancodehuojia">
                                <image :src="imgUrl+'/dzx_img196.png'"></image>
                                <text>{{ $t('扫码') }}</text>
                            </view>
                        </view>
                    </view>
		
                    <view class="cangkuyuan_saomaruku_item1_cont">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img190.png'"></image>
                            <text>{{ $t('重量') }}({{weight_mode.unit}})</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="text" :placeholder="$t('请输入包裹重量')+(weight_mode.unit)" @input="zhongliangFun" :value="arrlist.weight" />
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont2" :style="type != 1 ? 'border:none' : ''">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img191.png'"></image>
                            <text>{{ $t('包裹体积(选填)') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r4">
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('长') }}</view>
                                <input type="text" :placeholder="$t('单位')+':' + setting.size_mode.unit" @input="changFun" :value="arrlist.length" />
                            </view>
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('宽') }}</view>
                                <input type="text" :placeholder="$t('单位')+':' + setting.size_mode.unit" @input="kuanFun" :value="arrlist.width" />
                            </view>
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('高') }}</view>
                                <input type="text" :placeholder="$t('单位')+':' + setting.size_mode.unit" @input="gaoFun" :value="arrlist.height" />
                            </view>
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont2">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img30.png'"></image>
					        <text>{{ $t('订单备注') }}</text>
					    </view>
					    <view class="baoguo_item2_cont_txt">
					        <textarea @input="shangpinbeizhuFun" :placeholder="arrlist.remark?arrlist.remark:$t('请填写备注')" name="" id="" cols="30" rows="10"></textarea>
					    </view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img192.png'"></image>
                            <text>{{ $t('拍照上传') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r5" @click="toSelectImage()">
							
                            <view  v-for="item in imageSrc" :key="index" class="cangkuyuan_saomaruku_item2_r5_img" >
								<image :src="item"></image>
                            </view>

							<view class="cangkuyuan_saomaruku_item2_r5_img" >
								<image :src="imgUrl+'/dzx_img193.png'"></image>
							</view>
                        </view>
                    </view>
                </view>
                <view class="baoguo_btns">
                    <view class="baoguo_btns_posi">
                        <view class="baoguo_btn" @tap="saomarukugo">{{ $t('确认入库') }}</view>
                    </view>
                </view>
				<!-- #ifdef APP-PLUS -->
				<qs-scanlistener @scan="scan"></qs-scanlistener>
				<!-- #endif -->
            </view>
        </view>
    </view>
</template>

<script>
// pages/shouye/shouye_zkc/shouye_zkc.js
const app = getApp();

let request = require('../../../utils/require');
let thPlatformSDK = require('../../../utils/th-platform-sdk');

export default {
    data() {
        return {
            navH: 0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            leixing: 0,
			setting:uni.getStorageSync('setting'),
			remark: "",
            //0是扫码入库，1是扫码下架，2是扫码修改
            type: 0,
			weight_mode:uni.getStorageSync('weight_mode'),
			price_mode:uni.getStorageSync('price_mode'),
            //1是仓库员，2是分拣员，3是打包员
            rukudanhao: '',

            scanCodeMsg: '',

            arrlist: {
                storage: {
                    shop_name: '',
					shop_id:0,
                },
					
                weight: '',
                length: '',
                width: '',
                height: ''
            },

            suozaihuojias: '',
			shangpinnames: '请选择商品品类',
			shangpinids: '',
            //所在货架
            scanCodeMsghuojia: '',

            //扫码货架
            huojialist: '',

            zhongliang: '',
            chang: '',
            kuan: '',
            gao: '',
            fenjianhuojia: {},
            yonghuid: '',
			userCode:'',
            is_pre: 0, //没有找到
            length: '',
            width: '',
            kuaidiid: '',
            danhao: '',
			imageSrc:[],
			imageIds:[],
			shujulister:[],
			cunruid: [],
			linename:'',
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
		console.log(options,99999);
        var that = this;
        that.leixing = options.id
		that.type = options.type
		that.scanCodeMsg = options.scanCode
        that.rukudanhaoFun();
		that.getshangpinpinlei();
		if(options.scanCode != '' && options.scanCode !=undefined){
			that.huojiabaoguo(options.scanCode);		
		}
    },
    onShow() {
        var that = this;
		let pages = getCurrentPages();
		let currPage = pages[pages.length-1];
		if (currPage.ids) {
		    this.shangpinids = currPage.ids
			//返回商品品类
			this.shangpinnames = currPage.names //返回商品品类
		}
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
    onUnload: function () {
	},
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
		scan(code) {
			var that = this;
			that.scanCodeMsg = code;
			that.danhao = code;
			that.rukusaomas(code, { fromPdaLaser: true });
		},
		//商品品类
		shangpinpinlei() {
		    uni.navigateTo({
		        url: '../../home/baoguoyubao/shangpinpinlei/shangpinpinlei' 
		    });
		},
        yonghuidFun(e) {
			console.log(e)
            this.yonghuid = e.detail.value
        },
		userCodeFun(e) {
		    this.userCode = e.detail.value
		},
        saomarukugo2() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                id: that.arrlist.id,
                shelf_id: that.fenjianhuojia.shelf_id,
                length: that.chang,
                width: that.kuan,
                height: that.gao,
                weight: that.zhongliang
            };

            if (data.id) {
                if (data.shelf_id) {
                    if ((data.length != '' && data.width != '' && data.height != '') || data.weight != '') {
                        request.post(`index.php?s=/api/userOpration/checkUpShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                            if (res.data.code == 1) {
                                uni.showToast({
                                    title: res.data.data
                                });
                                setTimeout(() => {
                                    uni.navigateBack({
                                        delta: 0
                                    });
                                }, 1000);
                                console.log(res, 're??');
                            } else {
                            }
                        });
                    } else {
                        uni.showToast({
                            title: '重量与包裹体积必填一项',
                            icon: 'none'
                        });
                    }
                } else {
                    uni.showToast({
                        title: '请先扫描货架',
                        icon: 'none'
                    });
                }
            } else {
                uni.showToast({
                    title: '请先扫描包裹',
                    icon: 'none'
                });
            }
        },

        //分拣包裹
        huojiabaoguo(e) {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                code: e
            };
            request.post(`index.php?s=/api/Useropration/checkPackInStorage&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.zhongliang = res.data.data.weight
					that.zlength = res.data.data.length
					that.zwidth= res.data.data.width
					that.zgao = res.data.data.height
					that.zyonghuid = res.data.data.member_id
					that.zuserCode = res.data.data.user_code
					that.zarrlist = res.data.data
                } else {
                    that.sarrlist =  {}
					that.yonghuid=''
					that.userCode=''
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },

        //分拣货架
        huojialistFun(e) {
            console.log(e, 'e????jianhuo');
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                code: e
            };
            request.post(`index.php?s=/api/Useropration/getShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.huojialist = res.data.data.shelf_unit_code
					that.scanCodeMsghuojia = res.data.data.shelf_unit_code
					that.fenjianhuojia = res.data.data
                    console.log(res.data.data, 're??');
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },
		//获取分类
		getshangpinpinlei() {
		    var that = this;
		    var data = {};
		    request.get(`index.php?s=/api/package/hotcategory&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            this.shujulister= res.data.data
		            console.log(res.data, 're?????');
		        }
		    });
		},

        //重量
        zhongliangFun(e) {
            this.zhongliang = e.detail.value
        },

        //长
        changFun(e) {
			console.log(e.detail.value)
            this.chang = e.detail.value
        },

        //宽
        kuanFun(e) {
            this.kuan = e.detail.value
        },

        //高
        gaoFun(e) {
            this.gao = e.detail.value
        },
		shangpinbeizhuFun(e) {
		    this.remark = e.detail.value
		},

        //所在货架
        suozaihuojia(e) {
            console.log(e, 'e????');
            this.scanCodeMsghuojia=  e.detail.value

            if (e.detail.value != '') {
                this.huojialistFun(e.detail.value);
            }
        },

        jumpzuo() {
            uni.navigateBack()
        },
		
		toSelectImage(){
			var that = this;
			uni.chooseImage({
					count: 9, // 最多可以选择的图片张数，默认9
					sizeType: ['original', 'compressed'], //original 原图，compressed 压缩图，默认二者都有
					sourceType: ['album', 'camera'], 
					success: function(res) {
						//判断图片格式
						uni.showLoading({
							title:that.$t('上传中...')
						})
						console.log(res,9999)
						// 检查所有图片大小
						for(var i=0;i<res.tempFiles.length;i++){
							if(res.tempFiles[i]['size']>2*1024*1024){
								uni.hideLoading();
								uni.showToast({
									title: that.$t('图片大小不能超过2M'),
									icon: 'none',
									duration: 3000
								});
								return;
							}
						}
						// 上传所有图片
						var uploadCount = 0;
						var totalCount = res.tempFiles.length;
						for(var i=0;i<res.tempFiles.length;i++){
							that.uploadImgFile(res.tempFiles[i], function() {
								uploadCount++;
								if(uploadCount >= totalCount) {
									uni.hideLoading();
								}
							})
						}
						// 如果没有图片需要上传，隐藏loading
						if(totalCount === 0) {
							uni.hideLoading();
						}
					}
				});
		},
		/** 上传本地图片路径到服务器并加入当前包裹的拍照列表（供 doLaserAutoPhoto 与广播收图共用）
		 *  silent: true 时静默上传，不弹 loading/toast，避免遮罩阻塞 PDA 键盘扫码事件 */
		uploadImagePath(path, silent) {
			var that = this;
			if (!path) return;
			console.log('[uploadImagePath] 开始上传(silent=' + !!silent + '): ' + path);
			if (!silent) uni.showLoading({ title: this.$t('上传中...') });
			uni.uploadFile({
				url: getApp().globalData['url'] + '/index.php?s=/api/upload/image&wxapp_id=' + uni.getStorageSync('web_id') + '&token=' + uni.getStorageSync('token'),
				filePath: path,
				name: 'iFile',
				success: function(res) {
					if (!silent) uni.hideLoading();
					console.log('[uploadImagePath] 上传响应: ' + res.data);
					var data = {};
					try { data = JSON.parse(res.data); } catch (e) {}
					if (data.code == 1 && data.data) {
						that.imageSrc.push(data.data.file_path);
						that.imageIds.push(data.data.file_id);
						console.log('[uploadImagePath] 上传成功: file_path=' + data.data.file_path + ' file_id=' + data.data.file_id);
						if (!silent) uni.showToast({ title: that.$t('拍照已上传'), icon: 'success' });
					} else {
						console.log('[uploadImagePath] 上传失败: ' + (data.msg || ''));
						if (!silent) uni.showToast({ title: data.msg || that.$t('上传失败'), icon: 'none' });
					}
				},
				fail: function(err) {
					if (!silent) uni.hideLoading();
					console.log('[uploadImagePath] 上传异常: ' + JSON.stringify(err));
					if (!silent) uni.showToast({ title: that.$t('上传失败'), icon: 'none' });
				}
			});
		},
		/** PDA 激光扫码时自动拍照：优先广播收图路径，其次 TH-PlatformSDK.acquireImage，否则 plus.camera（仅 APP 生效） */
		doLaserAutoPhoto() {
			var that = this;
			// #ifdef APP-PLUS
			function uploadPath(path) {
				that.uploadImagePath(path);
			}
			if (thPlatformSDK.isAvailable()) {
				thPlatformSDK.captureImage(
					function(res) { uploadPath(res.path); },
					function(err) {
						uni.showToast({ title: (err && err.message) || that.$t('拍照失败'), icon: 'none' });
					}
				);
				return;
			}
			try {
				var cam = plus.camera.getCamera(2);
				var opt = { filename: '_doc/camera/' };
				if (cam.supportedImageResolutions && cam.supportedImageResolutions.length > 0) opt.resolution = cam.supportedImageResolutions[0];
				if (cam.supportedImageFormats && cam.supportedImageFormats.length > 0) opt.format = cam.supportedImageFormats[0];
				cam.captureImage(function(path) {
					uploadPath(path);
				}, function(err) {
					uni.showToast({ title: that.$t('拍照失败') || '拍照失败', icon: 'none' });
				}, opt);
			} catch (e) {
				uni.showToast({ title: that.$t('拍照不可用') || '拍照不可用', icon: 'none' });
			}
			// #endif
		},
		/** 手动点击拍照时调起相机（保留用于非激光扫码场景） */
		openCameraAndUpload() {
			var that = this;
			uni.chooseImage({
				count: 1,
				sourceType: ['camera'],
				success: function(res) {
					if (res.tempFiles && res.tempFiles.length > 0) {
						uni.showLoading({ title: that.$t('上传中...') });
						that.uploadImgFile(res.tempFiles[0], function() {
							uni.hideLoading();
						});
					}
				}
			});
		},
        uploadImgFile(filePath, callback){
			 var that = this;
			 console.log(filePath,77)
			 uni.uploadFile({
					url:app.globalData['url']+"/index.php?s=/api/upload/image&wxapp_id="+ uni.getStorageSync('web_id')+"&token="+uni.getStorageSync('token'),
					filePath: filePath.path,
					name: 'iFile',
					success: response => {
						let res = JSON.parse(response.data);
						if (res.code == 1) {
							that.imageSrc.push(res.data.file_path);
							that.imageIds.push(res.data.file_id);
						}
						console.log(that.imageSrc, '--666--res');
						// 调用回调函数
						if(callback && typeof callback === 'function') {
							callback();
						}
					},
					fail: err => {
						console.log('请求失败_______________', err);
						// 调用回调函数
						if(callback && typeof callback === 'function') {
							callback();
						}
					}
			    });
		},
        //确认入库按钮
        saomarukugo() {
            var that = this;
			var ids = [];
			if (this.cunruid.length != 0) {
				for (var i = 0; i < this.cunruid.length; i++) {				
				    ids.push(this.cunruid[i].id);
				}
				that.shangpinids = ids.toString()
			}
			var data = {
				token: uni.getStorageSync('token'),
				id: that.arrlist.id,
				user_id: that.yonghuid,
				user_Code:that.userCode,
				is_pre: that.is_pre,
				class_ids: that.shangpinids,
				length: that.chang,
				width: that.kuan,
				weight:that.zhongliang,
				height:that.gao,
				imageIds:that.imageIds,
				remark:that.remark,
				shelf_unit:that.fenjianhuojia.shelf_unit_id,
			};
            

            request.post(`index.php?s=/api/userOpration/inzyStoragePlus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    uni.showToast({
                        title: res.data.data
                    });
                    setTimeout(() => {
                        uni.navigateBack({
                            delta: 0
                        });
                    }, 1000);
                    console.log(res, 're??');
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },

        //上一个入库单号
        rukudanhaoFun() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/Useropration/lastEnterPack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.rukudanhao = res.data.data.express_num
                    console.log(res, 're??');
                }
            });
        },

        //入库扫码
        rukusaomas(e, opts) {
            var that = this;
            var fromPdaLaser = !!(opts && opts.fromPdaLaser);
            var data = {
                token: uni.getStorageSync('token'),
                code: e
            };
            request.post(`index.php?s=/api/userOpration/checkzPack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.is_pre = res.data.data.is_pre
					that.arrlist = res.data.data
					that.linename = res.data.data.line.name
					that.yonghuid = res.data.data.member_id
					that.userCode =res.data.data.user_code
					// that.width = res.data.data.width
					// that.height = res.data.data.height
					// that.length = res.data.data.length
					// that.weight = res.data.data.weight
					that.chang = res.data.data.length
					that.kuan = res.data.data.width
					that.gao = res.data.data.height
					that.zhongliang = res.data.data.weight
					that.remark = res.data.data.remark
                }else if (res.data.code == 2) {
					console.log(res.data.data,888)
                    that.is_pre= 0
					that.arrlist=res.data.data
					that.yonghuid = ""
					uni.showToast({
					    title: res.data.msg,
					    icon: 'none'
					}); 
                }else {
                    that.is_pre = 0
					that.kuaidiid = res.data.data.express_num
					that.arrlist = {}
					that.yonghuid = ""
                    // uni.showToast({
                    //     title: res.data.msg,
                    //     icon: 'none'
                    // }); 
                }
            });
        },

        getdanhao(e) {
			console.log(e)
            this.danhao = e.detail.value
			console.log(e.currentTarget.dataset,'333333');
            if (e.detail.value != '') {
                this.rukusaomas(e.detail.value);
            }
        },

        //扫码
        getScancode: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],

                success(res) {
                    //扫描成功
                    console.log(res); //输出回调信息

                    that.scanCodeMsg = res.result,
					that.danhao = res.result
					console.log(that.scanCodeMsg,9999); //输出回调信息
                    that.rukusaomas(res.result);
                }
            });
        },

        //所在货架扫码
        getScancodehuojia: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],

                success(res) {
                    //扫描成功
                    console.log(res); //输出回调信息
                    // that.setData({
                    //   scanCodeMsghuojia: res.result
                    // });

                    that.huojialistFun(res.result);
                }
            });
        },
		btnson(e) {
		    var that = this;
			var cunruids = that.cunruid;
			var shujulists = that.shujulister;
			if (cunruids.length == 0) {
				shujulists[e.currentTarget.dataset.index].is_show = true;
				 var items = {
					 id: e.currentTarget.dataset.id,
				 };
				that.cunruid = cunruids.concat(items)
				that.shujulister =  shujulists
				console.log(that.cunruid);
			}else{
				for (var i = 0; i < cunruids.length; i++) {
				    if (cunruids[i].id == e.currentTarget.dataset.id) {
				        cunruids.splice(i, 1);
				        shujulists[e.currentTarget.dataset.index].is_show= false;
				        that.cunruid = cunruids
				    } else {
				        var items = {
				            id: e.currentTarget.dataset.id,
				        };
				        that.cunruid = cunruids.concat(items)
				       shujulists[e.currentTarget.dataset.index].is_show = true;
				    }
				}
				
				console.log(that.cunruid,8976);
			}
			// that.setData({
			//     shujulister: shujulists
			// });
		},
    }
};
</script>
<style>
@import './cangkuyuan_saomaruku.css';
</style>
