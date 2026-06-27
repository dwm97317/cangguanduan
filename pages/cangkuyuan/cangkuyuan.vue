<template>
    <view class="indexs"  style="padding-bottom: 50px;">
        <view class="index_center">
            <view class="cangkuyuan_center">
                <view class="cangkuyuan_item1">
                    <view class="cangkuyuan_item1_top">
                        <image :src="yuangong.user && yuangong.user.avatarUrl" mode="aspectFill"></image>
                        <text>{{ yuangong.real_name }}</text>
						<text>({{ yuangong.storage && yuangong.storage.shop_name }})</text>
						<view class="cangkuyuan_item5_btn" @tap="fanhuishouye">
						    <image :src="imgUrl+'/dzx_img194.png'"></image>
						    <text>{{ $t('退出') }}</text>
						</view>
                    </view>
                </view>
				<!-- 发货仓入库员 -->
                <view v-if="yuangong.clerk_authority && (yuangong.clerk_authority.is_fahuoin==1 
						|| yuangong.clerk_authority.is_fahuolist==1
						|| yuangong.clerk_authority.is_datatop==1
						|| yuangong.clerk_authority.is_zhiyoufahuoin==1
						|| yuangong.clerk_authority.is_userpacklist==1)" class="cangkuyuan_item2">
                   <view v-if="yuangong.clerk_authority.is_fahuoin==1 
						|| yuangong.clerk_authority.is_fahuolist==1
						|| yuangong.clerk_authority.is_datatop==1
						|| yuangong.clerk_authority.is_zhiyoufahuoin==1
						|| yuangong.clerk_authority.is_userpacklist==1" 
				   class="cangkuyuan_item2_title" >
                        <image :src="imgUrl+'/dzx_img47.png'"></image>
                        <text>{{ $t('发货仓入库员') }}</text>
                    </view>
                    <view class="cangkuyuan_item2_list" >
                        <view v-if="yuangong.clerk_authority.is_fahuoin==1"
                            class="cangkuyuan_item2_cont"
                            @tap="goyemian"
                            :data-url="'/pages/cangkuyuans/cangkuyuan_saomaruku/cangkuyuan_saomaruku?leixing=0'"
                        >
                            <view class="cangkuyuan_item2_txt">
                                <view class="cangkuyuan_item2_t1">{{$t('扫码入库')}}</view>
                                <view class="cangkuyuan_item2_t2">{{$t('扫码入库包裹')}}</view>
                            </view>
                            <image :src="imgUrl+'/dzx_img176.png'"></image>
                        </view>
						<view  v-if="yuangong.clerk_authority.is_datatop==1"
						class="cangkuyuan_item2_cont" 
						@tap="goyemian" 
						data-url="/pages/cangkuyuans/cangkuyuan_quicklyenter/cangkuyuan_quicklyenter">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('快速入库') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('PDA扫码入库') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img180.png'"></image>
						</view>
                        <view v-if="yuangong.clerk_authority.is_fahuolist==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/shoppackage/center">
                            <view class="cangkuyuan_item2_txt">
                                <view class="cangkuyuan_item2_t1">{{$t('包裹列表')}}</view>
                                <view class="cangkuyuan_item2_t2">{{$t('查看包裹列表')}}</view>
                            </view>
                            <image :src="imgUrl+'/dzx_img177.png'"></image>
                        </view>
						<view v-if="yuangong.clerk_authority.is_zhiyoufahuoin==1"
						    class="cangkuyuan_item2_cont"
						    @tap="goyemian"
						    :data-url="'/pages/cangkuyuans/cangkuyuan_directsaomaruku/cangkuyuan_directsaomaruku'"
						>
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{$t('直邮入库')}}</view>
						        <view class="cangkuyuan_item2_t2">{{$t('直邮包裹入库')}}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img176.png'"></image>
						</view>
						<view v-if="yuangong.clerk_authority.is_userpacklist==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/userpackagelist/userpackagelist">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('用户入库包裹') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('用户待打包包裹') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img177.png'"></image>
						</view>
						<view v-if="yuangong.clerk_authority.is_calimpackage==1"  class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/packageclaimlist/packageclaimlist">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('客户认领') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('用户认领确认') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img177.png'"></image>
						</view>
                    </view>
                </view>
				<!-- 到达仓入库员 -->
				<view v-if="yuangong.clerk_authority && (yuangong.clerk_authority.is_daodain==1 
				|| yuangong.clerk_authority.is_daodalist==1)" class="cangkuyuan_item2">
				   <view v-if="yuangong.clerk_authority.is_daodain==1 || yuangong.clerk_authority.is_daodalist==1" class="cangkuyuan_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>{{ $t('到达仓入库员') }}</text>
				    </view>
				    <view class="cangkuyuan_item2_list">
				        <view v-if="yuangong.clerk_authority.is_daodain==1"
				            class="cangkuyuan_item2_cont"
				            @tap="goyemian"
				            :data-url="'/pages/cangkuyuans/cangkuyuan_haiwaisaomaruku/cangkuyuan_saomaruku?leixing=0'"
				        >
				            <view class="cangkuyuan_item2_txt">
				                <view class="cangkuyuan_item2_t1">{{ $t('扫码入库') }}</view>
				                <view class="cangkuyuan_item2_t2">{{ $t('扫码入库包裹') }}</view>
				            </view>
				            <image :src="imgUrl+'/dzx_img176.png'"></image>
				        </view>
				        <view v-if="yuangong.clerk_authority.is_daodalist==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_baoguoliebiao/cangkuyuan_baoguoliebiao">
				            <view class="cangkuyuan_item2_txt">
				                <view class="cangkuyuan_item2_t1">{{ $t('包裹列表') }}</view>
				                <view class="cangkuyuan_item2_t2">{{ $t('查看包裹列表') }}</view>
				            </view>
				            <image :src="imgUrl+'/dzx_img177.png'"></image>
				        </view>
				    </view>
				</view>
				
                <view v-if="yuangong.clerk_authority && (yuangong.clerk_authority.is_saomashangjia==1 
						|| yuangong.clerk_authority.is_saomaxiajia==1
						|| yuangong.clerk_authority.is_packageture==1
						|| yuangong.clerk_authority.is_problem==1)" class="cangkuyuan_item2">
                    <view v-if="yuangong.clerk_authority.is_saomashangjia==1 
						|| yuangong.clerk_authority.is_saomaxiajia==1
						|| yuangong.clerk_authority.is_packageture==1
						|| yuangong.clerk_authority.is_problem==1" 
						class="cangkuyuan_item2_title">
                        <image :src="imgUrl+'/dzx_img47.png'"></image>
                        <text>{{ $t('分拣员') }}</text>
                    </view>
                    <view class="cangkuyuan_item2_list">
                        <view v-if="yuangong.clerk_authority.is_saomashangjia==1"
                            class="cangkuyuan_item2_cont"
                            @tap="goyemian"
                            :data-url="'/pages/cangkuyuans/cangkuyuan_piliangxiajia/cangkuyuan_piliangxiajia?leixing=1'"
                        >
                            <view class="cangkuyuan_item2_txt">
                                <view class="cangkuyuan_item2_t1">{{ $t('扫码上架') }}</view>
                                <view class="cangkuyuan_item2_t2">{{ $t('拣货上架') }}</view>
                            </view>
                            <image :src="imgUrl+'/dzx_img178.png'"></image>
                        </view>
                        <view  v-if="yuangong.clerk_authority.is_saomaxiajia==1"
						class="cangkuyuan_item2_cont" 
						@tap="goyemian" 
						data-url="/pages/cangkuyuans/cangkuyuan_qsbaoguo/cangkuyuan_qsbaoguo?type=0">
                            <view class="cangkuyuan_item2_txt">
                                <view class="cangkuyuan_item2_t1">{{ $t('扫码下架') }}</view>
                                <view class="cangkuyuan_item2_t2">{{ $t('拣货下架') }}</view>
                            </view>
                            <image :src="imgUrl+'/dzx_img180.png'"></image>
                        </view>

                        <view v-if="yuangong.clerk_authority.is_packageture==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_qsbaoguo/cangkuyuan_qsbaoguo?type=1">
                            <view class="cangkuyuan_item2_txt">
                                <view class="cangkuyuan_item2_t1">{{ $t('包裹转移') }}</view>
                                <view class="cangkuyuan_item2_t2">{{ $t('包裹转移') }}</view>
                            </view>
                            <image :src="imgUrl+'/dzx_img176.png'"></image>
                        </view>
						<view v-if="yuangong.clerk_authority.is_problem==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_jianhuolist/cangkuyuan_jianhuolist?id=0">
                            <view class="cangkuyuan_item2_txt">
                                <view class="cangkuyuan_item2_t1">{{ $t('问题件') }}</view>
                                <view class="cangkuyuan_item2_t2">{{ $t('处理问题件') }}</view>
                            </view>
                            <image :src="imgUrl+'/dzx_img179.png'"></image>
                        </view>
						<view v-if="yuangong.clerk_authority.is_scanquery==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_scanquery/cangkuyuan_scanquery">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('扫码查货') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('查询包裹所在货位') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img180.png'"></image>
						</view>
						<view v-if="yuangong.clerk_authority.is_shelfmanagement==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_shelfmanagement/cangkuyuan_shelfmanagement">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('货位管理') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('货位和绑定用户') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img2.png'"></image>
						</view>
                    </view>
                </view>
                <view v-if="yuangong.clerk_authority && (yuangong.clerk_authority.is_fengxiang==1 
						|| yuangong.clerk_authority.is_dabaolist==1
						|| yuangong.clerk_authority.is_saomadabao==1
						|| yuangong.clerk_authority.is_saomachuku==1)" class="cangkuyuan_item2">
                  <view v-if="yuangong.clerk_authority.is_fengxiang==1 
						|| yuangong.clerk_authority.is_dabaolist==1
						|| yuangong.clerk_authority.is_saomadabao==1
						|| yuangong.clerk_authority.is_saomachuku==1" class="cangkuyuan_item2_title">
                        <image :src="imgUrl+'/dzx_img47.png'"></image>
                        <text>{{ $t('打包员') }}</text>
                    </view>
                   <view class="cangkuyuan_item2_list" >
						<view v-if="yuangong.clerk_authority.is_fengxiang==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_fengxiang/cangkuyuan_fengxiang?id=0">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('订单封箱') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('打包完成封箱') }}</view>
						    </view>
						    <image :src="imgUrl+'/jiameng_03.png'"></image>
						</view>
                        <view v-if="yuangong.clerk_authority.is_dabaolist==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_jianhuolist/cangkuyuan_jianhuolist?id=0">
                            <view class="cangkuyuan_item2_txt">
                                <view class="cangkuyuan_item2_t1">{{ $t('打包列表') }}</view>
                                <view class="cangkuyuan_item2_t2">{{ $t('查看打包列表') }}</view>
                            </view>
                            <image :src="imgUrl+'/dzx_img2.png'"></image>
                        </view>
						<view v-if="yuangong.clerk_authority.is_saomadabao==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_piliangchoose/cangkuyuan_piliangchoose">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('扫码打包') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('扫码单号直接打包') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img180.png'"></image>
						</view>
						<view v-if="yuangong.clerk_authority.is_saomachuku==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_piliangchuku/cangkuyuan_piliangchuku">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('扫码出库') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('扫码单号直接出库') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img178.png'"></image>
						</view>
						<view v-if="yuangong.clerk_authority.is_fahuoin==1"
						    class="cangkuyuan_item2_cont"
						    @tap="goyemian"
						    data-url="/pages/cangkuyuans/cangkuyuan_fenjiandan/cangkuyuan_fenjiandan"
						>
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{$t('扫分拣单')}}</view>
						        <view class="cangkuyuan_item2_t2">{{$t('扫分拣单后打包')}}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img176.png'"></image>
						</view>
                    </view>
                </view>
				<view v-if="yuangong.clerk_authority && (yuangong.clerk_authority.is_chajianqianshou==1 
						|| yuangong.clerk_authority.is_daipaijian==1
						|| yuangong.clerk_authority.is_shangmenqujian==1
						|| yuangong.clerk_authority.is_kuaisuludan==1)" class="cangkuyuan_item2">
				   <view v-if="yuangong.clerk_authority.is_chajianqianshou==1 
						|| yuangong.clerk_authority.is_daipaijian==1
						|| yuangong.clerk_authority.is_shangmenqujian==1
						|| yuangong.clerk_authority.is_kuaisuludan==1" class="cangkuyuan_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>{{ $t('签收员') }}</text>
				    </view>
				   <view class="cangkuyuan_item2_list">
				        <view v-if="yuangong.clerk_authority.is_chajianqianshou==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_searchpack/cangkuyuan_searchpack">
				            <view class="cangkuyuan_item2_txt">
				                <view class="cangkuyuan_item2_t1">{{ $t('拼邮签收') }}</view>
				                <view class="cangkuyuan_item2_t2">{{ $t('快速查件签收') }}</view>
				            </view>
				            <image :src="imgUrl+'/dzx_img180.png'"></image>
				        </view>
						<view v-if="yuangong.clerk_authority.is_directqianshou==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_directsearchpack/cangkuyuan_directsearchpack">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('直邮签收') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('快速查件签收') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img180.png'"></image>
						</view>
						<view v-if="yuangong.clerk_authority.is_daipaijian==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_waitpicklist/cangkuyuan_waitpicklist">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('待派件') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('等待派件的列表') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img7.png'"></image>
						</view>
				       <view v-if="yuangong.clerk_authority.is_shangmenqujian==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_yuyuelist/cangkuyuan_yuyuelist">
				            <view class="cangkuyuan_item2_txt">
				                <view class="cangkuyuan_item2_t1">{{ $t('上门取件') }}</view>
				                <view class="cangkuyuan_item2_t2">{{ $t('待取件包裹') }}</view>
				            </view>
				            <image :src="imgUrl+'/dzx_img6.png'"></image>
				        </view>
						<view v-if="yuangong.clerk_authority.is_kuaisuludan==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/enterrder/enterrder">
						    <view class="cangkuyuan_item2_txt">
						        <view class="cangkuyuan_item2_t1">{{ $t('快速录单') }}</view>
						        <view class="cangkuyuan_item2_t2">{{ $t('录入待发货集运单') }}</view>
						    </view>
						    <image :src="imgUrl+'/dzx_img181.png'"></image>
						</view>
				    </view>
				</view>
				<view v-if="yuangong.clerk_authority && (yuangong.clerk_authority.is_datacenter==1 
						|| yuangong.clerk_authority.is_shopadmin==1)"  class="cangkuyuan_item2">
				  <view v-if="yuangong.clerk_authority.is_datacenter==1 
						|| yuangong.clerk_authority.is_shopadmin==1"  class="cangkuyuan_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>{{ $t('仓管员') }}</text>
				    </view> 
				   <view class="cangkuyuan_item2_list">
				       <view v-if="yuangong.clerk_authority.is_datacenter==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/cangkuyuans/cangkuyuan_dataScreen/cangkuyuan_dataScreen">
				            <view class="cangkuyuan_item2_txt">
				                <view class="cangkuyuan_item2_t1">{{ $t('数据中心') }}</view>
				                <view class="cangkuyuan_item2_t2">{{ $t('统计运营数据') }}</view>
				            </view>
				            <image :src="imgUrl+'/jiameng_02.png'"></image>
				        </view>
				        <view v-if="yuangong.clerk_authority.is_shopadmin==1" class="cangkuyuan_item2_cont" @tap="goyemian" data-url="/pages/shopadmin/center">
				            <view class="cangkuyuan_item2_txt">
				                <view class="cangkuyuan_item2_t1">{{ $t('仓管中心') }}</view>
				                <view class="cangkuyuan_item2_t2">{{ $t('管理运营数据') }}</view>
				            </view>
				            <image :src="imgUrl+'/jiameng_04.png'"></image>
				        </view>
				    </view>
				</view>
			<!-- 	<view class="cangkuyuan_item2">
				  <view class="cangkuyuan_item2_title">
				        <image :src="imgUrl+'/dzx_img47.png'"></image>
				        <text>监管仓</text>
				    </view>
				   <view class="cangkuyuan_item2_list">
				       <view v-if="yuangong.clerk_authority.is_rfidjianguanshoujian==1" class="cangkuyuan_item2_cont" @tap="goyemian" 
					   data-url="/pages/inventory/inventory-barcode">
				            <view class="cangkuyuan_item2_txt">
				                <view class="cangkuyuan_item2_t1">盘库存</view>
				                <view class="cangkuyuan_item2_t2">统计库存包裹</view>
				            </view>
				            <image :src="imgUrl+'/jiameng_02.png'"></image>
				        </view>
						<view v-if="yuangong.clerk_authority.is_rfidjianguanchuku==1" class="cangkuyuan_item2_cont" @tap="goyemian"
						data-url="/pages/cangkuyuans/cangkuyuan_rfidscan/cangkuyuan_rfidscan">
						     <view class="cangkuyuan_item2_txt">
						         <view class="cangkuyuan_item2_t1">批次RFID盘库</view>
						         <view class="cangkuyuan_item2_t2">统计库存包裹</view>
						     </view>
						     <image :src="imgUrl+'/dzx_img180'"></image>
						 </view>
				    </view>
				</view> -->
				
            </view>
        </view>
		<shinn-xSlideButton right="20rpx" top="50%" margin="20rpx" >
		    <view @click="toSettinge()" style="color:#fff;background-color: #007aff;font-size: 14px;">{{ $t('设置') }}</view>
		</shinn-xSlideButton>
    </view>
</template>

<script>
const app = getApp();
let request = require('../../utils/require');
export default {
    data() {
        return {
            navH: 0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
			appname:uni.getStorageSync('appname'),
            yuangong: {
                real_name: ''
            },
            userimg: {
                avatarUrl: ''
            },
			kefulist:'',
			menu_type:'',
			zongshu: {
			    today: '',
			    all: '',
				pack:','
			}
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
		that.yuangongxinxi();
		that.rukubaoguozongshu();
    },
    onShow() {
        var that = this;
        that.kefulistFun();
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
		kefulistFun() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            that.kefulist = res.data.data.values,
					that.menu_type = res.data.data.values.menu_type
					uni.setStorageSync('setting',res.data.data.values)
					uni.setStorageSync('paytype',res.data.data.paytype)
					uni.setStorageSync('copyright',res.data.data.copyright)
					uni.setStorageSync('weight_mode',res.data.data.values.weight_mode)
					uni.setStorageSync('price_mode',res.data.data.values.price_mode)
					uni.setStorageSync('appname',res.data.data.values.name)
					uni.setStorageSync('is_packagestation',res.data.data.values.is_packagestation)
					uni.setStorageSync('is_categorysearch',res.data.data.values.is_categorysearch)
					uni.setStorageSync('address_setting',res.data.data.values.address_setting)
					uni.setStorageSync('menu_type',res.data.data.values.menu_type)
		        } else {
		            uni.showToast({
		                title: res.data.msg,
		                icon: 'none'
		            });
		        }
		    });
		},
        yuangongxinxi() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token')
            };
            request.post(`index.php?s=/api/user/clerk&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
					that.yuangong = res.data.data.info
					that.userimg = uni.getStorageSync('userInfo')
                    console.log(res, 're??');
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },
		
		//入库包裹总数
		rukubaoguozongshu() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/Useropration/packTotaldata&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            that.zongshu = res.data.data
		            console.log(res, 're??');
		        }
		    });
		},

        goyemian(e) {
            uni.navigateTo({
                url: e.currentTarget.dataset.url
            });
        },

        fanhuishouye() {
			uni.setStorageSync('token','')
            uni.navigateTo({
                url: '/pages/login/login'
            });
        },
		toSettinge() {
            uni.navigateTo({
                url: '/pages/shopsetting/shopsetting'
            });
        },
    }
};
</script>
<style>
@import './cangkuyuan.css';
</style>
