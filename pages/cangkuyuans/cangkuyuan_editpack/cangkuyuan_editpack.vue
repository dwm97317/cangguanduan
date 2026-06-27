<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-top:' + 10 + 'px;padding-bottom: 130rpx;'">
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
                                <image :src="imgUrl+'/dzx_img196.png'"></image>
                                <text>{{ $t('扫码') }}</text>
                            </view>
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode.is_show!=1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img188.png'"></image>
                            <text>{{ $t('所属用户ID') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="text" @input="yonghuidFun" :placeholder="$t('请输入所属用户ID')" :value="yonghuid" />
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img188.png'"></image>
					        <text>{{ $t('上门取件费') }}</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @input="visitFreeFun" :placeholder="visitfree" value="" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.is_hotcategory==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l" style="width:175px;">
					        <image :src="imgUrl+'/dzx_img28.png'"></image>
					        <text>{{ $t('热门分类') }}</text>
					    </view>
					    <view class=".baoguo_item2_cont_r">
					        <view class="shangpinpinlei_cont_list">
					            <block v-for="(items, index) in shujulister" :key="index">
					                <view
					                    :class="'shangpinpinlei_cont_list_cont ' + (items.is_show ? 'ons' : '')"
					                    @tap="btnson"
					                    :data-name="items.name"
					                    :data-id="items.category_id"
					                    :data-index="index"
					                >
					                    {{ items.name }}
					                </view>
					            </block>
					        </view>
					    </view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="type != 0">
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
					        <text>{{ $t('包裹备注') }}</text>
					    </view>
					    <view class="baoguo_item2_cont_txt">
					        <textarea :value="remark" @input="shangpinbeizhuFun" :placeholder="$t('请输入备注...')" name="" id="" cols="30" rows="10"></textarea>
					    </view>
					</view>
                </view>
                <view class="baoguo_btns">
                    <view class="baoguo_btns_posi">
                        <view class="baoguo_btn" @tap="saomarukugo">{{ $t('确认入库') }}</view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
const app = getApp();
let request = require('../../../utils/require');

export default {
    data() {
        return {
            navH: 0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            leixing: 0,
			visitfree:0,
			setting:uni.getStorageSync('setting'),
			remark: "",
            //0是扫码入库，1是扫码下架，2是扫码修改
            type: 0,
			weight_mode:uni.getStorageSync('weight_mode'),
			price_mode:uni.getStorageSync('price_mode'),
			setting:uni.getStorageSync('setting'),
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
			packid:'',
            suozaihuojias: '',
			shangpinnames: this.$t('请选择商品品类'),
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
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
		console.log(options,99999);
        var that = this;
		that.huojiabaoguo(options.id);		
        that.packid = options.id
		// 给刚刚声明的变量附上全局获取的nav高度
		that.type = options.type
		that.scanCodeMsg = options.scanCode
        // that.rukudanhaoFun();
		that.getshangpinpinlei();
    },
    onShow() {
        var that = this;
		let pages = getCurrentPages();
		let currPage = pages[pages.length-1];
		if (currPage.ids) {
		    this.shangpinids = currPage.ids,
			//返回商品品类
			this.shangpinnames= currPage.names //返回商品品类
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
		//商品品类
		shangpinpinlei() {
		    uni.navigateTo({
		        url: '/pages/indexs/shangpinpinlei/shangpinpinlei'
		    });
		},
        yonghuidFun(e) {
            this.yonghuid = e.detail.value
        },
		userCodeFun(e) {
			this.userCode = e.detail.value
		},
		visitFreeFun(e){
			this.visitfree = e.detail.value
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
                            title: this.$t('重量与包裹体积必填一项'),
                            icon: 'none'
                        });
                    }
                } else {
                    uni.showToast({
                        title: this.$t('请先扫描货架'),
                        icon: 'none'
                    });
                }
            } else {
                uni.showToast({
                    title: this.$t('请先扫描包裹'),
                    icon: 'none'
                });
            }
        },

        //分拣包裹
        huojiabaoguo(e) {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                id: e
            };
            request.post(`index.php?s=/api/Useropration/getdetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
						that.remark = res.data.data.remark
						that.scanCodeMsg= res.data.data.express_num
                        that.zhongliang= res.data.data.weight
                        that.length= res.data.data.length
                        that.width= res.data.data.width
                        that.gao= res.data.data.height
                        that.yonghuid=  res.data.data.member_id
						that.userCode= res.data.data.user_code
                        that.arrlist= res.data.data
						that.visitfree= res.data.data.visit_free
						that.danhao= res.data.data.express_num
                } else {
                    that.arrlist = [];
					that.yonghuid = '';
					that.userCode = '';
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
					that.huojialist = res.data.data.shelf_unit_code,
					that.scanCodeMsghuojia = res.data.data.shelf_unit_code,
					that.fenjianhuojia = res.data.data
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
					that.shujulister = res.data.data
		        }
		    });
		},

        //重量
        zhongliangFun(e) {
            this.zhongliang = e.detail.value
        },

        //长
        changFun(e) {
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
            this.scanCodeMsghuojia =  e.detail.value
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
					sourceType: ['album', 'camera'], //album 从相册选图，camera 使用相机，默认二者都有。如需直接开相机或直接选相册，请只使用一个选项
					success: function(res) {
						//判断图片格式
						uni.showLoading({
							title:that.$t('上传中...')
						})
						console.log(res)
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
        uploadImgFile(filePath, callback){
			 var that = this;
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
				that.shangpinids= ids.toString()
			}

			var data = {
				token: uni.getStorageSync('token'),
				id:that.packid,
				express_num: that.danhao,
				length: that.chang,
				width: that.kuan,
				weight:that.zhongliang,
				height:that.gao,
				// imageIds:that.imageIds,
				remark:that.remark,
				visit_free:that.visitfree,
				// class_ids: that.shangpinids,
				// shop_id:that.arrlist.storage.shop_id,
				// shelf_unit:that.fenjianhuojia.shelf_unit_id,
			};
     

            request.post(`index.php?s=/api/userOpration/editpack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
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
                }
            });
        },

        //入库扫码
        rukusaomas(e) {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                code: e
            };
            request.post(`index.php?s=/api/userOpration/checkPack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
					that.is_pre = res.data.data.is_pre
					that.arrlist = res.data.data
					that.yonghuid = res.data.data.member_id
					that.userCode =res.data.data.user_code
             
                }else if (res.data.code == 2) {
					that.is_pre = 0
					that.arrlist = res.data.data
					that.yonghuid = ""
                }else {
					that.is_pre = 0
					that.kuaidiid = res.data.data.express_num
					that.arrlist = {}
					that.yonghuid =""
             
                }
            });
        },

        getdanhao(e) {
            this.danhao = e.detail.value
			console.log(e.currentTarget.dataset,'333333');
            if (e.detail.value != '') {
                if (e.currentTarget.dataset.type == 1) {
					console.log(2222,'2222');
                    //仓管
                    this.rukusaomas(e.detail.value);
                }

                if (e.currentTarget.dataset.type == 2) {
                    //分拣
                    this.huojiabaoguo(e.detail.value);
                }

                if (e.currentTarget.dataset.type == 3) {
                }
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

                  
                        that.scanCodeMsg=  res.result,
						that.danhao =res.result
                 
					console.log(that.scanCodeMsg,9999); //输出回调信息
                    if (e.currentTarget.dataset.type == 2) {
                        that.huojiabaoguo(res.result);
                    }

                    if (e.currentTarget.dataset.type == 1) {
                        that.rukusaomas(res.result);
                    } // wx.showToast({
                    //   title: '成功',
                    //   duration: 1000
                    // })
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
					 id: e.currentTarget.dataset.id
				 };
				that.cunruid = cunruids.concat(items);
				that.shujulister = shujulists;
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
		},
    }
};
</script>
<style>
@import './cangkuyuan_editpack.css';
</style>
