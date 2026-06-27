<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 60px;">
			<view class="pack_service_tab" v-if="is_packagestation==1">
				  <view :class="['pack_service_tab_item',currentTab==1?'active':'']" @tap="onTabChange" data-tab = '1'>
					    {{ $t('送货上门') }}
				  </view>
				  <view :class="['pack_service_tab_item',currentTab==2?'active':'']" @tap="onTabChange" data-tab = '2'>
				  		{{ $t('选择自提') }}			    
				  </view>
			</view>
            <view class="my_querendb_center">
                <view class="my_querendb_item1" v-if="currentTab==1">
                    <view class="my_querendb_item1_dis" v-if="addressDetail == ''" @tap="tioazhuans">
                        <view class="my_querendb_item1_l">
                            <image :src="imgUrl+'/dzx_img164.png'"></image>
                            <text @tap="tioazhuans">{{ $t('添加收货地址') }}</text>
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
                            <text @tap="tioazhuans">{{ $t('更换') }}</text>
                        </view>
                    </view>
                    <view class="my_querendb_item1_img">
                        <image :src="imgUrl+'/dzx_img46.png'"></image>
                    </view>
                </view>
				<view class="my_querendb_item1" v-if="currentTab==2">
				    <view class="my_querendb_item1_dis"  v-if="dlslistall.length == 0"  data-url="/pages/mys/select_agent/select_agent?type=xuanze" @tap="tiaozhuandadizhi">
				        <view class="my_querendb_item1_l">
				            <image :src="imgUrl+'/dzx_img164.png'"></image>
				            <text @tap="tiaozhuandadizhi">{{ $t('选择自提点') }}</text>
				        </view>
				        <view class="my_querendb_item1_r">
				            <image :src="imgUrl+'/dzx_img165.png'"></image>
				        </view>
				    </view>
				    <view class="my_querendb_item1_dis" v-if="dlslistall.length != 0">
				        <view class="my_querendb_item1_l">
				           <image :src="imgUrl+'/dzx_img164.png'"></image>
				           <view class="my_querendb_item1_ltxt">
				               <view class="my_querendb_item1_lt1">{{ dlslist.name }} {{ dlslist.phone }}</view>
				               <view class="my_querendb_item1_lt2">
				                   {{ dlslist.country }}{{ dlslist.province }}{{ dlslist.city }}{{ dlslist.district }}{{ dlslist.detail }} {{ dlslist.door }}
				               </view>
				           </view>
				        </view>
				        <view class="my_querendb_item1_r">
				            <text  data-url="/pages/mys/select_agent/select_agent?type=xuanze" @tap="tiaozhuandadizhi">{{ $t('更换') }}</text>
				        </view>
				    </view>
				    <view class="my_querendb_item1_img">
				        <image :src="imgUrl+'/dzx_img46.png'"></image>
				    </view>
				</view>
                <view class="my_querendb_item2">
                    <view class="my_querendb_item2_list">
                        <view class="my_querendb_item2_cont">
                            <view class="my_querendb_item2_title">
                                <text>*</text>
                                {{ $t('出货渠道') }}
                            </view>
                            <picker @change="bindPickerChange" :value="index" :range="chuhuolist">
                                <view class="my_querendb_item2_xuanze">
                                    <text>{{ chuhuolist[index]}}</text>
                                    <image :src="imgUrl+'/dzx_img133.png'"></image>
                                </view>
                            </picker>
                        </view>
						<view class="cangkuyuan_saomaruku_item1_cont" v-if="type != 0">
						    <view class="cangkuyuan_saomaruku_item1_cont_l">
						        <image :src="imgUrl+'/dzx_img190.png'"></image>
						        <text>{{ $t('重量') }}({{weight_mode.unit}})</text>
						    </view>
						    <view class="cangkuyuan_saomaruku_item2_r3">
						        <input type="digit" 
								:placeholder="$t('请输入包裹重量')" @input="zhongliangFun" :value="arrlist.weight" />
						    </view>
						</view>
						<view class="cangkuyuan_saomaruku_item1_cont2" :style="type != 1 ? 'border:none' : ''">
						    <view class="cangkuyuan_saomaruku_item1_cont_l">
						        <image :src="imgUrl+'/dzx_img191.png'"></image>
						        <text>{{$t('包裹体积(选填)')}}</text>
						    </view>
						    <view class="cangkuyuan_saomaruku_item2_r4">
						        <view class="cangkuyuan_saomaruku_item2_r4_cont">
						            <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('长') }}</view>
						            <input type="digit" :placeholder="$t('单位')+':' + setting.size_mode.unit" @input="changFun"  />
						        </view>
						        <view class="cangkuyuan_saomaruku_item2_r4_cont">
						            <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('宽') }}</view>
						            <input type="digit" :placeholder="$t('单位')+':' + setting.size_mode.unit" @input="kuanFun" />
						        </view>
						        <view class="cangkuyuan_saomaruku_item2_r4_cont">
						            <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('高') }}</view>
						            <input type="digit" :placeholder="$t('单位')+':' + setting.size_mode.unit" @input="gaoFun"  />
						        </view>
						    </view>
						</view>
                       <view class="my_querendb_item2_cont">
                            <view class="my_querendb_item2_title">
                                <text>*</text>
                                {{ $t('付款方式') }}
                            </view>
							<picker @change="bindPickerChangePay" :value="tindex" :range="payType">
							    <view class="my_querendb_item2_xuanze">
							        <text>{{ payType[tindex]}}</text>
							        <image :src="imgUrl+'/dzx_img133.png'"></image>
							    </view>
							</picker>
                        </view>
                        <view class="my_querendb_item2_cont">
                            <view class="my_querendb_item2_title">
                                <text>*</text>
                                {{ $t('打包服务') }}
                            </view>
                            <view class="my_querendb_item2_txts">
                                <view class="my_querendb_item2_wenben">
                                   {{ $t('运输只能够不包破损，建议选择合适的包装方式，可多选，超特大件另议非要。打包后重量会有所增加，实际重量以出货后置！') }} 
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
                        <view class="my_querendb_item2_cont" style="margin-top: 0">
                            <view class="my_querendb_item2_title">{{ $t('备注信息') }}</view>
                            <view class="my_querendb_item2_neirong">
                                <textarea @input="remarkFun" :placeholder="$t('请输入备注信息')" name="" id="" cols="30" rows="10"></textarea>
                            </view>
                        </view>
                        <view class="my_querendb_item3" @tap="gouxuan">
                            <image :src="imgUrl + (isshows ? 'dzx_img131' : 'dzx_img132') + '.png'"></image>
                            <view class="my_querendb_item3_t1">
                                {{ $t('已查看并同意') }}
                                <text @tap="guizeshows">《{{ guizes.article_title }}》</text>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
            <view class="my_querendb_btn">
                <view class="my_querendb_btns">
                    <view class="my_querendb_btn1">{{ $t('取消') }}</view>
                    <view class="my_querendb_btn2" @tap="queding">{{ $t('确定') }}</view>
                </view>
            </view>

            <view class="baoguo_guize" v-if="guizeshow">
                <view class="baoguo_guize_banner">
                    <view class="baoguo_guize_title">《{{ guizes.article_title }}》</view>
                    <rich-text :nodes="article_content"></rich-text>
                    <view class="baoguo_guize_btns" @tap="isguizeshows">
                        <view class="baoguo_guize_btns_txt">{{ $t('我知道了') }}</view>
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
			weight_mode:uni.getStorageSync('weight_mode'),
			price_mode:uni.getStorageSync('price_mode'),
			is_packagestation:uni.getStorageSync('is_packagestation'),
            guizeshow: false,
			currentTab:1,
            arrlist: {
                name: '',
                phone: '',
                country: '',
                province: '',
                city: '',
                district: '',
                detail: '',
                door: ''
            },
			dlslist: {
			    name: '',
			    phone: '',
			    country: '',
			    province: '',
			    city: '',
			    district: '',
			    detail: '',
			    door: ''
			},
			dlslistall:[],
			addressDetail:'',
            arrlistquanbu: [],
            address_id: '',
			address_zt_id:'',
            index: 0,
			tindex:0,
            chuhuoarr: [],

            //出货渠道
            chuhuolist: [],
			//支付方式
			payType:[
				this.$t('寄付'),
				this.$t('到付')
			],
            //出货渠道列表
            baozhuanglist: [],
			weight_mode:uni.getStorageSync('weight_mode'),
			price_mode:uni.getStorageSync('price_mode'),
			setting:uni.getStorageSync('setting'),
            current: [],
            remark: '',
            isshows: false,

            guizes: {
                article_title: ''
            },
			zhongliang:'',
			chang:'',
			kuan:'',
			gao:'',
            optionsid: '',
            optionssum: '',
            shuliang: '',
            article_content: '',
			ischoose:1,
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
		console.log(options,5678)
        that.optionssum = options.sum
        that.shuliang = options.shuliang
		
        // that.dizhilist();
		// that.dldlist();
        that.chuhuolistFun();
        that.baozhuang();
        that.guize();
    },
    onShow() {
        var that = this;
        let pages = getCurrentPages();
        let currPage = pages[pages.length - 1];
        if (currPage.address_id && currPage.ischoose==2) {
			if (this.currentTab==1){
				this.address_id = currPage.address_id
				this.dizhilist();
			}else if(this.currentTab==2){
				this.address_zt_id = currPage.address_id
				this.dldlist();
			}
			// 重置状态，避免重复处理
			currPage.ischoose = 1;
        }
		
		// 
		// console.log(that.arrlist,88787);
		// console.log(that.dlslist,66565);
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
		//重量
		zhongliangFun(e) {
		    this.zhongliang = e.detail.value
		},
		
		//长
		changFun(e) {
			this.chang = e.detail.value
		},
		
		//宽
		kuanFun(e) {
			this.kuan = e.detail.value
		},
		
		//高
		gaoFun(e) {
			this.gao = e.detail.value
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
                    that.guizes = res.data.data.detail
                    that.article_content = article_content
                }
            });
        },

        //勾选
        gouxuan() {
            this.isshows = !this.isshows
        },

        remarkFun(e) {
			this.remark = e.detail.value
    
        },
		onTabChange(e){
		   var tabId = e.currentTarget.dataset.tab;
		   this.currentTab = tabId
		   if(tabId==1){
			   this.dizhilist();
		   }else{
			   this.dldlist();
		   }
		},
        queding() {
            var that = this;

            if (that.current.length == 0) {
                uni.showToast({
                    title: this.$t('还未勾选包装服务'),
                    icon: 'none'
                });
            } else {
                console.log(that.arrlist, '?');

                if (that.arrlist) {
					
                    var data = {
                        // packids: that.optionsid,
                        line_id: that.chuhuoarr[that.index].id,
                        pack_ids: that.current.join(','),
                        address_id: this.currentTab==1?that.address_id:that.address_zt_id,
                        remark: that.remark,
						length: that.chang,
						width: that.kuan,
						weight:that.zhongliang,
						height:that.gao,
						payType:that.tindex,
                        token: uni.getStorageSync('token')
                    };
					console.log(that.address_zt_id,87676756)
                    if (that.isshows) {
                        if (this.currentTab==1?that.address_id:that.address_zt_id) {
                            request.post(`index.php?s=/api/package/fastPack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                                if (res.data.code == 1) {
                                    console.log(res, 'add');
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
                        } else {
                            uni.showToast({
                                title: this.$t('请先填写地址'),
                                icon: 'none'
                            });
                        }
                    } else {
                        uni.showToast({
                            title: this.$t('请查看并勾选规则'),
                            icon: 'none'
                        });
                    }
                } else {
                    uni.showToast({
                        title: this.$t('还未填选地址'),
                        icon: 'none'
                    });
                }
            }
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

            that.current = current,
            that.baozhuanglist = baozhuanglist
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
                    that.baozhuanglist = res.data.data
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
			console.log(this.address_id,67777777)
            request.post(`index.php?s=/api/package/lineplus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    var arrlist = [];

                    for (var i in res.data.data.data) {
                        arrlist.push(res.data.data.data[i].name);
                    }

                    console.log(arrlist, 'arrlist?');
                    that.chuhuoarr = res.data.data.data,
                    that.chuhuolist = arrlist
                }
            });
        },

        //选择仓库
        bindPickerChange: function (e) {
			console.log(e.detail.value)
            console.log('picker发送选择改变，携带值为', e.detail.value);
            this.index = e.detail.value
        },
		
		//选择支付
		bindPickerChangePay: function (e) {
		    console.log('picker发送选择改变，携带值为', e.detail.value);
		    this.tindex = e.detail.value
		},

        //跳转选择地址
        tioazhuans() {
            uni.navigateTo({
                url: '/pages/cangkuyuans/dsdizhi/dizhi?type=xuanze'
            });
        },
		
		//跳转选择地址
		tiaozhuandadizhi() {
		    uni.navigateTo({
		        url: '/pages/cangkuyuans/dsdizhi/dizhi?type=xuanze'
		    });
		},

        //地址列表
        dizhilist() {
            var that = this;
            var data = {
				address_id:that.address_id,
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/address/getAddress&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    if (that.address_id != '') {
                        that.address_id = res.data.data.detail['address_id']
                        that.addressDetail = res.data.data.detail
                    }
					console.log(that.address_id, 'addid');
					that.chuhuolistFun();
                }
            });
        },
		
		
		//地址列表
		dldlist() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/address/dslists&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            console.log(that.address_zt_id, '666');
		
		            if (this.address_zt_id != '') {
		                var items_1 = {};
		
		                for (var i = 0; i < res.data.data.list.length; i++) {
		                    if (that.address_zt_id == res.data.data.list[i].address_id) {
		                        items_1 = res.data.data.list[i];
		                    }
		                }
		                that.dlslist =  items_1,
		                that.dlslistall = res.data.data.list
		            } else {
		                
		                that.address_zt_id = res.data.data.list[0]['address_id']
						that.dlslist = res.data.data.list[0]
						that.dlslistall = res.data.data.list
						console.log(that.dlslist, '56786');
		            }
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
@import './enterrder.css';
</style>
