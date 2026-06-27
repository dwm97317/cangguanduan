<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-bottom: 130rpx;'">
            <view class="dizhi_add_center">
					<view class="dizhi_add_list">
					        <view class="dizhi_add_cont">
					            <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>姓名</view>
					            <view class="dizhi_add_cont_r">
					                <input type="text" placeholder="请填写员工姓名" :value="detail.real_name" @input="usernameFun" />
					            </view>
					        </view>

					        <view class="dizhi_add_cont" >
					            <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>手机号</view>
					            <view class="dizhi_add_cont_r">
					                <input type="text" placeholder="请输入手机号" :value="detail.mobile" @input="telcodeFun" />
					            </view>
					        </view>
					        <view class="dizhi_add_cont">
					            <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>账号状态</view>
					            <view class="dizhi_add_cont_r">
					                <picker @change="bindPickerChange" :value="cindex" :range="cangkuarray">
					                    <view class="baoguo_item2_cont_r">
					                        <text>{{ cangkuarray[cindex] }}</text>
					                        <image :src="imgUrl+'/dzx_img25.png'"></image>
					                    </view>
					                </picker>
					            </view>
					        </view>
							<view class="dizhi_add_cont">
							    <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>消息接收</view>
							    <view class="dizhi_add_cont_r">
							        <picker @change="bindPickerChangeMesaage" :value="mindex" :range="message">
							            <view class="baoguo_item2_cont_r">
							                <text>{{ message[mindex] }}</text>
							                <image :src="imgUrl+'/dzx_img25.png'"></image>
							            </view>
							        </picker>
							    </view>
							</view>
							<view class="dizhi_add_conts">
							    <view class="dizhi_add_cont_t1"><span class="bitian"> * </span>权限设置（可多选）</view>
							    <view class="dizhi_add_cont_rr">
									<view class="uni-form-item uni-column" v-for="(item,index) in detail.cherkAr"   >
										<label :data-index="index"  @touchend="CheckChange">
											<checkbox :checked="item.is_pre" :data-index="index" type="checkbox"  />
											<text>{{item.text}}</text>
										</label>
									</view>
							    </view>
							</view>
							<view class="baoguo_item3" @tap="btnisshow">
							    <image :src="imgUrl + (isshow ? 'dzx_img31.png' : 'dzx_img32.png')"></image>
							    <view class="baoguo_item3_txt">已查看并同意</view>
							    <view class="baoguo_item3_txt1" @tap="guizeshows">《{{ guizes.article_title }}》</view>
							</view>
					    </view>
						<view class="baoguo_guize" v-if="guizeshow">
						    <view class="baoguo_guize_banner">
						        <view class="baoguo_guize_title">《{{ guizes.article_title }}》</view>
								<view class="">
									<rich-text :nodes="article_content"></rich-text>
								</view>
						        <view class="baoguo_guize_btns" @tap="isguizeshows">
						            <view class="baoguo_guize_btns_txt">我知道了</view>
						        </view>
						    </view>
						</view>
					    <view class="dizhi_add_btn">
					        <view class="dizhi_add_btns" @tap="baocun">保存</view>
					    </view>
					</view><strong></strong>
            </view>
        </view>
    </view>
</template>
<script>
const app = getApp();
let request = require('../../../../utils/require');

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
				detail:'',
				realname:'',
				mobile:'',
				cangkuarray: [
					'禁用',
					'启用'
				],
				cherkAr:'',
				message:['接收','不接收'],
				guizes: {
				    article_title: ''
				},
				article_content: '',
				guizeshow: false,
				isshow: false,
			}
		},
		/**
		 * 生命周期函数--监听页面加载
		 */
		onLoad(options) {
		    var that = this;
		    that.id = options.id
			
			that.getClerkDetail();
		},
		onShow() {
		    var that = this;
			that.guize();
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
			isguizeshows() {
			    this.guizeshow = false;
			},
			btnisshow() {
			    this.isshow = !this.isshow;
			},
			guizeshows() {
			    this.guizeshow = true;
			},
			//验货规则
			guize() {
			    var that = this;
			    var data = {
			        token: uni.getStorageSync('token')
			    };
			    request.post(`index.php?s=/api/article/report_note&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
			        if (res.data.code == 1) {
			            var article_content = res.data.data.detail.article_content;
			            article_content = article_content.replace(/<img/gi, '<img style="max-width:100%;height:auto;display:block" ');
			            that.guizes = res.data.data.detail;
						that.article_content = article_content;
			        }
			    });
			},
			//更改状态
			CheckChange(e){
				var that = this;
				var index = e.currentTarget.dataset.index;
				var cherkAr2 = that.cherkAr;
				console.log(index,999)
				if(cherkAr2[index]['is_pre']==true){
					that.cherkAr[index]['is_pre'] = 0;
				}else{
					that.cherkAr[index]['is_pre'] = 1;
				}
				
			},
			//选择状态
			bindPickerChange: function (e) {
			    this.cindex = e.detail.value
			},
			//选择状态
			bindPickerChangeMesaage: function (e) {
			    this.mindex = e.detail.value
			},
			usernameFun(e) {
			    this.realname = e.detail.value
			},
			baocun(e) {
			    var that = this;
				var data = {
					clerk_id: that.id,
					realname:that.realname,
					mobile:that.mobile,
					status:that.cindex,
					mes_status:that.mindex,
					cherkAr:that.cherkAr,
					token: uni.getStorageSync('token')
				};
				request.post(`index.php?s=/api/shop.clerk/editClerk&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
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
			},
			getClerkDetail(){
				var that = this;
				var data = {
					token: uni.getStorageSync('token'),
					id:that.id
				};
				request.get(`index.php?s=/api/shop.clerk/getClerkDetail&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						this.detail = res.data.data;
						this.cindex = res.data.data.status;
						this.mindex = res.data.data.mes_status;
						this.realname = res.data.data.real_name;
						this.mobile = res.data.data.mobile;
						this.cherkAr = res.data.data.cherkAr
					}
				});
			},
			jumpzuo() {
			    uni.navigateBack()
			}
		}
	}
</script>

<style>
	@import './worker_edit.css';
</style>
