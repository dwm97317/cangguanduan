<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-top:' + 10 + 'px;padding-bottom:130rpx;'">
            <view class="dizhi_center">
				<view class="baoguoyg_guojia_inputs">
				    <view class="baoguoyg_guojia_input">
				        <image :src="imgUrl+'/dzx_img38.png'"></image>
				        <input type="text" :placeholder="$t('请输入用户唛头或编号')" @confirm="huiche"  @input="huiche"/>
				    </view>
				</view>
                <view class="dizhi_item1">
                    <view class="dizhi_item1_list" v-if="arrlist.length != 0">
                        <view class="dizhi_item1_cont" @tap="xuanze" :data-mark="item.mark" v-for="(item, index) in arrlist" :key="index">
                            <view class="dizhi_item1_cont_t">
                                <view class="dizhi_item1_cont_l">
                                    <view class="dizhi_item1_cont_t1">
										<text style="color: crimson;">{{ item.mark }}</text>
										<text v-if="setting.usercode_mode.is_show==0">{{ item.nickName }}({{ item.user_id }})</text>
										<text v-if="setting.usercode_mode.is_show==1">{{ item.nickName }}({{ item.user_code }})</text>
									</view>
                                </view>
                                <view class="dizhi_item1_cont_r">
                                    <view class="dizhi_item1_cont_r_btns" @tap.stop.prevent="bianji" :data-id="item.id">
                                       <text>{{ $t('选择')}}</text>
                                    </view>
                                </view>
                            </view>
                        </view>
                    </view>
                    <view class="dizhi_item1_kong" v-else>
                        <image :src="imgUrl+'/dzx_img80.png'"></image>
                        <text>{{$t('暂无唛头')}}</text>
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
            arrlist: [],
			page: 1,
			ispage: true,
			keyWord:'',
			setting:[]
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
		that.page = 1
		that.ispage = true
		that.serviceFun();
    },
    onShow() {
        var that = this;
        that.usermarklist();
		that.page = 1
		that.ispage = true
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
		    this.usermarklist();
		}
	},
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
		serviceFun() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            that.setting = res.data.data.values;
		        } else {
		            uni.showToast({
		                title: res.data.msg,
		                icon: 'none'
		            });
		        }
		    });
		},
		huiche(e) {
			this.arrlist = []
			this.page =1
			this.ispage = true
			this.keyWord = e.detail.value
		    this.usermarklist();
		},

        usermarklist() {
            var that = this;
            var data = {
				keyword: that.keyWord,
                token: uni.getStorageSync('token'),
				page: that.page
            };
            request.post(`index.php?s=/api/user/getusermarkList&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
					if (that.page > res.data.data.last_page) {
					    that.ispage =false
					}else {
					    that.arrlist= that.arrlist.concat(res.data.data.data)
					}
                }
            });
        },

        jumpzuo() {
            uni.navigateBack()
        },

        xuanze(e) {
			var pages = getCurrentPages();
			var prevPage = pages[pages.length - 2];
			// #ifdef MP-WEIXIN
			prevPage.data.mark = e.currentTarget.dataset.mark;
			// #endif
			// #ifdef H5
			prevPage.usermark = e.currentTarget.dataset.mark;
			// #endif
			uni.navigateBack({
				delta: 1
			});
        }
    }
};
</script>
<style>
@import './usermark.css';
</style>
