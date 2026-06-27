<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 130rpx;">
            <view class="cangkuyuan_baoguodetails_center">
                <view class="cangkuyuan_baoguodetails_item1">
                    <view class="cangkuyuan_baoguodetails_item1_dis">
                        <image :src="xinxi.member.avatarUrl" mode="aspectFill"></image>
                        <view class="cangkuyuan_baoguodetails_txt">
                            <view @tap="fuzhi(xinxi.member.nickName)"  class="cangkuyuan_baoguodetails_item1_t1">
								{{ xinxi.member.nickName }}<text class="cangkudizhi_item1_t3">{{ $t('复制')}}</text>
							</view>
                            <view @tap="fuzhi(xinxi.member.user_id)"  class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=1">
                                {{ $t('用户ID')}}：{{ xinxi.member.user_id }}<text class="cangkudizhi_item1_t3">{{ $t('复制')}}</text>
                            </view>
							<view @tap="fuzhi(xinxi.member.user_code)" class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=0">
							    {{ $t('用户Code')}}：{{ xinxi.member.user_code }}<text class="cangkudizhi_item1_t3">{{ $t('复制')}}</text>
							</view>
                        </view>
                    </view>
                </view>
                <view class="cangkuyuan_baoguodetails_item3">
                    <view class="cangkuyuan_baoguodetails_item3_list">
                        <view class="cangkuyuan_baoguodetails_item3_cont">
                            {{ $t('订单编号')}}
                            <text>{{ xinxi.order_sn }}</text>
                        </view>
                        <view class="cangkuyuan_baoguodetails_item3_cont">
                            {{ $t('发货专线')}}
                            <text>{{ xinxi.line.name }}</text>
                        </view>
                        <view class="cangkuyuan_baoguodetails_item3_cont">
                            {{ $t('买家备注')}}
                            <text>{{ xinxi.remark?xinxi.remark:'' }}</text>
                        </view>
                    </view>
                </view>
                <view class="cangkuyuan_baoguodetails_item4">
                    <view class="cangkuyuan_baoguodetails_item2_title">
                        <image :src="imgUrl+'/dzx_img27.png'"></image>
                        <text>{{ $t('收货信息')}}</text>
                    </view>
                    <view class="cangkuyuan_baoguodetails_item4_list">
                        <view class="cangkuyuan_baoguodetails_item4_cont">
                            <view class="cangkuyuan_baoguodetails_item4_cont_t1">{{ $t('收件人')}}</view>
                            <text>{{ xinxi.address.name }}</text>
                        </view>
                        <view class="cangkuyuan_baoguodetails_item4_cont">
                            <view class="cangkuyuan_baoguodetails_item4_cont_t1">{{ $t('国家')}}</view>
                            <text>{{ xinxi.address.country }}</text>
                        </view>
                        <view class="cangkuyuan_baoguodetails_item4_cont">
                            <view class="cangkuyuan_baoguodetails_item4_cont_t1">{{ $t('城市')}}</view>
                            <text>{{ xinxi.address.city }}</text>
                        </view>
                        <view class="cangkuyuan_baoguodetails_item4_cont" v-if="xinxi.address.detail">
                            <view class="cangkuyuan_baoguodetails_item4_cont_t1">{{ $t('地址')}}</view>
                            <text>{{ xinxi.address.detail }}</text>
                        </view>
                        <view class="cangkuyuan_baoguodetails_item4_cont">
                            <view class="cangkuyuan_baoguodetails_item4_cont_t1">{{ $t('电话')}}</view>
                            <text>{{ xinxi.address.phone }}</text>
                        </view>
                        <view class="cangkuyuan_baoguodetails_item4_cont">
                            <view class="cangkuyuan_baoguodetails_item4_cont_t1">{{ $t('邮编')}}</view>
                            <text>{{ xinxi.address.code }}</text>
                        </view>
                    </view>
                </view>
				<view class="cangkuyuan_baoguodetails_item4" >
				    <view class="cangkuyuan_baoguodetails_item2_title">
				        <image :src="imgUrl+'/dzx_img27.png'"></image>
				        <text>{{ $t('打包服务项目')}}</text>
				    </view>
				    <view class="cangkuyuan_baoguodetails_item4_list" v-for="(item, index) in xinxi.service" :key="index">
				        <view class="cangkuyuan_baoguodetails_item4_cont">    
							<view class="cangkuyuan_baoguodetails_item4_cont_t2">{{ $t('项目名称')}}：{{item.service.name}}</view>
							<text>{{ $t('数量')}}：{{item.service_sum}}</text>
				        </view>
				    </view>
				</view>
                <view class="cangkuyuan_baoguodetails_item2">
                    <view class="cangkuyuan_baoguodetails_item2_title">
                        <image :src="imgUrl+'/dzx_img30.png'"></image>
                        <text>{{ $t('快递信息')}}</text>
                        <view class="add_package_btn" @tap="goAddPackage" v-if="isfenlei == 0">
                            <text>+ {{ $t('新增包裹')}}</text>
                        </view>
                    </view>
                    <view class="cangkuyuan_baoguodetails_item2_list" v-if="isfenlei == 0 || isfenlei==3"  v-for="(itemp, index) in xinxi.packs" :key="index">
                        <view class="cangkuyuan_baoguodetails_item2_cont">
                            <view class="cangkuyuan_baoguodetails_item2_cont_title">
                                <view>
                                    <view class="cangkuyuan_baoguodetails_item2_cont_title_l">
                                        <view class="cangkuyuan_baoguodetails_item2_cont_t1">{{index+1}}</view>
                                        <view class="cangkuyuan_baoguodetails_item2_cont_t2">{{ $t('包裹单号')}}：{{ itemp.express_num }}</view>
                                    </view>
                                </view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_title_r">{{ itemp.shelf }}</view>
                            </view>
                            <view class="cangkuyuan_baoguodetails_item2_cont_wenben">
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1">
                                    {{ $t('扫描状态')}}：
                                    <text :style="itemp.is_scan == 1 ? 'color: #F32544;' : ''">{{ itemp.is_scan == 1 ? $t('未扫描') : $t('已扫描') }}</text>
                                </view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1" v-if="itemp.shelfunititem && itemp.shelfunititem.shelfunit">
                                    {{ $t('所在货位')}}：
                                    <text>{{ itemp.shelfunititem.shelfunit.shelf.shelf_name }} - {{ itemp.shelfunititem.shelfunit.shelf_unit_no }}</text>
                                </view>
								
								<view class="cangkuyuan_baoguoliebiao_item3_w1 pcicang">
									<view class="baoguopic">{{ $t('包裹图片')}}：</view>
									<view class="index_item5_cont_bottom_img" :data-url="itemp.packageimage"  v-if="itemp.packageimage != ''" @click="previewImage">
									    <view class="index_item5_cont_bottom_imgs"  v-for="(item, index1) in itemp.packageimage" :key="index1" :data-url="item" :data-index="index1" @click="getIndex(index1)">
									        <image :src="item.file_path" mode="aspectFill"></image>
									    </view>
									</view>
								</view>
								<view class="cangkuyuan_baoguodetails_item2_cont_w1" v-if="itemp.packitem">
								    {{ $t('物品信息')}}：
								    <text v-for="(item, index1) in itemp.packitem">{{ item.class_name }}</text>
								</view>
								<view class="cangkuyuan_baoguodetails_item2_cont_w1" v-if="itemp.remark">
								    {{ $t('备注信息')}}：
								    <text >{{ itemp.remark }}</text>
								</view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1">
                                    {{ $t('预报时间')}}：
                                    <text>{{ itemp.created_time }}</text>
                                </view>
                            </view>
                        </view>
                    </view>
                    <view class="cangkuyuan_baoguodetails_item2_list" v-if="isfenlei == 1 || isfenlei == 3">
                        <view class="cangkuyuan_baoguodetails_item2_cont" v-for="(item, index) in xinxi.packs.item" :key="index">
                            <view class="cangkuyuan_baoguodetails_item2_cont_title">
                                <view>
                                    <view class="cangkuyuan_baoguodetails_item2_cont_title_l">
                                        <view class="cangkuyuan_baoguodetails_item2_cont_t1">{{ index + 1 }}</view>
                                        <view class="cangkuyuan_baoguodetails_item2_cont_t2">{{ $t('包裹单号')}}：</view>
                                    </view>
                                    <view class="cangkuyuan_baoguodetails_item2_cont_t2" style="margin-left: 58rpx">{{ item.express_num }}</view>
                                </view>
                                <view class="cangkuyuan_baoguodetails_item2_cont_title_r"></view>
                            </view>

                            <view class="cangkuyuan_baoguodetails_item2_cont_wenben">
                                <view class="cangkuyuan_baoguodetails_item2_cont_w1">
                                    {{ $t('包裹状态')}}：
                                    <text :style="item.status == 6 ? 'color: #F32544;' : ''">{{ item.status == 6 ? $t('待拣货') : $t('已拣货') }}</text>
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
            <view class="cangkuyuan_item5" v-if="isfenlei == 0">
                <view class="cangkuyuan_item5_posi">
                    <view class="cangkuyuan_item5_btn" @tap="fanhuishouye">
                        <image :src="imgUrl+'/dzx_img197.png'"></image>
                        <text>{{ $t('扫码出库')}}</text>
                    </view>
                </view>
            </view>
            <view class="cangkuyuan_item5" v-if="isfenlei == 1">
                <view class="cangkuyuan_item5_posi">
                    <view class="cangkuyuan_item5_btn" @tap="saomafengx" :data-id="xinxi.id">
                        <text>{{ $t('打包封箱')}}</text>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>

const app = getApp();

let request = require('../../../utils/require');

export default {
    data() {
        return {
            navH: 0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            isfenlei: 0,
			setting:uni.getStorageSync('setting'),
            //0是拣货详情，1是打包详情
            urlxq: '',
			packs:'',
            xinxi: {
                member: {
                    avatarUrl: '',
                    nickName: '',
                    user_id: ''
                },

                order_sn: '',

                line: {
                    name: ''
                },

                remark: '',

                address: {
                    name: '',
                    country: '',
                    province: '',
                    city: '',
                    region: '',
                    detail: '',
                    phone: '',
                    code: ''
                },
				
                express_num: '',
                shelf: '',
                status: 0,

                country: {
                    title: ''
                },

                shop: '',
                created_time: '',
                item: [],
                id: ''
            },
			artimages:[],
			imgindex:0,
			index1:0,
            optionsid: '',
			rtype:1,
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.isfenlei = options.type
		that.optionsid = options.id
		that.rtype = options.rtype

        if (options.type != 1) {
            //拣货
            that.urlxq = 'index.php?s=/api/userOpration/loadingpackdetails'
        } else  {
            //打包
            that. urlxq = 'index.php?s=/api/Useropration/inpackDetails'
        }

        that.jianhuoxiangq();
    },
    onShow() {
        var that = this;
        // 页面显示时刷新数据（从新增包裹页面返回时会触发）
        if (that.optionsid) {
            that.jianhuoxiangq();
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
        jumpzuo() {
			if(this.rtype == 10){
				uni.navigateTo({
					url:'/pages/index/index'
				})
			}
            uni.navigateBack()
        },
		previewImage(e){
			console.log(e,6666)
			var len = e.currentTarget.dataset.url.length
			console.log(len,6666)
			var artimages = this.artimages;
				
			for(var i=0;i< len;i++){
				artimages[i] = e.currentTarget.dataset.url[i].file_path
			};
		
			uni.previewImage({
				current:this.imgindex,
				urls:this.artimages
			})
		},
		//复制
		fuzhi: function(e) {
			var that = this;
			console.log(e,3456);
			uni.setClipboardData({
				data: e+'',
				success: function(res) {
					uni.getClipboardData({
						success: function(res) {
							console.log(e,3334456)
							uni.showToast({
								title: that.$t("复制成功"),
							});
						}
					});
				},
			});
		},
		getIndex(e){
				this.imgindex = e
		},
        //详情
        jianhuoxiangq() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                id: that.optionsid
            };
            request.post(that.urlxq + `&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.xinxi = res.data.data
					that.packs = res.data.data.packs
                    console.log(that.xinxi, 're??');
                }
            });
        },

        fanhuishouye() {
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_chayansacn/cangkuyuan_qsbaoguo?jid='+this.xinxi.id
            });
        },
        
        // 跳转到新增包裹页面
        goAddPackage() {
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_addpackage/cangkuyuan_addpackage?order_id=' + this.optionsid + '&member_id=' + this.xinxi.member.user_id
            });
        }
    }
};
</script>
<style>
@import './cangkuyuan_jianlianqd.css';
</style>
