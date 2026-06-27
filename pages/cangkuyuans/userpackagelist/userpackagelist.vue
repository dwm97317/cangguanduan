<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_baoguoliebiao_center">
                <view class="cangkuyuan_baoguoliebiao_item1">
                    <view class="cangkuyuan_baoguoliebiao_item1_dis">
                        <image :src="imgUrl+'/dzx_img38.png'"></image>
                        <input type="text" :placeholder="$t('请输入会员ID/唛头/手机号/昵称')" @confirm="huiche" @input="huiche"/>
                    </view>
                </view>
                <view class="cangkuyuan_baoguoliebiao_item3">
                    <view class="package_batch_toolbar" v-if="arrlist.length > 0">
                        <view class="package_batch_btn" @tap="toggleAllPackages(true)">{{ $t('全选') }}</view>
                        <view class="package_batch_btn" @tap="toggleAllPackages(false)">{{ $t('反选') }}</view>
                    </view>
                    <view class="cangkuyuan_baoguoliebiao_item3_list">
                        <view class="cangkuyuan_baoguoliebiao_item3_cont" v-for="(item, index) in arrlist" :key="index">
                            <view class="cangkuyuan_baoguoliebiao_item3_title">
                                <view class="cangkuyuan_baoguoliebiao_item3_l">
                                    <image :src="item.member && item.member.avatarUrl ? item.member.avatarUrl : imgUrl+'/dzx_img19.png'" mode="aspectFill"></image>
                                    <text>{{item.member && item.member.nickName ? item.member.nickName :  $t('暂无用户')  }}</text>
                                </view>
                                <view class="cangkuyuan_baoguoliebiao_item3_r">
									<text>{{ $t('用户编号') }}：{{item.member && item.member.nickName ? item.member.user_id : $t('暂无ID') }}</text>
								</view>
                            </view>

                            <view class="cangkuyuan_baoguoliebiao_item3_wenben package_row" v-for="(items, pIndex) in item.package" :key="pIndex" @tap="togglePackage(index, pIndex)">
								<view class="package_check">
									<view :class="['package_check_icon', items.selected ? 'active' : '']">
										<text v-if="items.selected">✓</text>
									</view>
								</view>
								<view class="package_main">
									<view class="cangkuyuan_baoguoliebiao_item3_w1">
									    {{ pIndex + 1 }}.<text>{{ items.express_num }}</text>
									</view>
									<view class="package_meta">
										<view>{{ items.shelfunititem ? items.shelfunititem.shelfunit.shelf_unit_code : "" }}</view>
										<view>{{ items.weight ? items.weight : 0 }}</view>
									</view>
								</view>
                            </view>
                            <view class="cangkuyuan_baoguoliebiao_item3_btns">
							<view class="package_summary">
									<view>{{ $t('累计重量') }}：{{ item.total }}</view>
									<view class="selected_count">{{ $t('已选') }} {{ getSelectedCount(item) }} {{ $t('件') }}</view>
									<view class="selected_count">{{ $t('已选重量') }}：{{ getSelectedWeight(item) }}</view>
								</view>
                                <view class="cangkuyuan_baoguoliebiao_item3_btn1" @tap.stop="godetails(item)">{{ $t('去代打包') }}</view>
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
			printerList: [],
            status: 1,
			artimages:[],
			imgindex:0,
			index1:0,
            //分页
            page: 1,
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
			packageist:[]
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    // onLoad() {
        
    // },
	async onLoad(option) {
		var that = this;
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
   //      if (this.ispage) {
			// console.log("5454545");
   //          this.spage = this.page + 1
   //          this.rukubaoguolist();
   //      }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
	methods: {
		toggleAllPackages(forceSelect) {
			this.arrlist = this.arrlist.map((userItem) => {
				return {
					...userItem,
					package: (userItem.package || []).map((pkg) => {
						return {
							...pkg,
							selected: forceSelect ? true : !pkg.selected
						};
					})
				};
			});
		},
		togglePackage(userIndex, packageIndex) {
			var packageItem = this.arrlist[userIndex].package[packageIndex];
			packageItem.selected = !packageItem.selected;
			this.arrlist = [...this.arrlist];
		},
		getSelectedCount(item) {
			if (!item.package || item.package.length === 0) {
				return 0;
			}
			return item.package.filter((pkg) => pkg.selected).length;
		},
		getSelectedWeight(item) {
			if (!item.package || item.package.length === 0) {
				return 0;
			}
			var totalWeight = item.package.reduce((sum, pkg) => {
				if (!pkg.selected) {
					return sum;
				}
				return sum + Number(pkg.weight || 0);
			}, 0);
			return totalWeight;
		},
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
			this.arrlist = []
			this.keyword = e.detail.value
            this.rukubaoguolist();
        },

        godetails(item) {
			var selectedPackages = (item.package || []).filter((pkg) => pkg.selected);
			if (selectedPackages.length === 0) {
				uni.showToast({
					title: this.$t('请先添加包裹'),
					icon: 'none'
				});
				return;
			}
			var expressList = selectedPackages.map((pkg) => pkg.express_num).join(',');
			var packageIds = selectedPackages.map((pkg) => pkg.id).join(',');
			var selectedWeight = selectedPackages.reduce((sum, pkg) => sum + Number(pkg.weight || 0), 0);
			var userId = item.member && item.member.user_id ? item.member.user_id : '';
			var userCode = item.member && item.member.user_code ? item.member.user_code : '';
            uni.navigateTo({
                url: '/pages/cangkuyuans/cangkuyuan_piliangdabao/cangkuyuan_piliangdabao?pack=' + encodeURIComponent(expressList) + '&package_ids=' + packageIds + '&selected_weight=' + selectedWeight + '&user_id=' + userId + '&user_code=' + userCode
            });
        },
		

        jumpzuo() {
            uni.navigateBack()
        },
		previewImage(e){
			var len = e.currentTarget.dataset.url.packageimage.length
			console.log(len,88888)
			var artimages = this.artimages;
			for(var i=0;i< len;i++){
				artimages[i] = e.currentTarget.dataset.url.packageimage[i].file_path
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
			this.arrlist = []
            this.rukubaoguolist();
        },
        //用户以及包裹列表
        rukubaoguolist() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                keyword: that.keyword,
                status: that.status,
                page: that.page
            };
            request.post(`index.php?s=/api/userOpration/userpackagelist&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                   that.arrlist = (res.data.data || []).map((userItem) => {
						var packageList = (userItem.package || []).map((pkg) => {
							return {
								...pkg,
								selected: false
							};
						});
						return {
							...userItem,
							package: packageList
						};
				   });
                }
            });
        }
    }
};
</script>
<style>
@import './userpackagelist.css';
</style>
