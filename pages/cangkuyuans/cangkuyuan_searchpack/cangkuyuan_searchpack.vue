<template>
    <view class="indexs">
        <view class="index_center" :style="'padding-top:' + 30 + 'px;'">
            <view class="cangkuyuan_qsbaoguo_center">
                <view class="cangkuyuan_qsbaoguo_item2">
                    <input type="text" :placeholder="$t('请输入用户编号|手机尾号|取货码|包裹单号')" :value="search" @blur="wenben" />
                </view>
                <view class="cangkuyuan_qsbaoguo_item3">
                    <view class="cangkuyuan_qsbaoguo_item3_btn" data-type="1" @tap="querensearch">{{ $t('确认查找') }}</view>
                </view>
                <view class="cangkuyuan_qsbaoguo_item4">
                    <view class="cangkuyuan_qsbaoguo_item4_btn" data-type="2" @tap="getScancode">
                        <image :src="imgUrl+'/dzx_img183.png'"></image>
                        <text>{{ $t('扫码签收') }}</text>
                    </view>
                </view>
            </view>
        </view>
		
		<view class="index_center" :style="'padding-top:' + (navH) + 'px;'">
		    <view class="cangkuyuan_baoguoliebiao_center">
		        <view class="cangkuyuan_baoguoliebiao_item3">
		            <view class="cangkuyuan_baoguoliebiao_item3_list" v-for="(items, index) in arrlist" :key="index">
		                <view class="cangkuyuan_baoguoliebiao_item3_cont" v-for="(item, index) in items" :key="index">
		                    <view class="cangkuyuan_baoguoliebiao_item3_title">
		                        <view class="cangkuyuan_baoguoliebiao_item3_l">
		                            <image :src="item.member.avatarUrl?item.member.avatarUrl:imgUrl+'/dzx_img94.png'" mode="aspectFill"></image>
		                            <text>{{ item.member.nickName }}</text>
		                        </view>
								<view class="cangkuyuan_baoguoliebiao_item3_r" v-if="item.status.value==8"  style="color: #f32544">{{ $t('已签收') }}</view>
								<view class="cangkuyuan_baoguoliebiao_item3_r" v-if="item.status.value==7"  style="color: #f32544">{{ $t('待签收') }}</view>
								<view class="cangkuyuan_baoguoliebiao_item3_r" v-if="item.status.value==6"  style="color: #f32544">{{ $t('未到货') }}</view>
								<view class="cangkuyuan_baoguoliebiao_item3_r" v-if="item.status.value<6"  style="color: #f32544">{{ $t('未发货') }}</view>
		                    </view>
		
		                    <view class="cangkuyuan_baoguoliebiao_item3_wenben">
		                        <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=1">
		                            {{ $t('用户ID') }}：
		                            <text>{{ item.member.user_id }}</text>
		                        </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=0">
								    {{ $t('用户Code') }}：
								    <text>{{ item.member.user_code }}</text>
								</view>
		                        <view class="cangkuyuan_baoguoliebiao_item3_w1">
		                            {{ $t('国际单号') }}：
		                            <text>{{ item.t_order_sn }}</text>
		                        </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('取件地址') }}：
								    <text>{{ item.address.country }},{{ item.address.province }},{{ item.address.city }},{{ item.address.detail }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('预约电话') }}：
								    <text>{{ item.address.phone }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.shelfunititem && item.shelfunititem.shelf_unit_id">
								    {{ $t('所在货架') }}：
								    <text>{{ item.shelfunititem.shelfunit.shelf.shelf_name }}{{ item.shelfunititem.shelfunit.shelf_unit_no }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('备注信息') }}：
								    <text>{{ item.remark }}</text>
								</view>
		                        <view class="cangkuyuan_baoguoliebiao_item3_w1">
		                            {{ $t('入库时间') }}：
		                            <text>{{ item.created_time }}</text>
		                        </view>
		                    </view>
		
		                    <view class="cangkuyuan_baoguoliebiao_item3_btns">
								<view class="dairuku_bottom_btn1" @click="getItOrder" :data-id="item.id" >{{ $t('确认签收') }}</view>
								<view class="dairuku_bottom_btn1" v-if="item.is_focus_image==0" @tap="editorder" :data-id="item.id">{{ $t('拍照记录') }}</view>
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
			setting:uni.getStorageSync('setting'),
            //0是签收包裹，1是包裹转移，2是打包封箱
            scanCodeMsg: '',

            saomazhuanyilist: {
                id: false
            },

            huojialist: {
                shelf_unit_no: ''
            },

            //扫码封箱
            saomafengxiangwenben: '',
			liebiaos:3,
            saomafengxianglist: '',
            fengxiangs: '',
            saomazhuanyiwenben: '',
            saomazhuanyi: '',
			search:'',
			arrlist:'',
			type:1,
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
		editorder(e){
			uni.navigateTo({
			    url: '/pages/cangkuyuans/orderdetail/orderdetail?id='+ e.currentTarget.dataset.id
			});
		},
		//确认签收
		getItOrder(e){
			console.log(e,76543)
			var that =this;
			var data = {
			    token: uni.getStorageSync('token'),
				id:e.currentTarget.dataset.id
			};
			uni.showModal({
				title: this.$t('温馨提示'),
				content: this.$t('确认用户本人现成签收?'),
				success(res) {
					if (res.confirm) {
					request.post(`index.php?s=/api/userOpration/changeStatusByAdmin&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
						if (res.data.code == 1) {
							uni.showToast({
								title: res.data.msg,
								icon: 'none'
							});
							that.querensearch();
						} else {
							uni.showToast({
								title: res.data.msg,
								icon: 'none'
							});
						}
					})
				  }
				},
				fail(){
					
				}
			})
		},
        //确认查询
        querensearch: function () {
            var that = this;
			console.log(45)
            var data = {
                search: that.search,
                token: uni.getStorageSync('token'),
				type: that.type
            };

            if (that.search == '') {
                uni.showToast({
                    title: this.$t('请先输入查找内容'),
                    icon: 'none'
                });
            } else {
                request.post(`index.php?s=/api/userOpration/searchPack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					
                    if (res.data.code == 1) {
                        that.arrlist = res.data.data
                    } else {
                        uni.showToast({
                            title: res.data.msg,
                            icon: 'none'
                        });
                    }
                });
            }
        },
		godetails(e) {
		    uni.navigateTo({
		        url: '/pages/cangkuyuans/cangkuyuan_jianlianqd/cangkuyuan_jianlianqd?id=' + e.currentTarget.dataset.id + '&type=' + this.liebiaos
		    });
		},
        //扫码
        getScancode: function () {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
                success(res) {
                    //扫描成功
                    that.search = res.result
					that.type = 2
					//扫码签收
					that.querensearch();
                }
            });
        },
        wenben(e) {
            this.search = e.detail.value
			this.type =1
        },
        jumpzuo() {
            uni.navigateBack()
        }
    }
};
</script>
<style>
@import './cangkuyuan_searchpack.css';
</style>
