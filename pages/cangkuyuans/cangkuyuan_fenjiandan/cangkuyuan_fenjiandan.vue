<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_qsbaoguo_center" style='margin-top: 20px;'>
                <view class="cangkuyuan_qsbaoguo_item2 display-flex" >
                    <input 
					ref="express" 
					type="text" 
					:placeholder="$t('请输入集运订单号')"  
					v-model.trim="inpackordersn"
					@blur="wenben"
					/>
                </view>
                <view class="cangkuyuan_qsbaoguo_item3">
                    <view class="cangkuyuan_qsbaoguo_item3_btn" @tap="gotopack">{{ $t('开始打包') }}</view>
                </view>
                <view class="cangkuyuan_qsbaoguo_item4">
                    <view class="cangkuyuan_qsbaoguo_item4_btn" @tap="getScancode">
                        <image :src="imgUrl+'/dzx_img183.png'"></image>
                        <text>{{ $t('扫订单号') }}</text>
                    </view>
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
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            inpackordersn: '',
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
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
			that.searchOrder(code);
		},
		
		gotopack(){
			var that = this;
			that.searchOrder(that.inpackordersn);
		},
		
        //扫码
        getScancode: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
				//扫描成功
                success(res) {
					that.searchOrder(res.result);
                }
            });
        },
        wenben(e) {
			var that = this;
			that.inpackordersn = e.detail.value;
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
		//扫订单号
		searchOrder(e) {
		    var that = this;
		    var data = {
		        code: e,
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/Useropration/searchInpack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            var id  = res.data.data.id
					that.playmusic(1)
					setTimeout(function(){
						uni.navigateTo({
							url:"/pages/cangkuyuans/cangkuyuan_chayansacn/cangkuyuan_qsbaoguo?jid="+id
						})
					},1500)
		        } else {
					that.playmusic(2)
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
@import './cangkuyuan_fenjiandan.css';
</style>
