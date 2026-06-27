<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_baoguoliebiao_center">
                <view class="cangkuyuan_baoguoliebiao_item1">
                    <view class="cangkuyuan_baoguoliebiao_item1_dis">
                        <image :src="imgUrl+'/dzx_img38.png'"></image>
                        <input type="text" :placeholder="$t('请输入单号/会员ID/会员编号/昵称')" @confirm="keywordFun" @input="keywordFun"/>
                    </view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item2" v-if="liebiaos == 0">
                    <view class="cangkuyuan_baoguoliebiao_item2_t2" @tap="qiehuan(1)" data-id="1">{{ $t('当前待查验数量') }}：{{ zongshu.no }}</view>
                    <view class="cangkuyuan_baoguoliebiao_item2_t1" @tap="qiehuan(2)" data-id="2">{{ $t('总已查验数量') }}：{{ zongshu.in }}</view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item2" v-if="liebiaos == 1">
                    <view class="cangkuyuan_baoguoliebiao_item2_t2" @tap="qiehuan(1)" data-id="2">{{ $t('当前未打包数量') }}：{{ zongshu.no }}</view>
                    <view class="cangkuyuan_baoguoliebiao_item2_t1" @tap="qiehuan(2)" data-id="1">{{ $t('总已打包数量') }}：{{ zongshu.in }}</view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item3">
                    <view class="cangkuyuan_baoguoliebiao_item3_list">
                        <view class="cangkuyuan_baoguoliebiao_item3_cont" v-for="(item, index) in arrlist" :key="index">
                            <view class="cangkuyuan_baoguoliebiao_item3_title">
                                <view class="cangkuyuan_baoguoliebiao_item3_l">
                                    <image :src="item.avatarUrl?item.avatarUrl:imgUrl+'/dzx_img94.png'" mode="aspectFill"></image>
                                    <text>{{ item.nickName || '' }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_r" v-if="liebiaos == 1" style="color: #f32544">共{{ item.num }}包裹</view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_wenben">
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=1">
                                    {{ $t('用户ID') }}：
                                    <text>{{ item.user_id }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=0">
								    {{ $t('用户Code') }}：
								    <text>{{ item.user_code }}</text>
								</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="liebiaos == 0">
                                    {{ $t('集运单号') }}：
                                    <text>{{ item.order_sn }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="liebiaos == 1">
                                    {{ $t('包裹单号') }}：
                                    <text>{{ item.order_sn }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.line">
								    {{ $t('集运路线') }}：
								    <text>{{ item.line.name }}</text>
								</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1">
                                    {{ $t('申请打包时间') }}：
                                    <text>{{ item.updated_time }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.pick_time">
								    {{ $t('打包完成时间') }}：
								    <text>{{ item.pick_time }}({{item.is_pay_type.text}})</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.pay_time">
								    {{ $t('支付时间') }}：
								    <text>{{ item.pay_time }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('包裹是否全部出库') }}：
								    <text>{{ item.is_scan==1?'未扫描完成':'已全部扫描' }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('支付状态') }}：
								    <text>{{ item.is_pay==1?'已支付':'未支付' }}</text>
								</view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_btns">
								<view v-if="item.status==1" class="dairuku_bottom_btn1" @tap="editorder" :data-id="item.id" :data-scan="item.is_scan">{{ $t('确认封箱') }}</view>
								<view v-if="item.status==1" class="dairuku_bottom_btn1" @tap="addSonorder" :data-id="item.id" :data-scan="item.is_scan">{{ $t('添加分箱') }}</view>
                                <view class="dairuku_bottom_btn1" @tap="editporder" :data-id="item.id">{{ $t('编辑订单') }}</view>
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
			setting:uni.getStorageSync('setting'),
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            liebiaos: 0,
            //0是待查验清单，1是打包列表
            //分页
            page: 1,
            ispage: true,
            arrlist: [],
            zongshu: {
                no: '',
                in: ''
            },
            urllist: '',
            urlzongshu: '',
            type: 0,
            keyword: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.liebiaos = options.id
    },
    onShow() {
        var that = this;
        that.page = 1
		that.ispage =  true
		that.arrlist = []

        if (that.liebiaos == 0) {
            that.urlzongshu = 'index.php?s=/api/Useropration/loadingpackTotal'
			that.urllist = 'index.php?s=/api/userOpration/isoverpack'
			that.type =  1
        } else {
			that.urlzongshu = 'index.php?s=/api/userOpration/inpackTotal'
			that.urllist = 'index.php?s=/api/userOpration/inpack'
			that.type =  2
        }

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
		editporder(e){
			uni.navigateTo({
			    url: '/pages/cangkuyuans/checkorderdetail/checkorderdetail?id='+ e.currentTarget.dataset.id
			});
		},
		
		addSonorder(e){
			uni.navigateTo({
			    url: '/pages/cangkuyuans/cangkuyuan_sonorder/cangkuyuan_sonorder?id='+ e.currentTarget.dataset.id
			});
		},
		editorder(e){
			var that = this;
			var data = {
			    token: uni.getStorageSync('token'),
				id:e.currentTarget.dataset.id,
				status:5
			};
			console.log(e)
			if(e.currentTarget.dataset.scan==1){
				uni.showToast({
					icon:'none',
					title:this.$t('包裹未全部扫描出库')
				})
				console.log(456)
				return ;
			}
			uni.showModal({
				title: this.$t('温馨提示'),
				content: this.$t('订单状态将更改为已查验'),
				success(res) {
					if (res.confirm) {
					request.post(`index.php?s=/api/Useropration/changeOrderStatus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
							if (res.data.code == 1) {
								uni.showToast({
									title: res.data.data
								});
								that.arrlist = [];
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
		
        keywordFun(e) {
            this.keyword = e.detail.value
			this.page = 1,
			this.ispage = true
			this.arrlist = []
            this.jianhuolist();
        },

        qiehuan(e) {
			this.page = 1,
			this.ispage = true
			this.arrlist = []
			this.type = e
            this.jianhuolist();
        },

        godetails(e) {
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_jianlianqd/cangkuyuan_jianlianqd?id=' + e + '&type=' + this.liebiaos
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
                    that.zongshu =  res.data.data
                    console.log(res, 're??');
                }
            });
        },

        //列表
        jianhuolist() {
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
@import './cangkuyuan_fengxiang.css';
</style>
