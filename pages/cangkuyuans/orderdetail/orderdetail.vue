<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 120rpx;">
            <view class="dairuku_xgxx">
				<view class="cangkuyuan_baoguodetails_item1">
				    <view class="cangkuyuan_baoguodetails_item1_dis">
				        <image :src="arrlist.member.avatarUrl" mode="aspectFill"></image>
				        <view class="cangkuyuan_baoguodetails_txt">
				            <view class="cangkuyuan_baoguodetails_item1_t1">{{ arrlist.member.nickName }}</view>
				            <view class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=1">
				                {{ $t('用户ID') }}：
				                <text>{{ arrlist.member.user_id }}</text>
				            </view>
							<view class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=0">
							    {{ $t('用户Code') }}：
							    <text>{{ arrlist.member.user_code }}</text>
							</view>
				        </view>
				    </view>
				</view>
                <view class="dairuku_xgxx_item1">
                    <view class="dairuku_xgxx_item1_title">{{ $t('订单信息') }}</view>
                    <view class="dairuku_xgxx_item1_list">
                        <view class="dairuku_xgxx_item1_cont">
                            <view class="dairuku_top_l">
                                <image :src="imgUrl+'/dzx_img26.png'"></image>
                                <text>{{ $t('快递单号') }}</text>
                            </view>
                            <picker @change="bindKuaidiChange" :value="index" :range="kuaidirray">
                                <view class="dairuku_top_r">
                                    <text>{{ arrlist.order_sn}}</text>
                                </view>
                            </picker>
                        </view>
                        <view class="dairuku_xgxx_item1_cont">
                            <view class="dairuku_top_l">
                                <image :src="imgUrl+'/dzx_img27.png'"></image>
                                <text>{{ $t('国际单号') }}</text>
                            </view>
                            <view class="dairuku_top_r">
                                <input type="text" :placeholder="$t('请输入国际单号')" :value="arrlist.t_order_sn?arrlist.t_order_sn:''" @input="baoguodanhaoFun" />
                            </view>
                        </view>
                    </view>
                </view>

                <view class="dairuku_xgxx_item1">
                    <view class="dairuku_xgxx_item1_title">{{ $t('补充订单信息') }}</view>
                    <view class="dairuku_xgxx_item1_list">
						<view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none">
						    <view class="cangkuyuan_saomaruku_item1_cont_l">
						        <image :src="imgUrl+'/dzx_img192.png'"></image>
						        <text>{{ $t('拍照上传') }}</text>
						    </view>
						    <view class="cangkuyuan_saomaruku_item2_r5" >
						        <view :data-id="item.id" :data-index="index" @click="handleImageClick"  v-for="(item,index) in imageSrc" :key="index" class="cangkuyuan_saomaruku_item2_r5_img" >
									<image :src="item.file_path"></image>
						        </view>
						
								<view class="cangkuyuan_saomaruku_item2_r5_img" @click="toSelectImage()">
									<image :src="imgUrl+'/dzx_img193.png'"></image>
								</view>
						    </view>
						</view>
                        <view class="baoguo_item2_cont2">
                            <view class="dairuku_top_l">
                                <image :src="imgUrl+'/dzx_img30.png'"></image>
                                <text>{{ $t('订单备注') }}</text>
                            </view>
                            <view class="baoguo_item2_cont_txt">
                                <textarea @input="shangpinbeizhuFun" :value="shangpinbeizhu!=''?shangpinbeizhu:arrlist.remark" name="" id="" cols="30" rows="10"></textarea>
                            </view>
                        </view>
						
                    </view>
                </view>
                <view class="baoguo_btns">
                    <view class="baoguo_btns_posi">
                        <view class="baoguo_btn" @tap="tijiao">{{ $t('提交保存') }}</view>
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
			price_mode:uni.getStorageSync('price_mode'),
			setting:uni.getStorageSync('setting'),
			shangpinbeizhu:'',
			otherfree: 0.00,
			packfree:0,
			free:0,
            cangkuarray: [],
            index: null,
            baoguodanhao: '',
            //详情
            arrlist: {},
			t_order_sn:'',
            optionsid: '',
			weight:0,
			chang: '',
			kuan: '',
			gao: '',
			imageSrc:[],
			imageIds:[],
			deleteIds:[],
			clickTimer: null, // 用于检测双击
			clickIndex: -1 // 记录上次点击的图片索引
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.optionsid = options.id
        that.inpackdetail();
    },
    onShow() {
        var that = this;
        let pages = getCurrentPages();
        let currPage = pages[pages.length - 1];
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
        // onInput(e) {
        //     if (this.shangpinjiazhi == '0.00') {
        //         console.log(333);
        //         this.setData({
        //             shangpinjiazhi: ' '
        //         });
        //     }
        // },

        inpackdetail() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                id: that.optionsid,
                method: 'edit'
            };
            request.post(`index.php?s=/api/userOpration/loadingpackdetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.arrlist = res.data.data
					that.aimageSrc = res.data.data.inpackimage
					console.log(that.imageSrc,5678);
                }
            });
        },

        //提交更新
        tijiao() {
            var that = this;
            var data = {           
                remark: that.shangpinbeizhu!=''?that.shangpinbeizhu:that.arrlist.remark,//备注
                token: uni.getStorageSync('token'),//token用户登录凭证
                id: that.optionsid ,//id		
				imageIds:that.imageIds,
            };
			
			console.log(data,77777)
            request.post(`index.php?s=/api/Useropration/saveOrderImage&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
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

        //商品备注
        shangpinbeizhuFun(e) {
            this.shangpinbeizhu = e.detail.value
        },

		//附加费用
		otherfreeFun(e){
            this.otherfree = e.detail.value
			console.log(this.otherfree,77);
        },
		packfreeFun(e){
			this.packfree = e.detail.value
		},
		//总费用
		freeFun(e){
			this.free = e.detail.value
		},
        //包裹单号
        baoguodanhaoFun(e) {
			this.t_order_sn = e.detail.value
        },

        //输入重量
        weightFun: function (e) {
			this.weight = e.detail.value
        },
		
		changFun(e) {
			this.chang = e.detail.value
		},
		
		kuanFun(e) {
			this.kuan = e.detail.value
		},
		
		gaoFun(e) {
			this.gao = e.detail.value
		},

        jumpzuo() {
            uni.navigateBack()
        },
		// 获取完整图片URL
		getFullImageUrl(url) {
			if (!url) return '';
			// 处理字符串类型：可能是路径字符串，也可能是对象转字符串
			var path = url;
			if (typeof url === 'object' && url.file_path) {
				path = url.file_path;
			}
			if (!path) return '';
			// 如果已经是完整URL（包含 http:// 或 https://），直接返回
			if (path.indexOf('http://') === 0 || path.indexOf('https://') === 0) {
				return path;
			}
			// 如果路径以 / 开头，需要拼接完整URL
			if (path.indexOf('/') === 0) {
				return app.globalData['url'] + path;
			}
			// 否则也拼接完整URL
			return app.globalData['url'] + '/' + path;
		},
		// 处理图片点击：单击预览，双击删除
		handleImageClick(e) {
			var that = this;
			var index = e.currentTarget.dataset.index;
			
			// 如果点击的是同一张图片，且在300ms内，认为是双击
			if (this.clickIndex === index && this.clickTimer) {
				clearTimeout(this.clickTimer);
				this.clickTimer = null;
				this.clickIndex = -1;
				// 双击删除
				this.deleteimg(e);
				return;
			}
			
			// 单击预览
			this.clickIndex = index;
			if (this.clickTimer) {
				clearTimeout(this.clickTimer);
			}
			this.clickTimer = setTimeout(() => {
				// 单击预览图片 - 转换为完整URL
				var urls = this.imageSrc.map(item => {
					// 兼容对象和字符串两种格式
					var path = typeof item === 'object' ? item.file_path : item;
					return this.getFullImageUrl(path);
				});
				var currentPath = typeof this.imageSrc[index] === 'object' ? this.imageSrc[index].file_path : this.imageSrc[index];
				var current = this.getFullImageUrl(currentPath);
				uni.previewImage({
					urls: urls,
					current: current
				});
				this.clickIndex = -1;
				this.clickTimer = null;
			}, 300);
		},
		deleteimg(e){
			var that = this;
			var imglist = that.imageSrc;
			var deletelist = that.deleteIds;
			var index = e.currentTarget.dataset.index;
			var imgid = e.currentTarget.dataset.id;
			//splice会改变原数组
			imglist.splice(index, 1)
			deletelist.push(imgid);
			this.deleteIds = deletelist
			console.log(that.deleteIds,5555);
			console.log(that.imageIds,77888);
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
							title: that.$t('上传中...')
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
							that.imageSrc.push(res.data);
							that.imageIds.push(res.data.file_id);
						}
						console.log(that.imageIds, '--666--res');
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
    }
};
</script>
<style>
@import './orderdetail.css';
</style>
