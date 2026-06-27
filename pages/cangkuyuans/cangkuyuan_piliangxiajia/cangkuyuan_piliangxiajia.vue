<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_qsbaoguo_center" style='margin-top: 20px;'>
                <view class="cangkuyuan_qsbaoguo_item2 display-flex" >
                    <input 
					ref="express" 
					type="text" 
					:placeholder="$t('请输入包裹快递单号')"  
					v-model.trim="chenggong"
					@blur="wenben"
					/>
                </view>
				<view class="cangkuyuan_qsbaoguo_item2"  style="margin-top: 20rpx; text-align: center">
				    <text>{{ $t('货架号') }}：{{ huojialist.shelf_unit_code }}</text>
				</view>
                <view class="cangkuyuan_qsbaoguo_item2" style="margin-top: 20rpx; display: flex; align-items: center;">
                    <checkbox-group @change="bindExclusiveLocationChange">
                        <label style="display: flex; align-items: center;">
                            <checkbox :checked="bindExclusiveLocation" value="bindExclusiveLocation" style="margin-right: 10rpx;" />
                            <text>{{ $t('绑定专属货位') }}</text>
                        </label>
                    </checkbox-group>
                </view>
                <view class="cangkuyuan_qsbaoguo_item3">
                    <view class="cangkuyuan_qsbaoguo_item3_btn" @tap="querenshangjia">{{ $t('确认上架') }}</view>
                </view>
                <view class="cangkuyuan_qsbaoguo_item4">
                    <view class="cangkuyuan_qsbaoguo_item4_btn" @tap="getScancode">
                        <image :src="imgUrl+'/dzx_img183.png'"></image>
                        <text>{{ huojialist.shelf_unit_code?$t('扫包裹单号'):$t('扫货架码')}}</text>
                    </view>
                </view>
            </view>
        </view>
		  <view class="saomaxiajia_item3">
		    <view class="saomaxiajia_item3_title">
		      <image :src="imgUrl+'/scan_title.png'"></image>
		      <text>{{ $t('包裹信息') }}</text>
		    </view>
		    <view class="saomaxiajia_item3_list">
		      <view class="saomaxiajia_item3_cont" v-for="(item, index) in scanCodeMsg" :key="index">
		        <view class="saomaxiajia_item3_t1"   :data-expnum="item">
		          <image :src="imgUrl+'/scan_package.png'"></image>
		          <text>{{ $t('单号') }}：</text>
		          {{ item }}
		        </view>
				<view class="deleteexp" @tap="deleteexpnum(index)">{{  $t('删除') }}</view>
		      </view>
			  
		    </view>
		
		  </view>
		  <!-- #ifdef APP-PLUS -->
		  <qs-scanlistener @scan="scan"></qs-scanlistener>
		  <!-- #endif -->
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
			cursor:0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            baoguozhuangtai: 0,

            scanCodeMsg: [],
			jid:'',
            chenggong: '',
            saomazhuanyilist: {
                id: false
            },
			shelf_unit_no:'',
			index: 0,  
			start_time: 0,  
			end_time: 0,  
            huojialist: {
                shelf_unit_no: '',
				shelf_unit_id:'',
				shelf_unit_code:''
            },
			bindExclusiveLocation: false, // 绑定专属货位复选框状态

            //扫码封箱
            saomafengxiangwenben: '',
			expressnum:'',
            saomafengxianglist: '',
            fengxiangs: '',
            saomazhuanyiwenben: '',
            saomazhuanyi: '',
			music:''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.jid = options.jid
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
			console.log(code,87654321)
			if(that.huojialist.shelf_unit_code == ''){
				that.saomahuojia(code);
				uni.showToast({
				    title: this.$t('读取到货架码'),
				    icon: 'none'
				});
			}else{
				var codemsg = that.scanCodeMsg;
				uni.showToast({
				    title: this.$t('读取到快递单'),
				    icon: 'none'
				});
				var b = codemsg.indexOf(code);
				if(b ==-1){
					codemsg.push(code);
				};
				that.scanCodeMsg = codemsg
			}
		},
        //确认上架
        querenshangjia: function () {
            var that = this;
            var data = {
				code: that.scanCodeMsg,
				shelf_unit_id:that.huojialist.shelf_unit_id,
                token: uni.getStorageSync('token'),
				bind_exclusive_location: that.bindExclusiveLocation ? 1 : 0
            };
			if(that.huojialist.shelf_unit_id ==''){
				uni.showToast({
				    title: this.$t('请先扫货架码'),
				    icon: 'none'
				});
				that.playmusic(2);
				return;
			}
            if (that.scanCodeMsg == '') {
                uni.showToast({
                    title: this.$t('请先输入包裹单号'),
                    icon: 'none'
                });
				that.playmusic(2);
				return;
            } else {
                request.post(`index.php?s=/api/userOpration/updatetoShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                    if (res.data.code == 1) {
						that.playmusic(3);
						that.scanCodeMsg = [];
						that.chenggong = '';
						that.huojialist.shelf_unit_code = "";
						that.huojialist.shelf_unit_id = "";
						uni.showToast({
						    title: res.data.data,
						});
                    } else {
                        uni.showToast({
                            title: res.data.msg,
                            icon: 'none'
                        });
						that.playmusic(2);
                    }
                });
            }
        },
		deleteexpnum(e){
			var that = this;
			var arr = that.scanCodeMsg;
			arr.splice(e,1)
			that.scanCodeMsg = arr;
		},
		
        //扫码
        getScancode: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
				//扫描成功
                success(res) {
					if(that.huojialist.shelf_unit_code){
						 var codemsg = that.scanCodeMsg;
						 var b = codemsg.indexOf(res.result);
						 if(b ==-1){
						 	codemsg.push(res.result);
						 } 
						 that.scanCodeMsg = codemsg
					}else{
						that.saomahuojia(res.result);
					}
                }
            });
        },
        wenben(e) {
			var that = this;
			var codemsg = that.scanCodeMsg;
			var shuru = e.detail.value;
			var str = shuru.replace(" +","");
			if(str == "" || str==' '){
				uni.showToast({
				    title: this.$t('不能输入空单号'),
				    icon: 'none'
				});
				return;
			}
			that.chenggong = e.detail.value;
			console.log();
			if(e.detail.value!='' ){
				// var b = codemsg.push(e.detail.value);
				var b = codemsg.indexOf(e.detail.value);
				if(b ==-1){
					codemsg.push(e.detail.value);
				}
				that.chenggong = '';
				that.scanCodeMsg = codemsg;
			}
        },
		//播放音频
		playmusic(status) {
		  const music = uni.createInnerAudioContext(); // 创建音频上下文
		  music.autoplay = true;
		
		  if (status == 1) music.src = "/static/music/chenggong.mp3";
		  if (status == 2) music.src = "/static/music/shibai.mp3";
		  if (status == 3) music.src = "/static/music/yishangjia.mp3";
		
		  music.onCanplay(() => { // 确保音频可以播放
		    music.play();
		  });
		
		  // 不要立即置空，可以在播放结束后销毁（可选）
		  music.onEnded(() => {
		    music.destroy(); // 播放结束后销毁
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
		        } else {
		            uni.showToast({
		                title: res.data.msg,
		                icon: 'none'
		            });
		        }
		    });
		}, 

		jumpzuo() {
            uni.navigateBack()
        },
		// 绑定专属货位复选框变化
		bindExclusiveLocationChange(e) {
			var that = this;
			that.bindExclusiveLocation = e.detail.value.length > 0;
		}
    }
};
</script>
<style>
@import './cangkuyuan_piliangxiajia.css';
</style>
