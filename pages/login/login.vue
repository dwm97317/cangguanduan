<template>
	<view>
		<image class="bgimg" src="../../static/images/dock-container-export-cargo-preview.jpg"></image>
		<view class="logintitle"></view> 
		<image :src="imgUrl+'icon2.png'" mode="aspectFit" class="logo"></image>
		<view class="img_small">
			{{ $t('仓管端登录') }}
		</view>
		<view class="inputword">
				<view class="flex">
					<view class="phonecode">
						<u--input border="none" v-model="phone" class=""  :placeholder="$t('请输入账号')" ></u--input>
					</view>
				</view>
				<view class="flex">
					<u--input type="password" border="none" v-model="password" class="code" :placeholder="$t('请输入密码')" ></u--input>
				</view>
				<view class="login" @click="passlogin">{{ $t('登录') }}</view>
				<view class="agree">
					<checkbox @click="changeagree" color="#F6C416" :checked="checkagree" style="transform:scale(0.7)" />
					{{ $t('我已同意') }}<text @click='guizeshows'>『{{ $t('用户隐私协议') }}』</text>
				</view>
		</view>
		
		<view class="login-tips">
			<view class="tip-item">1、仓管端只提供给系统内部员工使用</view>
			<view class="tip-item">2、系统账号需要使用管理后台，在【仓库管理】【员工管理】中添加</view>
			<view class="tip-item">3、系统使用问题请通过系统软件售后群反馈</view>
		</view>
		
		<view class="baoguo_guize" v-if="guizeshow">
		    <view class="baoguo_guize_banner">
		        <view class="baoguo_guize_title">《{{ guizes.article_title }}》</view>
				<view class="">
					<rich-text :nodes="article_content"></rich-text>
				</view>
		        <view class="baoguo_guize_btns" @tap="isguizeshows">
		            <view class="baoguo_guize_btns_txt">{{ $t('我知道了') }}</view>
		        </view>
		    </view>
		</view>
	</view>
</template>

<script>
	const app = getApp();
	let request = require('../../utils/require');
	const times = 60;
	export default {
		data() {
			return {
				// checkbindphone:false,
				bangdincode:'',
				bangdinphone:'',
				searchForm:{
					searchMatterEnumCode:852,
					searchMatterEnumName:'HongKong'
				},
				code:'',
				imgUrl:app.globalData.imgUrl,
				guizeshow: false,
				phone:uni.getStorageSync('mobile'),
				times:60,
				smsState: false,
				password:uni.getStorageSync('password'),
				checkagree:false,
				article_content: '',
				defaultIndex:[0],
				guizes: {
				    article_title: ''
				},
				columns:[],
				pickerShow:false,
			}
		},
		mounted() {
			this.guize();
			if(uni.getStorageSync('token')){
				uni.navigateTo({
					url:'/pages/cangkuyuan/cangkuyuan'
				})
			}
		},
		methods: {
		   changeagree(){
			  this.checkagree = true;
		   },
		   pickerConfirm(e) {
		      // 点击确定
		      console.log("点击确定", e);
		      if (e.value.length) {
		        this.searchForm.searchMatterEnumCode = e.value[0].areanum;
		        this.searchForm.searchMatterEnumName = e.value[0].cname;
		      }
		      this.pickerShow = false;
		    },	
			getCode(){
				var reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
				if(!this.bangdinphone){
					uni.showToast({
					    title: this.$t('请输入手机号'),
					    icon: 'none',
					    duration: 2000
					});
					return false
				}
				if(!reg_tel.test(this.bangdinphone)){
					uni.showToast({
					    title: this.$t('手机号格式错误'),
					    icon: 'none',
					    duration: 2000
					});
					return false
				}
				let data = {
					form:{
						mobile:this.bangdinphone,
						tel_code:this.searchForm.searchMatterEnumCode
					}
				}
				request.post(`index.php?s=/api/captcha/sendSmsCaptcha&wxapp_id=` + uni.getStorageSync('web_id'),data).then((res) => {
				    if (res.data.code == 1) {
				       this.timer();
				    }
				});
			},
			// 执行定时器
			timer() {
			  this.smsState = true
			  const inter = setInterval(() => {
			    this.times = this.times - 1
			    if (this.times <= 0) {
			      this.smsState = false
			      this.times = times
			      clearInterval(inter)
			    }
			  }, 1000)
			},
			gerenxinxi() {
				var that = this;
				var data = {
					token: uni.getStorageSync('token')
				};
				request.get(`index.php?s=/api/user/detail&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						uni.showToast({
						    title: this.$t('登录成功'),
						    icon: 'none',
						    duration: 2000
						});
						setTimeout(function(){
							uni.navigateTo({
								url:'/pages/cangkuyuan/cangkuyuan'
							})
						},1000)
					}
				});
			},
			//按钮登录
			passlogin(){
				let data = {
					mobile:this.phone,
					password:this.password,
				}
				if(this.checkagree==false){
					uni.showToast({
					    title:this.$t('请先同意用户隐私协议'), 
					    icon: 'none',
					    duration: 2000
					});
					return false;
				}
				request.post(`index.php?s=api/passport/loginClerk&wxapp_id=` + uni.getStorageSync('web_id'),data).then((res) => {
				    if (res.data.code == 1) {
						console.log(res.data.data.token,786);
						uni.setStorageSync('web_id',res.data.data.wxapp_id);
				        uni.setStorageSync('token', res.data.data.token);
						uni.setStorageSync('password',this.password);
						uni.setStorageSync('mobile',this.phone)
						this.gerenxinxi();
				    }else{
						uni.showToast({
						    title: res.data.msg,
						    icon: 'none',
						    duration: 2000
						});
						return false
					}
				});
			},
			
			//登录/注册
			loginChange(){
				let that = this;
				uni.login({
					"provider": "weixin",
					"onlyAuthorize": true, // 微信登录仅请求授权认证
					success: (res) => {
						 console.log((res))
						 var data = {
						  code: res.code
						 };
						 console.log(data)
						 request.post(`index.php?s=/api/user/loginwx&wxapp_id=` + uni.getStorageSync('web_id'), data).then(result => {
							 if(result.data.code==1){
								 uni.setStorageSync('token', result.data.data.token);
								 that.gerenxinxi();
							 }else{
								uni.showToast({
								    title: this.$t('授权失败'),
								    icon: 'none',
								    duration: 2000
								});
								return false 
							 }
						 });
				    }
				}); //获取用户登录信息
			},
			bindphone(e){
				console.log(this.code,3567);
				let that = this
				var reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
				if(!e){
					uni.showToast({
					    title: this.$t('请输入手机号'),
					    icon: 'none',
					    duration: 2000
					});
					return false
				}
				if(!reg_tel.test(e)){
					uni.showToast({
					    title: this.$t('手机号格式错误'),
					    icon: 'none',
					    duration: 2000
					});
					return false
				}

				var data = {
					token: uni.getStorageSync('token'),
					mobile:this.bangdinphone,
					smsCode:this.code,
				};
				request.get(`index.php?s=/api/user/changePhone&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						uni.showToast({
							title: res.data.msg,
							icon: 'none',
							duration: 2000
						});
						setTimeout(() => {
							uni.switchTab({
								url:'/pages/mine/mine'
							})
						}, 1000);
					}else{
						uni.showToast({
						    title: res.data.msg,
						    icon: 'none',
						    duration: 2000
						});
					}
				});
				
			},
			zhuce(){
				uni.navigateTo({
					url:'zhuce/zhuce'
				})
			},
			jump(e){
				uni.navigateTo({
					url:e
				})
			},
			isguizeshows() {
				this.guizeshow = false
			},
			
			guizeshows() {
				this.guizeshow = true
			},
			//验货规则
			guize() {
			    var that = this;
			    var data = {
			        token: uni.getStorageSync('token')
			    };
			    request.post(`index.php?s=/api/page/report_note&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
			        if (res.data.code == 1) {
			            var article_content = res.data.data.detail.article_content;
			            article_content = article_content.replace(/<img/gi, '<img style="max-width:100%;height:auto;display:block" ');
			            that.guizes =  res.data.data.detail,
			            that.article_content = article_content
			        }
			    });
			},
		}
	}
</script>

<style>
	.bgimg{
		 position: fixed;
		 width: 100%;
		 height: 100%;
		 z-index: -1;
		 filter: brightness(0.5);
		 filter: blur(8px);
	 }
	.bangdindixlog{
		width: 100%;
		position: absolute;
		width: 100%;
		height: 100%;
		left: 0%;
		top: 0;
		background: rgba(0, 0, 0, .3);
		z-index: 4;
	}
	.codebangdindixlog{
		margin: 15px 0;
		display: flex;
		align-items: flex-end;
		align-items: center;
		justify-content: space-between;
		padding:3px 20px!important;
		height: 35px;
		overflow: hidden;
		background: rgba(240,240,240,1);
		border-radius: 0.920139rem;
		margin-top: 10px;
	}
	.btns view{
		display: inline-block;
		font-weight: 200;
		padding: 4px 7px;
		color: #fff;
		border-radius: 3px;
		background-color: #8f939c;
		border-width: 1px;
		border-style: solid;
		border-color: #8f939c;
		margin-right: 10px;
	}
	.btns view.surebangdin{
		background-color: #F6C416;
		border-color: #F6C416;
		color: #000;
	}
	.btns{
		text-align: right;
	}
	.codeslide{
		display: flex;
		align-items: flex-end;
		align-items: center;
		justify-content: space-between;
		overflow: hidden;
		margin-top: 10px;
		
	}
	.codeslide view{
		margin-right: 10px;
	}
	.phonecode{
		width:72%;
	}
	.box{
		width: 84%;
		position: absolute;
		bottom: 30%;
		left: 3%;
		z-index: 5;
		background-color: #fff;
		padding: 10% 5%;
		border-radius: 6px;
	}
	.phonebangdin{
		font-size: 16px;
	}
	.baoguo_guize {
	    background: rgba(0, 0, 0, 0.5);
	    width: 100%;
	    height: 100%;
	    position: fixed;
	    top: 0;
	    left: 0;
	    z-index: 100;
	    display: flex;
	    align-items: center;
	    justify-content: center;
	}
	.baoguo_guize_banner {
	    background: #fff;
	    padding: 20rpx 20rpx 0 20rpx;
	    margin: 30rpx;
	    border-radius: 8rpx;
		overflow: scroll;
		height: 60vh;
	}
	.baoguo_guize_cont {
	    font-size: 32rpx;
	    line-height: 45rpx;
	    margin-top: 20rpx;
	    color: #333;
	}
	.baoguo_guize_cont:first-child {
	    margin-top: 0;
	}
	.baoguo_guize_title {
	    font-size: 36rpx;
	    color: #333;
	    text-align: center;
	    margin-bottom: 30rpx;
	}
	
	.baoguo_guize_btns {
	    border-top: 1px solid #e8e8e8;
	    padding: 30rpx;
	    margin-top: 30rpx;
	}
	.baoguo_guize_btns_txt {
	    font-size: 35rpx;
	    text-align: center;
	}
	.baoguo_guize_list {
	    height: 700rpx;
	    overflow-y: auto;
	}
	rich-text{font-size: 28rpx;color: #333333;line-height: 50rpx;}
page{
	background-color: #fff;
}
.agree{
	padding: 20px 0;
	font-size: 14px;
	color: #444;
}
.agree text{
	color:#F6C416;
}
.logotwo{
	display: flex;
	align-items: center;
	justify-content: center;
	margin-top: 40px;
}
.logotwo view{
	text-align: center;
	font-size: 12px;
	color: #666;
}
.logotwo image{
	width:40px;
	display: block;
	height: 40px;
	margin:0 auto 6px;
}
.smallgray{
	font-size: 12px;
	color:#666;
	padding: 10px 0 20px;
	text-align: center;
}
.logintitle{
	color: rgba(0, 0, 0, .8);
	margin: 0;
	font-size: 18px;
	padding: 20px 0;
	text-align: center;
	font-weight: 700;
}
.logo{
	width: 48px;
	height: 48px;
	display: block;
	margin:20px auto 10px;
}
.img_small{
	text-align: center;
	font-size: 16px;
	color: #fff;
}

.input{
	border: 0.104167rem solid rgba(255,255,255,0);
	height: 35px;
	padding:3px 20px!important;
	overflow: hidden;
	background: rgba(240,240,240,1);
	transition: border 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
	border-radius: 0.920139rem;
	margin-top: 30px;
}
.code{
	width: 60%;
}
.inputword{
	width: 89%;
	margin:40px auto;
}
.code{
	width: 60% !important;
}
.flex{
	display: flex;
	align-items: flex-end;
	align-items: center;
	justify-content: space-between;
	padding:3px 20px!important;
	height: 35px;
	overflow: hidden;
	background: rgba(240,240,240,1);
	border-radius: 0.920139rem;
	margin-top: 10px;
}
.login{
	/* width: 370px; */
	height: 44px;
	margin: 0 auto;
	margin-top: 25px;
	text-align: center;
	line-height: 44px;
	background: linear-gradient(180deg, #3375ff 0%, #1a65ff 100%);
	border-radius: 106px 106px 106px 106px;
	opacity: 1;
	color: #ffffff;
}
.login-tips{
	width: 89%;
	margin: 20px auto 40px;
	padding: 15px;
	background: rgba(255, 255, 255, 0.7);
	border-radius: 8px;
	backdrop-filter: blur(5px);
}
.tip-item{
	font-size: 13px;
	color: #666;
	line-height: 24px;
	margin-bottom: 8px;
}
.tip-item:last-child{
	margin-bottom: 0;
}
</style>
