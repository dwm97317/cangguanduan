<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-bottom: 130rpx;'">
            <view class="cangkuyuan_saomaruku_center">
                <view class="cangkuyuan_saomaruku_item2">

                    <view class="cangkuyuan_saomaruku_item1_cont">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img187.png'"></image>
                            <text>仓库名称</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="text" @input="shopnameFun" placeholder="请输入仓库名称" :value="detail.shop_name" />
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img188.png'"></image>
					        <text>联系人</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @input="linkmanFun" placeholder="请输入联系人姓名" :value="detail.linkman" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img186.png'"></image>
					        <text>联系电话</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @input="phoneFun" placeholder="请输入联系电话" :value="detail.phone" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img50.png'"></image>
					        <text>营业时间</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @input="shophoursFun" placeholder="请输入营业时间,如:9:00-18:00" :value="detail.shop_hours" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img189.png'"></image>
					        <text>仓库邮编</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @input="postFun" placeholder="请输入仓库邮编" :value="detail.post" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img23.png'"></image>
					        <text>详细地址</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r">
					        <input type="text" placeholder="请输入详细地址" @input="addressFun" :data-type="type" :value="address" />
					        <view class="cangkuyuan_saomaruku_item2_r1" @tap="getchooseLocation" :data-type="type" style="display: none;">
					            <image :src="imgUrl+'/dzx_img196.png'"></image>
					            <text>定位</text>
					        </view>
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont2">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img30.png'"></image>
					        <text>仓库简介</text>
					    </view>
					    <view class="baoguo_item2_cont_txt">
					        <textarea @input="summaryFun" placeholder="请输入仓库简介..." name="" id="" cols="30" rows="10" :value="detail.summary"></textarea>
					    </view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img192.png'"></image>
                            <text>仓库门头</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r5" @click="toSelectImage()">
                            <view  class="cangkuyuan_saomaruku_item2_r5_img" >
								<image :src="imageSrc"></image>
                            </view>
							<view class="cangkuyuan_saomaruku_item2_r5_img" >
								<image :src="imgUrl+'/dzx_img193.png'"></image>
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
                <view class="baoguo_btns">
                    <view class="baoguo_btns_posi">
                        <view class="baoguo_btn" @tap="saveShop">保存</view>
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
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
			setting:uni.getStorageSync('setting'),
			imageSrc:'',
			imageIds:'',
			words:'',
			detail:'',
			shop_name:'',
			linkman:'',
			phone:'',
			shop_hours:'',
			post:'',
			address:'',
			summary:'',
			longitude:'',
			latitude:'',
			guizes: {
			    article_title: ''
			},
			article_content: '',
			guizeshow: false,
			isshow: false,
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.getShopDetail();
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
		getchooseLocation(){
			var that = this;
			uni.chooseLocation({
				success: function (res) {
					that.address = res.address
					that.longitude = res.latitude
					that.latitude = res.longitude
				}
			})
		},
        shopnameFun(e) {
			var that = this;
            that.shop_name = e.detail.value
        },
		linkmanFun(e) {
			var that = this;
			that.linkman = e.detail.value
        },
		phoneFun(e) {
			var that = this;
			that.phone = e.detail.value
        },
		shophoursFun(e) {
			var that = this;
			that.shop_hours = e.detail.value
		},
		postFun(e) {
			var that = this;
			that.post = e.detail.value
		},
		addressFun(e) {
			var that = this;
			that.address = e.detail.value
		},
		summaryFun(e) {
			var that = this;
			that.summary = e.detail.value
		},
		//获取仓库信息
		getShopDetail() {
		    var that = this;
		    var data = {
				token: uni.getStorageSync('token'),
			};
		    request.get(`index.php?s=/api/shop.worker/getShopDetail&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
					if(res.data.data.shopDetail.logo_image_id!=0){
						this.imageSrc = res.data.data.shopDetail.logo.file_path,
						this.words = res.data.data.words,
						this.detail=res.data.data.shopDetail,
						this.address=res.data.data.shopDetail.address
					}else{
						this.words = res.data.data.words,
						this.detail = res.data.data.shopDetail,
						this.address = res.data.data.shopDetail.address
					}
		            
		        }
		    });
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
						console.log(res)
						// 检查第一张图片大小（logo只使用第一张）
						if(res.tempFiles.length > 0 && res.tempFiles[0]['size']>2*1024*1024){
							uni.hideLoading();
							uni.showToast({
								title: that.$t('图片大小不能超过2M'),
								icon: 'none',
								duration: 3000
							});
							return;
						}
						// logo只上传第一张图片
						if(res.tempFiles.length > 0){
							that.uploadImgFile(res.tempFiles[0])
						} else {
							uni.hideLoading();
						}
					}
				});
		},
        uploadImgFile(filePath){
			 var that = this;
			 uni.uploadFile({
					url:app.globalData['url']+"/index.php?s=/api/upload/image&wxapp_id="+ uni.getStorageSync('web_id')+"&token="+uni.getStorageSync('token'),
					filePath: filePath.path,
					name: 'iFile',
					success: response => {
						let res = JSON.parse(response.data);
						uni.hideLoading();
						if (res.code == 1) {
							that.imageIds=res.data.file_id
							that.imageSrc=res.data.file_path
						}
					},
					fail: err => {
						uni.hideLoading()
						console.log('请求失败_______________', err);
					}
			    });
		},
        //确认入库按钮
        saveShop() {
            var that = this;
			console.log(that.detail.shop_name,999)
			var data = {
				shop_id:that.detail.shop_id,
				logo_image_id:that.imageIds,
				shop_name:that.shop_name==''?that.detail.shop_name:that.shop_name,
				linkman:that.linkman==''?that.detail.linkman:that.linkman,
				post:that.post==''?that.detail.post:that.post,
				summary:that.summary==''?that.detail.summary:that.summary,
				phone:that.phone==''?that.detail.phone:that.phone,
				shop_hours:that.shop_hours==''?that.detail.shop_hours:that.shop_hours,
				address:that.address==''?that.detail.address:that.address,
				longitude:that.longitude,
				latitude:that.latitude,
			    token: uni.getStorageSync('token'),
			};	
            request.post(`index.php?s=/api/shop.worker/saveShop&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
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
    }
};
</script>
<style>
@import './my_shop.css';
</style>
