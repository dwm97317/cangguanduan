<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-top:' + 30 + 'px;padding-bottom:130rpx;'">
            <view class="dizhi_center">
				<view class="baoguoyg_guojia_inputs">
				    <view class="baoguoyg_guojia_input">
				        <image :src="imgUrl+'/dzx_img38.png'"></image>
				        <input type="text" :placeholder="$t('请输入用户ID,昵称或手机号')" @confirm="huiche"  @input="huiche"/>
				    </view>
				</view>
                <view class="dizhi_item1">
                    <view class="dizhi_item1_list" v-if="arrlist.length != 0">
                        <view class="dizhi_item1_cont" @tap="xuanze" :data-id="item.address_id" v-for="(item, index) in arrlist" :key="index">
                            <view class="dizhi_item1_cont_t">
                                <view class="dizhi_item1_cont_l">
                                    <view class="dizhi_item1_cont_t1">{{ $t('姓名')}}：{{ item.name }}  ID: {{ item.user_id }} {{ item.phone }}</view>
                                    <view class="dizhi_item1_cont_t2">
                                        {{ item.country }}{{ item.province }}{{ item.city }}{{ item.district }}{{ item.detail }} {{ item.door }}
                                    </view>
                                </view>
                                <view class="dizhi_item1_cont_r">
                                    <view class="dizhi_item1_cont_r_btns" @tap.stop.prevent="xuanze" :data-id="item.address_id">
                                       <text>选择</text>
                                    </view>
                                </view>
                            </view>
                        </view>
                    </view>
                    <view class="dizhi_item1_kong" v-else>
                        <image :src="imgUrl+'/dzx_img80.png'"></image>
                        <text>{{$t('暂无自提点地址')}}</text>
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
            type: '',
            address_id: '',
			ischoose:1,
			page: 1,
			ispage: true,
			keyWord:''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
		that.type = options.type
		that.page = 1
		that.ispage = true
    },
    onShow() {
        var that = this;
		// 重置选择状态
		that.ischoose = 1;
        that.dizhilist();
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
		    this.dizhilist();
		}
	},
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
		huiche(e) {
			this.arrlist = []
			this.page =1
			this.ispage = true
			this.keyWord = e.detail.value
		    this.dizhilist();
		},

        dizhilist() {
            var that = this;
            var data = {
				keyword: that.keyWord,
                token: uni.getStorageSync('token'),
				page: that.page
            };
            request.post(`index.php?s=/api/address/getAlllists&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				console.log(res.data.data.list,8867)
                if (res.data.code == 1) {
					if (that.page > res.data.data.list.last_page) {
					    that.ispage =false
					}else {
					    that.arrlist= that.arrlist.concat(res.data.data.list.data)
					}
                    // that.setData({
                    //     arrlist: res.data.data.list.data
                    // });
                }
            });
        },

        jumpzuo() {
            uni.navigateBack()
        },

        xuanze(e) {
			if (this.type == 'xuanze') {
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				prevPage.address_id = e.currentTarget.dataset.id;
				prevPage.ischoose = 2;
				uni.navigateBack({
					delta: 1
				});
			}
        }
    }
};
</script>
<style>
@import './dizhi.css';
</style>
