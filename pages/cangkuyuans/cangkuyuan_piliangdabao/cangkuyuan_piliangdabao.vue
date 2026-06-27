<template>
    <view class="indexs">
        <view v-if="platform == 'MP-WEIXIN'" class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
            <view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
                <view class="index_h_cont3">
                    <view class="index_wenben_img" @tap="jumpzuo">
                        <image :src="imgUrl+'/dzx_img33.png'" mode="widthFix"></image>
                    </view>
                    <view class="index_wenben">{{$t('确认打包')}}</view>
                </view>
            </view>
            <view class="coloe_title">s</view>
        </view>
		
        <view class="index_center" :style="platform == 'MP-WEIXIN'?'padding-top:' + (navH + 50) + 'px;padding-bottom: 120rpx;':''">
            <view class="my_querendb_center">
                <view class="my_querendb_item1">
                    <view class="my_querendb_item1_dis" v-if="addressDetail==''" @tap="tioazhuans">
                        <view class="my_querendb_item1_l">
                            <image :src="imgUrl+'/dzx_img164.png'"></image>
                            <text @tap="tioazhuans">{{$t('添加收货地址')}}</text>
                        </view>

                        <view class="my_querendb_item1_r">
                            <image :src="imgUrl+'/dzx_img165.png'"></image>
                        </view>
                    </view>
                    <view class="my_querendb_item1_dis" v-if="addressDetail">
                        <view class="my_querendb_item1_l">
                            <image :src="imgUrl+'/dzx_img164.png'"></image>
                            <view class="my_querendb_item1_ltxt">
                                <view class="my_querendb_item1_lt1">{{ addressDetail.name }} {{ addressDetail.phone }}</view>
                                <view class="my_querendb_item1_lt2">
                                    {{ addressDetail.country }}{{ addressDetail.province }}{{ addressDetail.city }}{{ addressDetail.district }}{{ addressDetail.detail }} {{ addressDetail.door }}
                                </view>
                            </view>
                        </view>

                        <view class="my_querendb_item1_r">
                            <text @tap="tioazhuans">{{$t('更换')}}</text>
                        </view>
                    </view>
                    <view class="my_querendb_item1_img">
                        <image :src="imgUrl+'/dzx_img46.png'"></image>
                    </view>
                </view>
				<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show==0" >
					<view class="cangkuyuan_saomaruku_item1_cont_l">
						<text>{{ $t('归属用户') }}</text>
					</view>
					<view @click="toChooseMark">去选择用户</view>
					<view class="cangkuyuan_saomaruku_item2_r3" style="width: 40%;">
						<input type="text" :placeholder="$t('请输入用户')" v-model="yonghuid" @blur="searchUserId"  />
					</view>
				</view>
				<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show==1">
				    <view class="cangkuyuan_saomaruku_item1_cont_l">
				        <text>{{ $t('用户编号') }}</text>
				    </view>
					<view @click="toChooseMark">去选择用户</view>
				    <view class="cangkuyuan_saomaruku_item2_r3">
				        <input type="text" @blur="userCodeFun"  :placeholder="$t('请输入用户编号')" :value="userCode" />
						<text v-if="userinfo.nickName">{{ userinfo.nickName }}</text>
				    </view>
				</view>
				<view class="my_querendb_item2_cont" v-if="selectedPackList.length > 0">
					<view class="my_querendb_item2_title">{{ $t('包裹清单') }}</view>
					<view class="selected_pack_summary">
						<view>{{ $t('已选') }} {{ selectedPackList.length }} {{ $t('件') }}</view>
						<view>{{ $t('已选重量') }}：{{ selectedPackWeight }} {{ weight_mode.unit }}</view>
					</view>
					<view class="selected_pack_tags">
						<view class="selected_pack_tag" v-for="(pack, packIndex) in selectedPackList" :key="packIndex">
							{{ pack }}
						</view>
					</view>
				</view>
                <view class="my_querendb_item2">
                    <view class="my_querendb_item2_list">
                        <view class="my_querendb_item2_cont">
                            <view class="my_querendb_item2_title">
                                <text>*</text>
                                {{$t('打包合计')}}
                            </view>
                            <view class="my_querendb_item2_t1">
                                <text>{{ shuliang }}</text>
                                {{$t('件')}}，
                                <text>{{ optionssum }}</text>
                                {{weight_mode.unit}}
                            </view>
                        </view>
                        <view class="my_querendb_item2_cont">
                            <view class="my_querendb_item2_title">
                                <text>*</text>
                                {{$t('出货渠道')}}
                            </view>
                            <picker @change="bindPickerChange" :value="index" :range="chuhuolist">
                                <view class="my_querendb_item2_xuanze">
                                    <text>{{ chuhuolist[index]}}</text>
                                    <image :src="imgUrl+'/dzx_img133.png'"></image>
                                </view>
                            </picker>
                        </view>
                        <view class="my_querendb_item2_cont">
                            <view class="my_querendb_item2_title">
                                <text>*</text>
                                {{$t('打包服务')}}
                            </view>
                            <view class="my_querendb_item2_txts">
                                <view class="my_querendb_item2_wenben">
                                    {{$t('运输只能够不包破损，建议选择合适的包装方式，可多选，超特大件另议非要。打包后重量会有所增加，实际重量以出货后置！')}}
                                </view>
                                <view class="my_querendb_item2_txtlist">
                                    <view
                                        class="my_querendb_item2_txtcont"
                                        @tap="gouxuanze"
                                        :data-id="item.id"
                                        :data-index="index"
                                        v-for="(item, index) in baozhuanglist"
                                        :key="index"
                                    >
                                        <image :src="imgUrl + (item.is_show ? 'dzx_img167' : 'dzx_img166') + '.png'"></image>

                                        <view class="my_querendb_item2_txtcont_t1">
                                            {{ item.name }}(
                                            <text>{{ item.price }}/件</text>
                                            )
                                        </view>
                                    </view>
                                </view>
                            </view>
                        </view>
						<view class="dairuku_xgxx_item1_cont">
						    <view class="dairuku_top_l">
						        <image :src="imgUrl+'/dzx_img28.png'"></image>
						        <text>{{$t('重量')}}</text>
						    </view>
						    <view class="dairuku_top_r">
						        <input type="digit" style="width: 35%" :placeholder="setting.weight_mode.unit"  v-model="weight" />
						    </view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
						    <view class="dairuku_top_l">
						        <image :src="imgUrl+'/dzx_img28.png'"></image>
						        <text>{{$t('保险费')}}</text>
						    </view>
						    <view class="dairuku_top_r">
						        <input type="digit" style="width: 35%" :placeholder="setting.price_mode.unit"  v-model="insurefree" />
						    </view>
						</view>
						<view class="yunfeigusuan_item1_title">
						    <view class="yunfeigusuan_item1_l">
						        <image style="width: 40rpx; height: 42rpx" :src="imgUrl+'/dzx_img41.png'"></image>
						        <text>{{$t('货物尺寸')}}</text>
						        <view class="yunfeigusuan_item2_t1">({{$t('选填输入尺寸')}})</view>
						    </view>
						</view>
						<view class="yunfeigusuan_item2_list">
						    <view class="yunfeigusuan_item2_cont">
						        <input type="digit" :placeholder="$t('长')+'('+ setting.size_mode.unit+')'"  v-model="length"/>
						    </view>
						    <view class="yunfeigusuan_item2_cont">
						        <input type="digit" :placeholder="$t('宽')+'('+ setting.size_mode.unit+')'" v-model="width"/>
						    </view>
						    <view class="yunfeigusuan_item2_cont">
						        <input type="digit" :placeholder="$t('高')+'('+ setting.size_mode.unit+')'" v-model="height" />
						    </view>
                        </view>					
                        <view class="my_querendb_item2_cont" style="margin-top: 0">
                            <view class="my_querendb_item2_title">{{$t('管理员备注')}}</view>
                            <view class="my_querendb_item2_neirong">
                                <textarea @input="remarkFun" :placeholder="$t('请输入管理员备注')" name="" id="" cols="30" rows="10"></textarea>
                            </view>
                        </view>
						<view class="cangkuyuan_saomaruku_item1_cont2" style="margin-top:10px;margin-bottom: 100px;border-bottom: none">
						    <view class="cangkuyuan_saomaruku_item1_cont_l">
						        <image :src="imgUrl+'/dzx_img192.png'"></image>
						        <text>{{$t('拍照上传')}}</text>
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
                        <view class="my_querendb_item3" @tap="gouxuan">
                            <image :src="imgUrl + (isshows ? 'dzx_img131' : 'dzx_img132') + '.png'"></image>
                            <view class="my_querendb_item3_t1">
                                {{$t('已查看并同意')}}
                                <text @tap="guizeshows">《{{ guizes.article_title }}》</text>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
			
			
            <view class="my_querendb_btn">
                <view class="my_querendb_btns">
                    <view @tap="jumpzuo" class="my_querendb_btn1">{{$t('取消')}}</view>
                    <view v-if="!quedingflag" class="my_querendb_btn2" @tap="queding">{{$t('确定')}}</view>
                </view>
            </view>

            <view class="baoguo_guize" v-if="guizeshow">
                <view class="baoguo_guize_banner">
                    <view class="baoguo_guize_title">《{{ guizes.article_title }}》</view>
                    <rich-text :nodes="article_content"></rich-text>
                    <view class="baoguo_guize_btns" @tap="isguizeshows">
                        <view class="baoguo_guize_btns_txt">{{$t('我知道了')}}</view>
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
			platform:app.$vm.platform,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
			weight_mode:uni.getStorageSync('weight_mode'),
			price_mode:uni.getStorageSync('price_mode'),
			setting:uni.getStorageSync('setting'),
			is_packagestation:uni.getStorageSync('is_packagestation'),
            guizeshow: false,
            addressDetail: '',
            arrlistquanbu: [],
            address_id: 0,
            index: 0,
            chuhuoarr: [],
			quedingflag:false,
            //出货渠道
            chuhuolist: [],
			imageSrc:[],
			imageIds:[],
			deleteIds:[],
            //出货渠道列表
            baozhuanglist: [],
			yonghuid: '',
			userCode:'',
            current: [],
            remark: '',
            isshows: false,
			userinfo:{},
            guizes: {
                article_title: ''
            },

            optionsid: '',
            optionssum: '',
            shuliang: '',
            article_content: '',
			ischoose:1,
			express:"",
			weight:'',
			length:'',
			width:'',
			height:'',
			insurefree:'',
			clickTimer: null, // 用于检测双击
			clickIndex: -1, // 记录上次点击的图片索引
			selectedPackList: [],
			packageIds: '',
			selectedPackWeight: 0
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(e){
        var that = this;
		that.express = decodeURIComponent(e.pack || '');
		that.packageIds = e.package_ids || '';
		that.selectedPackList = that.express ? that.express.split(',').filter((item) => item) : [];
		that.selectedPackWeight = Number(e.selected_weight || 0);
		if (e.user_id) {
			that.yonghuid = e.user_id;
		}
		if (e.user_code) {
			that.userCode = e.user_code;
		}
        that.navH = app.globalData.navHeight;
        that.chuhuolistFun();
        that.baozhuang();
        that.guize();
		if (that.yonghuid) {
			that.searchUserId();
		} else if (that.userCode) {
			that.userCodeFun({
				detail: {
					value: that.userCode
				}
			});
		}
    },
    onShow() {
        var that = this;
		uni.setNavigationBarTitle({
		      title: uni.getStorageSync("setting").name +' - ' +uni.getStorageSync("setting").title
		});
		var that = this;
		let pages = getCurrentPages();
		let currPage = pages[pages.length - 1];
		console.log(currPage,6756);
		// #ifdef MP-WEIXIN
		if (currPage.data && currPage.data.user_id) {
			that.yonghuid = currPage.data.user_id;
			that.searchUserId();
		}
		// #endif
		// #ifdef H5
		if (currPage && currPage.user_id) {
			that.yonghuid = currPage.user_id;
			that.searchUserId();
		}
		// #endif
		if (currPage && currPage.address_id) {
			that.address_id = currPage.address_id;
			that.getaddress();
		}		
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
		userCodeFun(e) {
			var that = this;
		    that.userCode = e.detail.value
			//查询下该用户的包裹存在什么货架上
			var data = {
			    token: uni.getStorageSync('token'),
			    user_id: that.userCode,
			};
			request.post(`index.php?s=/api/user/getUserInfoByCode&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					that.userinfo = res.data.data.userinfo;
					that.yonghuid = that.userinfo.user_id;
					that.userCode = that.userinfo.user_code;
				}
			});
		},
		searchUserId(){
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				user_id:that.yonghuid
			};
			request.post(`index.php?s=/api/user/getUserInfoById&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					that.userinfo = res.data.data.userinfo;
					that.yonghuid = that.userinfo.user_id;
					that.userCode = that.userinfo.user_code;
				}
			});
		},
		toChooseMark(){
			uni.navigateTo({
				url: '/pages/cangkuyuans/userlist/userlist'
			});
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
						console.log('上传失败', err);
						// 调用回调函数
						if(callback && typeof callback === 'function') {
							callback();
						}
					}
			    });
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
                    that.guizes= res.data.data.detail
                    that.article_content= article_content
                }
            });
        },

        //勾选
        gouxuan() {
            this.isshows=!this.isshows;
        },

        remarkFun(e) {
            this.remark=e.detail.value;
        },

		queding() {
            var that = this;
			if (!that.packageIds && !that.express) {
				uni.showToast({
					title: this.$t('请先添加包裹'),
					icon: 'none'
				});
				return;
			}
			if (!that.isshows) {
				uni.showToast({
					title: this.$t('请查看并勾选规则'),
					icon: 'none'
				});
				return;
			}
			if (!that.address_id) {
				uni.showToast({
					title: this.$t('请先填写地址'),
					icon: 'none'
				});
				return;
			}
			if (!that.chuhuoarr.length || !that.chuhuoarr[that.index]) {
				uni.showToast({
					title: this.$t('请先选择出货渠道'),
					icon: 'none'
				});
				return;
			}
			var data = {
				packids:that.express,
				package_ids: that.packageIds,
				line_id: that.chuhuoarr[that.index].id,
				pack_ids: that.current.join(','),
				address_id: that.address_id,
				remark: that.remark,
				weight:that.weight,
				height:that.height,
				width:that.width,
				length:that.length,
				imageIds:that.imageIds,
				deleteIds:that.deleteIds,
				insurefree:that.insurefree,
				user_id:that.yonghuid,
				token: uni.getStorageSync('token')
			};
			that.quedingflag = true,
			request.post(`index.php?s=/api/package/quickPackageItAll&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					console.log(res, 'add');
					uni.showToast({
						title: res.data.data
					});
					var orderId = res.data && res.data.data && typeof res.data.data === 'object' ? res.data.data.id : '';
					setTimeout(() => {
						if (orderId) {
							uni.navigateTo({
								url: '/pages/cangkuyuans/cangkuyuan_jianlianqd/cangkuyuan_jianlianqd?id=' + orderId + '&type=0',
							});
						} else {
							uni.navigateTo({
								url: "/pages/cangkuyuans/cangkuyuan_fengxiang/cangkuyuan_fengxiang?id=0",
							});
						}
					}, 1000);
				} else {
					that.quedingflag = false;
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			}).catch(() => {
				that.quedingflag = false;
			});    
        },
        //勾选包装
        gouxuanze(e) {
            var that = this;
            var baozhuanglist = that.baozhuanglist;
            var current = that.current;

            if (baozhuanglist[e.currentTarget.dataset.index].is_show) {
                baozhuanglist[e.currentTarget.dataset.index].is_show = false;

                for (var i = 0; i < current.length; i++) {
                    if (e.currentTarget.dataset.id == current[i]) {
                        current.splice(i, 1);
                    }
                }
            } else {
                baozhuanglist[e.currentTarget.dataset.index].is_show = true;
                current.push(e.currentTarget.dataset.id);
            }

            that.current = current;
            that.baozhuanglist =  baozhuanglist;
   
            console.log(current, '?current');
        },

        //包装服务
        baozhuang() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/package/postservice&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    console.log(res, 'add');
                    that.baozhuanglist=res.data.data
                }
            });
        },

        //出货渠道列表
        chuhuolistFun() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
				address_id:that.address_id
            };
            request.post(`index.php?s=/api/package/lineplus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    var arrlist = [];
                    for (var i in res.data.data.data) {
                        arrlist.push(res.data.data.data[i].name);
                    }
					that.chuhuoarr = res.data.data.data;
					that.chuhuolist = arrlist;
					if (!that.chuhuoarr.length) {
						that.index = 0;
						return;
					}
					if (that.index >= that.chuhuoarr.length) {
						that.index = 0;
					}
                }
            });
        },

        //选择仓库
        bindPickerChange: function (e) {
            console.log('picker发送选择改变，携带值为', e.detail.value);
            this.index = e.detail.value
        },

        //跳转选择地址
        tioazhuans() {
            uni.navigateTo({
                url: '/pages/cangkuyuans/dsdizhi/dizhi?type=xuanze'
            });
        },
		
		//地址列表
		getaddress() {
		    var that = this;
		    var data = {
				address_id:that.address_id,
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/address/getAddress&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
					that.addressDetail = res.data.data.detail
					this.address_id = res.data.data.detail.address_id
					that.chuhuolistFun();
		        }
		    });
		},
		
        isguizeshows() {
            this.guizeshow = false
        },

        guizeshows() {
            this.guizeshow = true
        },

        jumpzuo() {
            uni.navigateBack()
        }
    }
};
</script>
<style>
@import './cangkuyuan_piliangdabao.css';
</style>
