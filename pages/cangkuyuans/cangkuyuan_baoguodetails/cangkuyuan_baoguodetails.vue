<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 130rpx;">
            <view class="cangkuyuan_baoguodetails_center">
                <view class="cangkuyuan_baoguodetails_item1">
                    <view class="cangkuyuan_baoguodetails_item1_dis">
                        <image :src="baoguoxq.member.avatarUrl" mode="aspectFill"></image>
                        <view class="cangkuyuan_baoguodetails_txt">
                            <view class="cangkuyuan_baoguodetails_item1_t1">{{ baoguoxq.member.nickName }}</view>
                            <view class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=1">
                                {{ $t('用户ID') }}：
                                <text>{{ baoguoxq.member.user_id }}</text>
                            </view>
							<view class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=0">
								{{ $t('用户Code') }}：
								<text>{{ baoguoxq.member.user_code }}</text>
							</view>
                        </view>
                    </view>
                </view>
                <view class="cangkuyuan_baoguodetails_item2">
                    <view class="cangkuyuan_baoguodetails_item2_title">
                        <image :src="imgUrl+'/dzx_img30.png'"></image>
                        <text>{{ $t('快递信息') }}</text>
                    </view>
                    <view class="cangkuyuan_baoguodetails_item2_list">
                        <view class="cangkuyuan_baoguodetails_item2_cont">
                            <view class="cangkuyuan_baoguodetails_item2_cont_title">
                                <view class="cangkuyuan_baoguodetails_item2_cont_t1">1</view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_t2">{{ $t('包裹单号') }}：{{ baoguoxq.express_num }}</view>
                            </view>
                            <view class="cangkuyuan_baoguodetails_item2_cont_wenben">
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1">
                                    {{ $t('包裹状态') }}：
                                    <text :style="baoguoxq.status == 2 ? '' : 'color: #F32544;'">{{ baoguoxq.status == 2 ? '已入库' : '未入库' }}</text>
                                </view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1">
                                    {{ $t('预约时间') }}：
                                    <text>{{ baoguoxq.visit_data_time }}</text>
                                </view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1" @tap="fuzhijaddress()" >
                                    {{ $t('寄件地址') }}：
                                    <text>{{ baoguoxq.jaddress.country }}</text>
									<text>{{ baoguoxq.jaddress.province }}</text>
									<text>{{ baoguoxq.jaddress.city }}</text>
									<text>{{ baoguoxq.jaddress.detail }}</text>
									<text style="color:blue">[{{ $t('复制')}}]</text>
                                </view>
								<view class="cangkuyuan_baoguodetails_item2_cont_w1" @tap="fuzhiaddress()" >
								    {{ $t('收件地址') }}：
								    <text>{{ baoguoxq.address.country }}</text>
								    <text>{{ baoguoxq.address.province }}</text>
								    <text>{{ baoguoxq.address.city }}</text>
								    <text>{{ baoguoxq.address.detail }}</text>
									<text style="color:blue">[{{ $t('复制')}}]</text>
								</view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1" v-if="baoguoxq.entering_warehouse_time">
                                    {{ $t('入库时间') }}：
                                    <text>{{ baoguoxq.entering_warehouse_time }}</text>
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
            <view class="cangkuyuan_item5">
                <view class="cangkuyuan_item5_posi">
                    <view class="cangkuyuan_item5_btn" @tap="tioazhuans">
                        <image :src="imgUrl+'/dzx_img197.png'"></image>
                        <text>{{ $t('扫码入库') }}</text>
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
            optionsid: 0,
			setting:uni.getStorageSync('setting'),
            baoguoxq: {
                member: {
                    avatarUrl: '',
                    nickName: '',
                    user_id: ''
                },
                express_num: '',
                status: 0,
                country: {
                    title: ''
                },
                shop: '',
                created_time: ''
            }
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.optionsid = options.id
        that.baoguoxqFun();
    },
    onShow() {
        var that = this;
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
		//复制
		fuzhijaddress: function() {
			var that = this;
			uni.setClipboardData({
				data: that.baoguoxq.jaddress.name + ',' +
				that.baoguoxq.jaddress.phone + ',' +
				that.baoguoxq.jaddress.country + 
				that.baoguoxq.jaddress.province +
				that.baoguoxq.jaddress.city +
				that.baoguoxq.jaddress.detail,
				success: function(res) {
					uni.getClipboardData({
						success: function(res) {
							uni.showToast({
								title: that.$t("复制成功"),
							});
						}
					});
				},
			});
		},
		fuzhiaddress: function() {
			var that = this;
			uni.setClipboardData({
				data: that.baoguoxq.address.name + ',' +
				that.baoguoxq.address.phone + ',' +
				that.baoguoxq.address.country + 
				that.baoguoxq.address.province +
				that.baoguoxq.address.city +
				that.baoguoxq.address.detail,
				success: function(res) {
					uni.getClipboardData({
						success: function(res) {
							uni.showToast({
								title: that.$t("复制成功"),
							});
						}
					});
				},
			});
		},
        //包裹详情
        baoguoxqFun() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                id: that.optionsid
            };
            request.post(`index.php?s=/api/userOpration/packdetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.baoguoxq = res.data.data
                }
            });
        }, 

        tioazhuans() {
			uni.navigateTo({
				url:"/pages/cangkuyuans/cangkuyuan_saomaruku/cangkuyuan_saomaruku?type=2&scanCode=" + this.baoguoxq.express_num
			})
        },

        jumpzuo() {
            uni.navigateBack()
        }
    }
};
</script>
<style>
@import './cangkuyuan_baoguodetails.css';
</style>
