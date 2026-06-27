<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-top:' +30 + 'px;'">
            <view class="cangkuyuan_baoguoliebiao_center">
                <view class="cangkuyuan_baoguoliebiao_item1">
                    <view class="cangkuyuan_baoguoliebiao_item1_dis">
                        <image :src="imgUrl+'/dzx_img38.png'"></image>
                        <input type="text" :placeholder="$t('请输入单号/会员ID/会员编号/昵称')" @confirm="keywordFun" @input="keywordFun"/>
                    </view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item2">
                    <view class="cangkuyuan_baoguoliebiao_item2_t2" @tap="qiehuan(7)" data-id="7">{{ $t('当前待取件数量') }}：{{ zongshu.no }}</view>
                    <view class="cangkuyuan_baoguoliebiao_item2_t1" @tap="qiehuan(8)" data-id="8">{{ $t('总已取件数量') }}：{{ zongshu.in }}</view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item3">
                    <view class="cangkuyuan_baoguoliebiao_item3_list">
                        <view class="cangkuyuan_baoguoliebiao_item3_cont" v-for="(item, index) in arrlist" :key="index">
                            <view class="cangkuyuan_baoguoliebiao_item3_title">
                                <view class="cangkuyuan_baoguoliebiao_item3_l">
                                    <image :src="item.member.avatarUrl?item.member.avatarUrl:imgUrl+'/dzx_img94.png'" mode="aspectFill"></image>
                                    <text>{{ item.member.nickName }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_r"  style="color: #f32544">{{ item.pay_type==1?$t('总已取件数量')+'/':'' }}{{ item.is_pay==2?$t('未支付'):$t('已支付') }}</view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_wenben">
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode.is_show !=1">
                                    {{ $t('用户ID') }}：
                                    <text>{{ item.member.user_id }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode.is_show !=0">
								    {{ $t('用户Code') }}：
								    <text>{{ item.member.user_code }}</text>
								</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.t_order_sn">
                                    {{ $t('国际单号') }}：
                                    <text>{{ item.t_order_sn }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('取件地址') }}：
								    <text>{{ item.address.country }},{{ item.address.province }},{{ item.address.city }},{{ item.address.detail }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('用户电话') }}：
								    <text>{{ item.address.phone }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.status==7 && item.shelfunititem">
								    {{ $t('所在货架') }}：
								    <text>{{ item.shelfunititem.shelfunit.shelf.shelf_name }}{{ item.shelfunititem.shelfunit.shelf_unit_no }}</text>
								</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.status==7 && item.shelfunititem && item.shelfunititem.shelf_unit_id">
                                    {{ $t('入库时间') }}：
                                    <text>{{ item.shoprk_time }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.status==8">
								    {{ $t('签收时间') }}：
								    <text>{{ item.receipt_time }}</text>
								</view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_btns">
								<view class="dairuku_bottom_btn1" v-if="item.status==7" @tap="getItOrder" :data-id="item.id">{{ $t('确认签收') }}</view>
								<view class="dairuku_bottom_btn1" v-if="item.is_focus_image==0" @tap="editorder" :data-id="item.id">{{ $t('拍照记录') }}</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_btn1" @tap="godetails(item.id)" :data-id="item.id">{{ $t('查看详情') }}</view>
                            </view>
                        </view>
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
            //分页
            page: 1,
            ispage: true,
            arrlist: [],
            zongshu: {
                no: '',
                in: ''
            },
            urlzongshu: '',
            type: 7,
            keyword: '',
			urlzongshu: 'index.php?s=/api/Useropration/waitPickPackTotal',
			urllist: 'index.php?s=/api/userOpration/waitPickPack',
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
        that.page = 1
		that.ispage = true
		that.arrlist = []
        that.jianhuolist();
        that.jianhuozongshu();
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
    onReachBottom: function () {
        if (this.ispage) {
            this.page = this.page + 1
            this.jianhuolist();
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
		editorder(e){
			uni.navigateTo({
			    url: '/pages/cangkuyuans/orderdetail/orderdetail?id='+ e.currentTarget.dataset.id
			});
		},
		
        keywordFun(e) {
            this.keyword = e.detail.value
			this.page = 1
			this.ispage = true
			this.arrlist = []
            this.jianhuolist();
        },
		getItOrder(e){
			var that =this;
			var data = {
			    token: uni.getStorageSync('token'),
				id:e.currentTarget.dataset.id
			};
			uni.showModal({
				title: this.$t('温馨提示'),
				content: this.$t('订单状态将更改为已签收'),
				success(res) {
					if (res.confirm) {
						request.post(`index.php?s=/api/userOpration/changeStatusByAdmin&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
								if (res.data.code == 1) {
									that.jianhuolist();
									that.jianhuozongshu();
								} else {
									uni.showToast({
										title: res.data.msg,
										icon: 'none'
									});
								}
						})
					}
				}
			})
		},
        qiehuan(e) {
            this.page = 1
			this.ispage = true
			this.arrlist= []
			this.type=  e
            this.jianhuolist();
        },

        godetails(e) {
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_jianlianqd/cangkuyuan_jianlianqd?id=' + e
            });
        },

        //总数
        jianhuozongshu() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token')
            };
            request.post(that.urlzongshu + `&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.zongshu = res.data.data
                    console.log(res, 're??');
                }
            });
        },

        //列表
        jianhuolist(e) {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'), 
                page: that.page,
                keyword: that.keyword,
                status: that.type
            };
            request.post(that.urllist + `&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				
                if (res.data.code == 1) {
                    if (that.page > res.data.data.last_page) {
                        that.ispage = false
                    } else {
                        that.arrlist = that.arrlist.concat(res.data.data.data)
                    }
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
@import './cangkuyuan_waitpicklist.css';
</style>
