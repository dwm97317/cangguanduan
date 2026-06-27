<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_baoguoliebiao_center">
                <view class="cangkuyuan_baoguoliebiao_item1">
                    <view class="cangkuyuan_baoguoliebiao_item1_dis">
                        <image :src="imgUrl+'/dzx_img38.png'"></image>
                        <input type="text" :placeholder="$t('请输入会员昵称/手机号/会员ID')" @confirm="huiche" @input="huiche" v-model="keyword"/>
                        <view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancode" style="margin-left: 20rpx;">
                            <image :src="imgUrl+'/dzx_img196.png'"></image>
                            <text>{{ $t('扫码') }}</text>
                        </view>
                    </view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item3">
                    <view class="cangkuyuan_baoguoliebiao_item3_list">
                        <view class="cangkuyuan_baoguoliebiao_item3_cont" v-for="(item, index) in arrlist" :key="index">
                            <view class="cangkuyuan_baoguoliebiao_item3_title">
                                <view class="cangkuyuan_baoguoliebiao_item3_l">
                                    <image :src="item.member && item.member.avatarUrl ? item.member.avatarUrl : imgUrl+'/dzx_img19.png'" mode="aspectFill"></image>
                                    <text>{{item.member && item.member.nickName ? item.member.nickName :  $t('暂无用户') }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_r"></view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_wenben">
                                <view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=1">
                                    {{ $t('用户ID') }}：
                                    <text>{{ item.member && (item.member.user_id ? item.member.user_id :  $t('暂无ID')) }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="setting.usercode_mode && setting.usercode_mode.is_show !=0">
								    {{ $t('用户Code') }}：
								    <text>{{ item.member && item.member.user_code ? item.member.user_code :  $t('暂无用户Code') }}</text>
								</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_w1">
                                    {{ $t('包裹单号') }}：
                                    <text>{{ item.express_num }}</text>
                                </view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.shelfunititem && item.shelfunititem.shelf_unit_id">
								    {{ $t('所在货架') }}：
								    <text>{{ item.shelfunititem.shelfunit.shelf.shelf_name }}{{ item.shelfunititem.shelfunit.shelf_unit_no }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1">
								    {{ $t('报备时间') }}：
								    <text>{{ item.created_time }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.remark">
								    {{ $t('包裹备注') }}：
								    <text>{{ item.remark }}</text>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1 pcicang"  v-if="item.packageimage != ''">
									<view class="baoguopic">{{ $t('包裹图片') }}：</view>
									<view class="index_item5_cont_bottom_img" :data-url="item.packageimage"  @click="previewImage">
									    <view class="index_item5_cont_bottom_imgs"  v-for="(itemss,index1) in item.packageimage" :key="index1" :data-url="itemss" :data-index="index1" @click="getIndex">
									        <image :src="itemss.file_path" mode="aspectFill"></image>
									    </view>
									</view>
								</view>
								<view class="cangkuyuan_baoguoliebiao_item3_w1" v-if="item.is_verify==1">
								    {{ $t('是否核验') }}：
								    <text>{{ $t('已核验') }}</text>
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
        <!-- #ifdef APP-PLUS -->
        <qs-scanlistener @scan="scan"></qs-scanlistener>
        <!-- #endif -->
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
			printerList: [],
            status: 1,
			artimages:[],
			imgindex:0,
			index1:0,
            //分页
            page: 1,
			type:0,
			setting:uni.getStorageSync('setting'),
            ispage: true,
            arrlist: [],
			index: 0,
			printerName: "",
			gapList: [
				{ name: "随打印机设置", value: -1 },
				{ name: "连续纸", value: 0 },
				{ name: "定位孔", value: 1 },
				{ name: "间隙纸", value: 2 },
			],
			gapIndex: 0,
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    // onLoad() {
        
    // },
	async onLoad(option) {
		var that = this;
		that.type = option.type;
		console.log("onLoad",option.type);
		// #ifdef APP-PLUS
		this.printerList.splice(0);
		const list = await api.getPrinters();
		if (list.length > 0) {
			for (let item of list) {
				console.log(item);
				this.printerList.push(item.name);
			}
		} else {
			this.printerList.push("未检测到打印机");
		}
		// 自动连接打印机
		this.onPrinterChanged();
		// #endif
	},
    onShow() {
        var that = this;
		that.page = 1;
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
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        if (this.ispage) {
			console.log("5454545");
            this.spage = this.page + 1
            this.rukubaoguolist();
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {

		async printBarcode(e,a,b) {
			var that =this;
			if(that.setting.usercode_mode.is_show==1){
				var text = that.setting.name + '-' + a
			}else{
				var text = that.setting.name + '-' + b
			}
				
			if (await api.isPrinterOpened()) {
				await api.startJob({
					width: 45,
					height: 30,
				});
				// 绘制第一个字符串的显示区域
				await api.drawRectangle({
					x: 5,
					y: 2.5,
					width: 38,
					height: 10,
					lineWidth: 0.3,
				});
				await api.drawText({
					text: "小思集运" + a,
					x:5,
					y: 5,
					width: 35,
					height: 5,
					fontHeight: 5,
					fontStyle: 0,
					horizontalAlignment: 1, // 水平靠左对齐
					verticalAlignment: 1, // 垂直靠上对齐
				});
				await api.draw1DBarcode({
					text: e,
					x: 5,
					y: 15,
					width: 40,
					height: 15,
					textHeight: 5,
					type:28
				});
				// await api.commitJob();
				const printParam = this.getPrintParam();
				await api.commitJob(printParam);
			}else{
				uni.showToast({
					title:'打印机未连接成功',
					icon:'none'
				})
			}
		},
		getPrintParam() {
			const data = {};
			const gapValue = this.gapList[this.gapIndex];
			if (gapValue >= api.printParamValue.gapType.none) {
				// data[api.printParamName.gapType] = this.gapList[this.gapIndex].value;
				data["GAP_TYPE"] = this.gapList[this.gapIndex].value;
			}
			return data;
		},
		onPrinterChanged(e) {
			this.index = e ? e.target.value : 0;
			this.printerName = this.printerList[this.index];
		},
		async openPrinter() {
			console.log(this.printerName);
			if (this.printerName) {
				// 连接新的打印机
				api.openPrinter(this.printerName, (value) => {
					if (value) {
						console.log(888);
						modal.toast({
							message: "打印机连接成功",
							duration: 1.5,
						});
					}
				});
			}
		},
        huiche(e) {
            this.page = 1
			this.ispage =true
			this.arrlist = []
			this.keyword = e.detail.value
            this.rukubaoguolist();
        },

        // 扫码搜索单号（摄像头扫码）
        getScancode() {
            var that = this;
            uni.scanCode({
                // 扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
                success(res) {
                    // 扫描成功
                    that.keyword = res.result;
                    that.page = 1;
                    that.ispage = true;
                    that.arrlist = [];
                    that.rukubaoguolist();
                },
                fail(err) {
                    console.log('扫码失败：', err);
                    uni.showToast({
                        title: that.$t('扫码失败'),
                        icon: 'none'
                    });
                }
            });
        },

        // PDA扫码枪监听
        scan(code) {
            var that = this;
            if (code && code.trim() != '') {
                that.keyword = code.trim();
                that.page = 1;
                that.ispage = true;
                that.arrlist = [];
                that.rukubaoguolist();
            }
        },

        godetails(e) {
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_packagedetail/cangkuyuan_packagedetail?id=' + e.currentTarget.dataset.id
            });
        },

        jumpzuo() {
            uni.navigateBack()
        },
		previewImage(e){
			var len = e.currentTarget.dataset.url.length
			var artimages = this.artimages;
			for(var i=0;i< len;i++){
				artimages[i] = e.currentTarget.dataset.url[i].file_path
			};
			uni.previewImage({
				current:this.imgindex,
				urls:this.artimages
			})
		},
		getIndex(e){
			this.imgindex = e.currentTarget.dataset.index
		},
        dianji(e) {
            this.status = e.currentTarget.dataset.id
			this.page = 1
			this.ispage = true
			this.arrlist = []
            this.rukubaoguolist();
        },
        //入库包裹列表
        rukubaoguolist() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                keyword: that.keyword,
                status: that.status,
				type:that.type,
                page: that.page
            };
            request.post(`index.php?s=/api/userOpration/packagelist&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    const responseData = res.data.data || {};
                    const listData = responseData.data || [];
                    const lastPage = responseData.last_page || 1;
                    
                    if (that.page > lastPage) {
                        that.ispage = false;
                    } else {
                        if (listData && listData.length > 0) {
                            that.arrlist = that.arrlist.concat(listData);
                        }
                        that.page = that.page + 1;
                    }
                    console.log('搜索关键词:', that.keyword, '当前页:', that.page - 1, '数据量:', listData.length, '总数据:', that.arrlist.length);
                } else {
                    console.log('请求失败:', res.data.msg);
                    if (res.data.msg) {
                        uni.showToast({
                            title: res.data.msg,
                            icon: 'none'
                        });
                    }
                }
            }).catch((err) => {
                console.log('请求错误:', err);
                uni.showToast({
                    title: that.$t('网络请求失败'),
                    icon: 'none'
                });
            });
        }
    }
};
</script>
<style>
@import './packagelist.css';
</style>
