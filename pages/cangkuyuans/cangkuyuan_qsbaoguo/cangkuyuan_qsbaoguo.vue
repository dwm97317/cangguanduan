<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_qsbaoguo_center">
                <view class="cangkuyuan_qsbaoguo_item1">
                    <image :src="imgUrl+'/dzx_img182.png'"></image>
                    <text v-if="baoguozhuangtai != 2">{{ baoguozhuangtai == 0 ? $t('扫码或者输入快递单号操作下架'): $t('扫码或者输入快递单号进行包裹转移') }}</text>
                    <text v-if="baoguozhuangtai == 2">{{ $t('扫码或输入快递单号进行打包封箱') }}</text>
                </view>
                <view class="cangkuyuan_qsbaoguo_item2" v-if="baoguozhuangtai == 0">
                    <input type="text" :placeholder="$t('请输入包裹快递单号')" :value="chenggong" @blur="wenben" />
                </view>
                <view class="cangkuyuan_qsbaoguo_item2" v-if="baoguozhuangtai == 1">
                    <input type="text" :placeholder="$t('请输入包裹快递单号')" :value="saomazhuanyiwenben" @blur="saomazhuanyiwenbenFun" />
                </view>
                <view class="cangkuyuan_qsbaoguo_item2" v-if="baoguozhuangtai == 2">
                    <input type="text" :placeholder="$t('请输入包裹快递单号')" :value="saomafengxiangwenben" @blur="fengxiang" />
                </view>
                <view class="cangkuyuan_qsbaoguo_item2" v-if="baoguozhuangtai == 1" style="margin-top: 20rpx; text-align: center">
                    <text>{{ $t('货架号') }}：{{ huojialist.shelf_unit_no }}</text>
                </view>
                <view class="cangkuyuan_qsbaoguo_item3" v-if="baoguozhuangtai == 0">
                    <view class="cangkuyuan_qsbaoguo_item3_btn" @tap="querenxiajia">{{ $t('确认下架') }}</view>
                </view>
                <view class="cangkuyuan_qsbaoguo_item3" v-if="baoguozhuangtai == 1">
                    <view class="cangkuyuan_qsbaoguo_item3_btn" @tap="qudingzhuanyi">{{ $t('确定转移') }}</view>
                </view>
                <view class="cangkuyuan_qsbaoguo_item3" v-if="baoguozhuangtai == 2">
                    <view class="cangkuyuan_qsbaoguo_item3_btn" @tap="quedingfengxiang">{{ $t('确定封箱') }}</view>
                </view>
                <view class="cangkuyuan_qsbaoguo_item4" v-if="baoguozhuangtai == 0">
                    <view class="cangkuyuan_qsbaoguo_item4_btn" @tap="getScancode">
                        <image :src="imgUrl+'/dzx_img183.png'"></image>
                        <text>{{ $t('扫码下架') }}</text>
                    </view>
                </view>
				
                <view class="cangkuyuan_qsbaoguo_item4" v-if="baoguozhuangtai == 1">
                    <view class="cangkuyuan_qsbaoguo_item4_btn" @tap="getScancode2">
                        <image :src="imgUrl+'/dzx_img183.png'"></image>
                        <text>{{ saomazhuanyilist.id ? $t('扫货架码'): $t('扫包裹码') }}</text>
                    </view>
                </view>
                <view class="cangkuyuan_qsbaoguo_item4" v-if="baoguozhuangtai == 2">
                    <view class="cangkuyuan_qsbaoguo_item4_btn" @tap="getScancode3">
                        <image :src="imgUrl+'/dzx_img183.png'"></image>
                        <text>{{ $t('扫码封箱') }}</text>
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

export default {
    data() {
        return {
            navH: 0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            baoguozhuangtai: 0,

            //0是签收包裹，1是包裹转移，2是打包封箱
            scanCodeMsg: '',

            chenggong: '',
            chenggongid: '',

            saomazhuanyilist: {
                id: false
            },

            huojialist: {
                shelf_unit_no: ''
            },

            //扫码封箱
            saomafengxiangwenben: '',

            saomafengxianglist: '',
            fengxiangs: '',
            saomazhuanyiwenben: '',
            saomazhuanyi: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.baoguozhuangtai = options.type
    },
    onShow() {
        var that = this;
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
		scan(code) {
			var that = this;
			that.chenggong = code
			if (that.chenggong != '') {
			    this.saomaxiajia(that.chenggong);
			}
		},
        //确定转移
        qudingzhuanyi() {
            var that = this;
            var data = {
                id: that.saomazhuanyilist.id,
                token: uni.getStorageSync('token'),
                shelf_unit_id: that.huojialist.shelf_unit_id
            };

            if (that.saomazhuanyilist.id) {
                if (that.huojialist.shelf_unit_id) {
                    request.post(`index.php?s=/api/userOpration/packageMove&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                        if (res.data.code == 1) {
                            uni.showToast({
                                title: res.data.data
                            });
                            setTimeout(() => {
                                uni.navigateBack({
                                    delta: 0
                                });
                            }, 1000);
                        } else {
                            uni.showToast({
                                title: res.data.msg,
                                icon: 'none'
                            });
                        }
                    });
                } else {
                    uni.showToast({
                        title: this.$t('请先扫描或输入货架号'),
                        icon: 'none'
                    });
                }
            } else {
                uni.showToast({
                    title:  this.$t('请先扫描或输入包裹单号'),
                    icon: 'none'
                });
            }
        },

        fengxiang(e) {
            this.saomafengxiangwenben = e.detail.value
            if (e.detail.value != '') {
                this.saomafengxiang(e.detail.value);
            }
        },

        //确定封箱
        quedingfengxiang() {
            var that = this;
            var data = {
                code: that.saomafengxiangwenben,
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/userOpration/createdOrderByScan&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    uni.showToast({
                        title: res.data.data
                    });
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },

        //扫码封箱包裹
        saomafengxiang(e) {
            var that = this;
            var data = {
                code: e,
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/Useropration/checkPackInStorage&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.saomafengxianglist = res.data.data,
                    that.saomafengxiangwenben = res.data.data.express_num
                    console.log(res, 're???');
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },

        //扫码封箱
        getScancode3: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],

                success(res) {
                    //扫描成功
                    console.log(res); //输出回调信息

                    that.fengxiangs = res.result
                    that.saomafengxiang(res.result); // wx.showToast({
                    //   title: '成功',
                    //   duration: 1000
                    // })
                }
            });
        },

        //确认下架
        querenxiajia: function (e) {
            var that = this;
            var data = {
                id: that.chenggongid,
                token: uni.getStorageSync('token')
            };
			if (that.chenggongid == '') {
                uni.showToast({
                    title: this.$t('请先输入包裹单号'),
                    icon: 'none'
                });
				that.playmusic(2);
				return;
            } 
            if (that.chenggong == '') {
                uni.showToast({
                    title: this.$t('请先输入包裹单号'),
                    icon: 'none'
                });
				that.playmusic(2);
				return;
            } 
			request.post(`index.php?s=/api/userOpration/checkDownShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					uni.showToast({
						title: res.data.data
					});
					that.chenggongid = '';
					that.chenggong = '';
					that.playmusic(3);
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
					that.playmusic(2);
				}
			});
        },
		//播放音频
		playmusic(status) {
		  const music = uni.createInnerAudioContext(); // 创建音频上下文
		  music.autoplay = true;
		
		  if (status == 1) music.src = "/static/music/chenggong.mp3";
		  if (status == 2) music.src = "/static/music/shibai.mp3";
		  if (status == 3) music.src = "/static/music/yixiajia.mp3";
		
		  music.onCanplay(() => { // 确保音频可以播放
		    music.play();
		  });
		
		  // 不要立即置空，可以在播放结束后销毁（可选）
		  music.onEnded(() => {
		    music.destroy(); // 播放结束后销毁
		  });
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

                    that.scanCodeMsg = res.result
                    that.saomaxiajia(res.result); 
                }
            });
        },

        saomazhuanyiwenbenFun(e) {
            this.saomazhuanyiwenben = e.detail.value

            if (e.detail.value != '') {
                this.saomazhuanyiFun(e.detail.value);
            }
        },

        //扫码转移
        saomazhuanyiFun(e) {
            var that = this;
            var data = {
                code: e,
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/Useropration/checkPackInStorage&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.saomazhuanyilist = res.data.data,
                    that.saomazhuanyiwenben = res.data.data.express_num
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
					that.playmusic(2);
                }
            });
        },

        //扫码货架
        saomahuojia(e) {
            var that = this;
            var data = {
                code: e,
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/Useropration/getShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.huojialist = res.data.data
                    console.log(res, 're???');
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },

        //扫码
        getScancode2: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],

                success(res) {
                    //扫描成功
                    console.log(res); //输出回调信息
                    if (res.result) {
                        that.saomazhuanyi = res.result

                        if (that.saomazhuanyilist.id) {
                            that.saomahuojia(res.result);
                        } else {
                            that.saomazhuanyiFun(res.result);
                        }
                    } else {
                    }
                }
            });
        },

        wenben(e) {
            this.chenggong = e.detail.value

            if (e.detail.value != '') {
                this.saomaxiajia(e.detail.value);
            }
        },

        //扫码下架
        saomaxiajia(e) {
            var that = this;
            console.log(e, 'e???');
            var data = {
                code: e,
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/Useropration/checkPackInStorage&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.chenggong = res.data.data.express_num
                    that.chenggongid =  res.data.data.id
					
                } else {  
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
					that.playmusic(2);
                }
            });
        },

        jumpzuo() {
            uni.navigateBack()
        }
    }
};
</script>
<style>
@import './cangkuyuan_qsbaoguo.css';
</style>
