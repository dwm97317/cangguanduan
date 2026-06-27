<script>
	import siteinfo from './siteinfo.js'; // 工具类
	export default {
		
		onLaunch: function() {
			uni.setStorageSync('web_id', siteinfo.uniacid);
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		globalData: {
		    userInfo: null,
		    navHeight: 0,
		    // 声明一个全局变量用于记录小程序头部的高度
		    top: '',
		    height: '',
		    url: siteinfo.siteroot,
		    urlimg: siteinfo.siteroot +'/uploads/',
			//用户端静态文件全部存于此，减少小程序体积
			imgUrl: siteinfo.siteroot + "assets/api/images/",
			user_id: null,
			// api地址
			api_root: siteinfo.siteroot + 'index.php?s=/api/',
			}
	}
</script>

<style lang="scss">
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性   background: linear-gradient(180deg, #3375ff 0%, #1a65ff 100%);;*/
	@import "@/uni_modules/uview-ui/index.scss";
	// 全局公共样式
	@import "@/static/style/common.scss";
	.u-notice .u-notice__content__text span,.u-icon__icon span{
			font-size: 14px!important;
	}
	.baoguo_btn {
	    width: 100%;
	    font-size: 17px;
	    background: linear-gradient(180deg, #3375ff 0%, #1a65ff 100%);
	    border-radius: 27px;
	    padding: 11px 0;
	    text-align: center;
	    font-weight: 400;
	    color: #ffffff;
	}
	.baoguo_btns {
	    position: fixed;
	    bottom: 0;
	    z-index: 999;
	    left: 0;
	    width: 100%;
	    background: #fff;
	}
	.baoguo_btns_posi {
	    padding: 11px 25px;
	}
</style>