<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-top:' + 30 + 'px;'">
            <view class="my_tixian_center">
                <view class="my_yue_item1">
                    <image :src="imgUrl+'/dzx_img135.png'"></image>
                    <view class="my_yue_item1_txt">
                        <view class="my_yue_item1_t1">{{words.withdraw_apply.words.capital.value}}</view>
                        <view class="my_yue_item1_dis">
                            <view class="my_yue_item1_t2">{{detail['income']}}</view>
                            <view @tap="jump_txmingxi" class="my_yue_item1_t3">{{words.withdraw_apply.words.txmx.value}}</view>
                        </view>
                    </view>
                </view>
                <view class="my_tixian_item2">
                    <view class="my_tixian_item2_title">
                        <image :src="imgUrl+'/dzx_img47.png'"></image>
                        <text>{{words.withdraw_apply.words.money.value}}</text>
                    </view>
                    <view class="my_tixian_item2_dis">
                        <input type="number" @input="inputMoney" v-model="money"  :placeholder="words.withdraw_apply.words.money_placeholder.value" />
                        <view class="my_tixian_item2_t1" @tap="all">全部提现</view>
                    </view>
					<view class="xuzhi">注：{{words.withdraw_apply.words.min_money.value}}: {{settlement.min_money}}</view>
                </view>
				<view class="my_tixian_item2">
					<view class="my_chongzhi_item2_title">
						<image :src="imgUrl+'/dzx_img47.png'"></image>
						<text>提现方式</text>
					</view>
					<view class="my_chongzhi_item3_list" v-for="(item,index) in settlement.pay_type" :key="index">
						<view class="my_chongzhi_item3_cont">
							<view class="my_chongzhi_item3_cont_l">
								<image v-if="item==10" :src="imgUrl+'/dzx_img128.png'"></image>
								<image v-if="item==20" :src="imgUrl+'/dzx_img129.png'"></image>
								<image v-if="item==30" :src="imgUrl+'/dzx_img130.png'"></image>
								<image v-if="item==40" :src="imgUrl+'/dzx_img130.png'"></image>
								<text v-if="item==10" >微信支付到零钱</text>
								<text v-if="item==20" >支付宝支付</text>
								<text v-if="item==30" >银行卡转账</text>
								<text v-if="item==40" >加微信好友转账</text>
							</view>
							<view class="my_chongzhi_item3_cont_r" v-if="is_choose==item">
								<image :src="imgUrl+'/dzx_img131.png'"></image>
							</view>
							<view class="my_chongzhi_item3_cont_r" v-if="is_choose!=item" :data-itme="item" @tap="changeChoose(item)">
							  <image :src="imgUrl+'/dzx_img132.png'"></image>
							</view>
						</view>
				    </view>
				</view>
				<view class="my_tixian_item2" v-if="is_choose==20">
				    <view class="my_tixian_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>用户姓名</text>
				    </view>
				    <view class="my_tixian_item2_dis">
				        <input  @input="inputZhiName"  placeholder="请输入支付宝用户姓名" />
				    </view>
				</view>
				<view class="my_tixian_item2" v-if="is_choose==20">
				    <view class="my_tixian_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>支付宝账号</text>
				    </view>
				    <view class="my_tixian_item2_dis">
				        <input type="number" @input="inputZhifubao"  placeholder="请输入支付宝账号" />
				    </view>
				</view>
				<view class="my_tixian_item2" v-if="is_choose==30">
				    <view class="my_tixian_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>银行卡户名</text>
				    </view>
				    <view class="my_tixian_item2_dis">
				        <input type="number" @input="inputHuming"  placeholder="请输入户名" />
				    </view>
				</view>
				<view class="my_tixian_item2" v-if="is_choose==30">
				    <view class="my_tixian_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>银行卡账号</text>
				    </view>
				    <view class="my_tixian_item2_dis">
				        <input type="number" @input="inputZhanghao"  placeholder="请输入银行卡账号" />
				    </view>
				</view>
				<view class="my_tixian_item2" v-if="is_choose==30">
				    <view class="my_tixian_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>银行名称</text>
				    </view>
				    <view class="my_tixian_item2_dis">
				        <input type="number" @input="inputMingchen"  placeholder="请输入银行名称" />
				    </view>
				</view>
				<view class="my_tixian_item2" v-if="is_choose==40">
				    <view class="my_tixian_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>微信号</text>
				    </view>
				    <view class="my_tixian_item2_dis">
				        <input type="number" @input="inputWeixinhao"  placeholder="请输入你的微信号" />
				    </view>
				</view>
				
                <view class="my_tixian_item3">
                    <view class="my_tixian_item3_btns" @tap="toSubmit">{{words.withdraw_apply.words.submit.value}}</view>
                </view>
                <view class="my_tixian_item4">
                    <view class="my_tixian_item2_title">
                        <image :src="imgUrl+'/dzx_img47.png'"></image>
                        <text>提现须知</text>
                    </view>
                    <view class="my_tixian_item4_list">
                        <view class="my_tixian_item4_cont">{{words.withdraw_apply.words.xieyi.value}}</view>
                    </view>
                </view>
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
			imgUrl:app.globalData.imgUrl,
            gaodutops: app.globalData.top,
			detail:[],
			words:[],
			settlement:[],
			money:0,
			submsgSetting:[],
			is_choose:10,
			zhifubao:'',
			zhiname:'',
			weixinhao:'',
			huming:'',
			zhanghao:'',
			mingchen:'',
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad() {
        var that = this;
		that.getSubmsgSetting();
    },
    onShow() {
        var that = this;
		that.getDealerData();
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
		changeChoose(e){
			var that = this;
			console.log(e);
			that.is_choose = e
			console.log(that.is_choose)
		},
        jumpzuo() {
            uni.navigateBack()
        },
		jump_txmingxi(){
			console.log(7777)
			uni.navigateTo({
				url:'/pages/shopadmin/my_tixianmx/my_tixianmx'
			})
		},
		toSubmit(){
			var a = Number(this.detail['money']);
			if (this.money<=0){
				uni.showToast({
					icon:'none',
					title:'请输入金额',
				});
				return;
			}
			if (this.money > a ){
				uni.showToast({
					icon:'none',
					title:'你输入的金额大于可提现余额',
				});
				return;
			}
			if(this.is_choose==20 && this.zhifubao==''){
				uni.showToast({
					icon:'none',
					title:'请输入支付宝账号',
				});
				return;
			}
			if(this.is_choose==30 && this.huming==''){
				uni.showToast({
					icon:'none',
					title:'请输入银行卡户名',
				});
				return;
			}
			if(this.is_choose==30 && this.zhanghao==''){
				uni.showToast({
					icon:'none',
					title:'请输入银行卡账号',
				});
				return;
			}
			if(this.is_choose==30 && this.mingchen==''){
				uni.showToast({
					icon:'none',
					title:'请输入银行名称',
				});
				return;
			}
			if(this.is_choose==40 && this.weixinhao==''){
				uni.showToast({
					icon:'none',
					title:'请输入你的微信号',
				});
				return;
			}
			
			var data = {
				token: uni.getStorageSync('token'),
				pay_type: this.is_choose,
				money:this.money,
				alipay_account:this.zhifubao,
				alipay_name:this.zhiname,
				bank_account:this.huming,
				bank_card:this.zhanghao,
				bank_name:this.mingchen,
				weixinhao:this.weixinhao,
			};
			//api/user.dealer.withdraw/submit
			request.post(`index.php?s=/api/shop.withdraw/submit&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					//发起订阅消息
					this.onRequestSubscribeMessage();
					uni.showToast({
						title:res.data.msg,
					});
					setTimeout(function() {
						uni.navigateBack({
						    delta: 0
						});
					}, 2000);
				}else{
					uni.showToast({
						icon:'none',
						title:res.data.msg
					});
				}
				
			});
		},
		inputMoney(e){
		    var value = e.detail.value;
			this.money = value
		},
		inputZhiName(e){
		    var value = e.detail.value;
			this.zhiname = value
		},
		inputZhifubao(e){
		    var value = e.detail.value;
			this.zhifubao = value
		},
		inputWeixinhao(e){
			var value = e.detail.value;
			this.weixinhao = value
		},
		inputHuming(e){
			var value = e.detail.value;
			this.huming = value

		},
		inputZhanghao(e){
			var value = e.detail.value;
			this.zhanghao = value
		},
		inputMingchen(e){
			var value = e.detail.value;
			this.mingchen = value
		},
		 /**
		   * 订阅消息 => [提现通知]
		   */
		onRequestSubscribeMessage() {
		  var that = this,
		  tmplIds = [],
		  dealerSubmsg = that.submsgSetting.dealer;
		  dealerSubmsg.withdraw_01.template_id != '' && tmplIds.push(dealerSubmsg.withdraw_01.template_id);
		  dealerSubmsg.withdraw_02.template_id != '' && tmplIds.push(dealerSubmsg.withdraw_02.template_id);
		  if (tmplIds.length > 0) {
		    wx.requestSubscribeMessage({
		      tmplIds,
		      success(res) {
				  setTimeout(function() {
				  	uni.navigateTo({
				  		url:"/pages/shopadmin/center"
				  	})
				  }, 1000);
			  },
		      fail(res) {
				  setTimeout(function() {
				  	uni.navigateTo({
				  		url:"/pages/shopadmin/center"
				  	})
				  }, 1000);
			  },
		      complete(res) {
				  setTimeout(function() {
				  	uni.navigateTo({
				  		url:"/pages/shopadmin/center"
				  	})
				  }, 1000);
		      },
		    });
		  }
		},  
		all(){
			console.log(this.detail['income'])
			this.money = this.detail['income']
		},
	  getSubmsgSetting() {
	    var that = this;
		var data = {
			token: uni.getStorageSync('token')
		};
	    request.get(`index.php?s=/api/wxapp.submsg/setting&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		  console.log(res.data.data.setting,778877);
	      that.submsgSetting = res.data.data.setting
		 
	    });
	  },	
		getDealerData(){
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.get(`index.php?s=/api/shop.worker/withdraw&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					console.log(res.data.data.words,88877890)
					this.detail = res.data.data.detail;
					this.words = res.data.data.words;
					this.settlement = res.data.data.settlement;
					this.is_choose =res.data.data.settlement.pay_type[0]
				}
			});
		},
    }
};
</script>
<style>
@import './my_tixian.css';
</style>
