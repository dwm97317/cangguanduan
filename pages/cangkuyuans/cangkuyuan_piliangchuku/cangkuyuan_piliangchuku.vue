<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_qsbaoguo_center" style='margin-top: 20px;'>
				<view class="cangkuyuan_qsbaoguo_item2" >
				    <input @focus="focus" :focus="isfocus"  hold-keyboard='true' cursor ref="express" type="text" :placeholder="$t('请输入包裹快递单号')"  v-model.trim="chenggong" @blur="wenben" />
				</view>
                <view class="cangkuyuan_qsbaoguo_item4">
                    <view class="cangkuyuan_qsbaoguo_item4_btn" @tap="getScancode">
                        <image :src="imgUrl+'/dzx_img183.png'"></image>
                        <text>{{ $t('扫包裹单号') }}</text>
                    </view>
                </view>
				<view class="cangkuyuan_qsbaoguo_item3">
				    <view class="cangkuyuan_qsbaoguo_item3_btn" @tap="querenshangjia">{{ $t('确认出库') }}</view>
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
				<view class="deleteexp" @tap="deleteexpnum(index)">{{ $t('删除') }}</view>
		      </view>
		    </view>
			<!-- #ifdef APP-PLUS -->
			<qs-scanlistener @scan="scan"></qs-scanlistener>
			<!-- #endif -->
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
			cursor:0,
			isfocus: true,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            baoguozhuangtai: 0,

            scanCodeMsg: [],
			jid:'',
            chenggong: '',
            chenggongid: '',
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

            //扫码封箱
            saomafengxiangwenben: '',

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
        that.jid = options.jid;
		that.scanCodeMsg = [];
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
			var codemsg = that.scanCodeMsg;
			var b = codemsg.indexOf(code);
			if(b ==-1){
				codemsg.push(code);
			};
			that.scanCodeMsg = codemsg
			console.log(code,1234567654);
		},
		deleteexpnum(e){
			var that = this;
			var arr = that.scanCodeMsg;
			arr.splice(e,1)
			that.scanCodeMsg = arr;
		},
		querenshangjia(){
			var that = this;
			var data = {
				express_num:that.scanCodeMsg,
				token: uni.getStorageSync('token')
			}
			request.post(`index.php?s=/api/package/Alloutshop&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					console.log(res, 'tytytyty');
					uni.showToast({
						title: res.data.data
					});
					that.scanCodeMsg = [];
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
			console.log(this.scanCodeMsg,786)
		},
        //扫码
        getScancode: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
				//扫描成功
                success(res) {
					var codemsg = that.scanCodeMsg;
					codemsg.push(res.result);
					that.scanCodeMsg = codemsg
                }
            });
        },
		focus(){
			this.isFocus=true
		},
		
        wenben(e) {
			var that = this;
			var codemsg = that.scanCodeMsg;
			var shuru = e.detail.value;
			if(shuru == "" || shuru==' '){
				uni.showToast({
				    title: this.$t('不能输入空单号'),
				    icon: 'none'
				});
				return;
			}
			that.chenggong = e.detail.value;
			console.log(that.chenggong,77887);
			if(e.detail.value!=''){
				// var b = codemsg.push(e.detail.value);
				var b = codemsg.indexOf(e.detail.value);
				if(b ==-1){
					codemsg.push(e.detail.value);
				}
				that.chenggong = '';
				that.scanCodeMsg = codemsg;
				this.isFocus=true;
			}
        },
		//播放音频
		playmusic(status) {
		  const music = uni.createInnerAudioContext(); // 创建音频上下文
		  music.autoplay = true;
		
		  if (status == 1) music.src = "/static/music/chenggong.mp3";
		  if (status == 2) music.src = "/static/music/shibai.mp3";
		  if (status == 3) music.src = "/static/music/yiruku.mp3";
		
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
		            console.log(res, 're???');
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
        }
    }
};
</script>
<style>
@import './cangkuyuan_piliangchuku.css';
</style>
