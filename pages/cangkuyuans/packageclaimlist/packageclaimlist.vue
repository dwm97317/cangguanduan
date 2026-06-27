<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_baoguoliebiao_center">
                <view class="cangkuyuan_baoguoliebiao_item1">
                    <view class="cangkuyuan_baoguoliebiao_item1_dis">
                        <image :src="imgUrl+'/dzx_img38.png'"></image>
                        <input type="text" :placeholder="$t('请输入会员昵称/手机号/会员ID')" @confirm="huiche" @input="huiche"/>
                    </view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item3">
                    <view class="cangkuyuan_baoguoliebiao_item3_list">
                        <view class="cangkuyuan_baoguoliebiao_item3_cont" v-for="(item, index) in arrlist" :key="index">
                            <view class="cangkuyuan_baoguoliebiao_item3_title">
                                <view class="cangkuyuan_baoguoliebiao_item3_l">
                                    <image :src="item.user && item.user.avatarUrl ? item.user.avatarUrl : imgUrl+'/dzx_img19.png'" mode="aspectFill"></image>
                                    <text>{{item.user && item.user.nickName ? item.user.nickName :  $t('暂无用户') }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_r"></view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_wenben">
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=1">
                                    {{ $t('用户ID') }}：
                                    <text>{{ item.user.user_id ? item.user.user_id :  $t('暂无ID') }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=0">
								    {{ $t('用户Code') }}：
								    <text>{{ item.user && item.user.user_code ? item.user.user_code :  $t('暂无用户Code') }}</text>
								</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1">
                                    {{ $t('包裹单号') }}：
                                    <text>{{ item.package.express_num }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.package.shelfunititem && item.package.shelfunititem.shelf_unit_id">
								    {{ $t('所在货架') }}：
								    <text>{{ item.package.shelfunititem.shelfunit.shelf.shelf_name }}{{ item.package.shelfunititem.shelfunit.shelf_unit_no }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('认领时间') }}：
								    <text>{{ item.create_time }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1 cangkuyuan_qsbaoguo_item2">
								    {{ $t('包裹备注') }}：
								    <input type="text" v-model="remark" :placeholder="$t('请输入备注')" />
								</view>
                            </view>
                            <view class="cangkuyuan_baoguoliebiao_item3_btns">
								<view class="cangkuyuan_baoguoliebiao_item3_btn1" @tap="doclaim" data-status="1" :data-id="item.id">{{ $t('同意认领') }}</view>
								<view class="cangkuyuan_baoguoliebiao_item3_btn1" style="background: crimson;" @tap="doclaim" data-status="2" :data-id="item.id">{{ $t('拒绝认领') }}</view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
const app = getApp();
// #ifdef APP-PLUS
const modal = uni.requireNativePlugin("modal");
import api from "../../../utils/lpapi-uniplugin";
// #endif
let request = require('../../../utils/require');

export default {
    data() {
        return {
            navH: 0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            keyword: '',
			setting:uni.getStorageSync('setting'),
            arrlist: [],
			remark:''
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
	onLoad() {
	},
    onShow() {
        var that = this;
		this.arrlist = [];
		that.rukubaoguolist();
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
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        huiche(e) {
			this.arrlist = []
			this.keyword = e.detail.value
            this.rukubaoguolist();
        },

        godetails(e) {
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_packagedetail/cangkuyuan_packagedetail?id=' + e.currentTarget.dataset.id
            });
        },
		doclaim(e){
			var that = this;
			var data = {
			    token: uni.getStorageSync('token'),
			    status: e.currentTarget.dataset.status,
				id:e.currentTarget.dataset.id,
				remark:that.remark
			};
			request.post(`index.php?s=/api/userOpration/doclaim&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
			    if (res.data.code == 1) {
			        uni.showToast({
			            title: res.data.data,
			            icon: 'none'
			        });
					setTimeout(function(){
						that.rukubaoguolist();
					},2000)
			    }
			});
		},
        jumpzuo() {
            uni.navigateBack()
        },
        //认领包裹列表
        rukubaoguolist() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                keyword: that.keyword
            };
            request.post(`index.php?s=/api/userOpration/packageclaimlist&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.arrlist = res.data.data
                }
            });
        }
    }
};
</script>
<style>
@import './packageclaimlist.css';
</style>
