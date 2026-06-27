<template>
    <view class="indexs">
        <view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
            <view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
                <view class="index_h_cont3">
                    <view class="index_wenben_img" @tap="jumpzuo">
                        <image :src="imgUrl+'/dzx_img33.png'" mode="widthFix"></image>
                    </view>
                    <view class="index_wenben">{{ $t('包裹清单') }}</view>
                </view>
            </view>
            <view class="coloe_title">s</view>
        </view>
        <view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
            <view class="cangkuyuan_baoguoliebiao_center">
                <view class="cangkuyuan_baoguoliebiao_item1">
                    <view class="cangkuyuan_baoguoliebiao_item1_dis">
                        <image :src="imgUrl+'/dzx_img38.png'"></image>
                        <input type="text" :placeholder="$t('请输入平台单号/会员ID')" @confirm="keywordFun" />
                    </view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item2">
                    <view class="cangkuyuan_baoguoliebiao_item2_t2" @tap="qiehuan" data-id="1">{{ $t('未入库数量') }}：{{ zongshu.no }}</view>
                    <view class="cangkuyuan_baoguoliebiao_item2_t1" @tap="qiehuan" data-id="2">{{ $t('已入库数量') }}：{{ zongshu.in }}</view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item2">
                    <view class="cangkuyuan_baoguoliebiao_item2_t2" @tap="qiehuan" data-id="2">{{ $t('未上架数量') }}：{{ zongshu.no }}</view>
                    <view class="cangkuyuan_baoguoliebiao_item2_t1" @tap="qiehuan" data-id="1">{{ $t('已上架数量') }}：{{ zongshu.in }}</view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item3">
                    <view class="cangkuyuan_baoguoliebiao_item3_list">
                        <view class="cangkuyuan_baoguoliebiao_item3_cont" v-for="(item, index) in arrlist" :key="index">
                            <view class="cangkuyuan_baoguoliebiao_item3_title">
                                <view class="cangkuyuan_baoguoliebiao_item3_l">
                                    <image :src="item.member.avatarUrl?item.member.avatarUrl:imgUrl+'/dzx_img94.png'" mode="aspectFill"></image>
                                    <text>{{ item.member.nickName }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_r" style="color: #f32544">共{{ item.num }}包裹</view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_wenben">
                                <view class="cangkuyuan_baoguoliebiao_item3_w1">
                                    {{ $t('用户ID') }}：
                                    <text>{{ item.member.user_id }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1">
                                    {{ $t('未入库包裹') }}：
                                    <text>{{ item.order_sn }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1">
                                    {{ $t('已入库包裹') }}：
                                    <text>{{ item.order_sn }}</text>
                                </view>

                                <view class="cangkuyuan_baoguoliebiao_item3_w1">
                                    {{ $t('申请打包时间') }}：
                                    <text>{{ item.updated_time }}</text>
                                </view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_btns">
                                <view class="cangkuyuan_baoguoliebiao_item3_btn1" @tap="godetails" :data-id="item.id">{{ $t('查看详情') }}</view>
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
        that.setData({
            navH: app.globalData.navHeight // 给刚刚声明的变量附上全局获取的nav高度
        });
        that.setData({
            liebiaos: options.id
        });
    },
    onShow() {
        var that = this;
        that.setData({
            page: 1,
            ispage: true,
            arrlist: []
        });

        if (that.liebiaos == 0) {
            that.setData({
                urlzongshu: 'index.php?s=/api/Useropration/loadingpackTotal',
                urllist: 'index.php?s=/api/userOpration/loadingpack',
                type: 1
            });
        } else {
            that.setData({
                urlzongshu: 'index.php?s=/api/userOpration/inpackTotal',
                urllist: 'index.php?s=/api/userOpration/inpack',
                type: 2
            });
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
            this.setData({
                page: this.page + 1
            });
            this.jianhuolist();
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        keywordFun(e) {
            this.setData({
                keyword: e.detail.value,
                page: 1,
                ispage: true,
                arrlist: []
            });
            this.jianhuolist();
        },

        qiehuan(e) {
            this.setData({
                page: 1,
                ispage: true,
                arrlist: [],
                type: e.currentTarget.dataset.id
            });
            this.jianhuolist();
        },

        godetails(e) {
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_jianlianqd/cangkuyuan_jianlianqd?id=' + e.currentTarget.dataset.id + '&type=' + this.liebiaos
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
                    that.setData({
                        zongshu: res.data.data
                    });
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
                        that.setData({
                            ispage: false
                        });
                    } else {
                        that.setData({
                            arrlist: that.arrlist.concat(res.data.data.data)
                        });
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
@import './cangkuyuan_jianhuolist.css';
</style>
