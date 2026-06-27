<template>
	<view class="indexs">

		<view class="index_center" :style="'padding:20px 30rpx 0;'">
			<!-- 仓库选项 -->
			<view class="select-box">
				<!-- 仓库选择器 -->
				<picker @change="bindPickerStorehouseChange" :value="storehouseIndex" :range="storehouse" range-key="shop_name">
					<view class="select">
						<view class="flex-center">
							<image class="img1" :src="imgUrl + '/dzx_img210.png'" mode="widthFix" />
							<text>{{storehouse[storehouseIndex].shop_name}}</text>
						</view>
						<image class="img2" :src="imgUrl + '/dzx_img209.png'" mode="widthFix" />
					</view>
				</picker>
			</view>

			<!-- 全部包裹 -->
			<view class="all-packages">
				<view class="icon-title flex-center">
					<image :src="imgUrl + '/dzx_‫img211.png'" mode="widthFix" />
					<text>{{ $t('全部包裹') }}</text>
				</view>

				<view class="all-packages-container">
					<view class="all-packages-item" v-for="(item, index) in packages" :key="index">
						<image :src="item.icon" mode="widthFix" />
						<view class="all-packages-item-info">
							<view class="all-packages-item-num">{{item.num}}</view>
							<view class="all-packages-item-content">{{item.content}}</view>
						</view>
					</view>
				</view>
			</view>

			<!-- 集运订单 -->
			<view class="consolidation-order">
				<view class="icon-title flex-center">
					<image :src="imgUrl + '/dzx_img220.png'" mode="widthFix" />
					<text>{{ $t('集运订单') }}</text>
				</view>
				<view class="consolidation-order-container">
					<!-- 环形图 -->
					<view class="consolidation-order-charts">
						<qiun-data-charts type="ring" :opts="consolidationOrderOpts"
							:chartData="consolidationOrderChartData" />
					</view>
					<view class="order-info">
						<view class="order-item">
							<view class="flex-center">
								<view class="color-box color1"></view>
								{{ $t('待查验') }}
							</view>
							<text>{{consolidationOrder.daichayan}}{{$t('单')}}</text>
						</view>
						<view class="order-item" style="margin: 10rpx 0;">
							<view class="flex-center">
								<view class="color-box color2"></view>
								{{ $t('待发货') }}
							</view>
							<text>{{consolidationOrder.daifahuo}}{{$t('单')}}</text>
						</view>
						<view class="order-item">
							<view class="flex-center">
								<view class="color-box color3"></view>
								{{ $t('在途中') }}
							</view>
							<text>{{consolidationOrder.zaituzhong}}{{$t('单')}}</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 用户增长情况 -->
			<view class="user-growth">
				<view class="icon-title flex-center">
					<image :src="imgUrl + '/dzx_img221.png'" mode="widthFix" />
					<text>{{ $t('用户增长情况') }}</text>
				</view>

				<view class="user-info">
					<view class="user-info-item">
						<view class="user-num">
							<image :src="imgUrl + '/dzx_img222.png'" mode="widthFix" />
							{{ $t('用户总数') }}
						</view>
						<text>{{usertongji.total}}</text>
					</view>
					<view class="user-info-item">
						<view class="user-num">
							<image :src="imgUrl + '/dzx_img223.png'" mode="widthFix" />
							{{ $t('今天新增') }}
						</view>
						<text>{{usertongji.today}}</text>
					</view>
				</view>
				<view class="user-growth-title">{{ $t('增长趋势') }}</view>
				<qiun-data-charts type="area" :opts="userGrowthOpts" :chartData="userGrowthChartData" />
			</view>

			<!-- 包裹增长情况 -->
			<view class="package-growth">
				<view class="icon-title flex-center">
					<image :src="imgUrl + '/dzx_img224.png'" mode="widthFix" />
					<text>{{ $t('包裹增长情况') }}</text>
				</view>
				<qiun-data-charts type="area" :opts="packageGrowthopts" :chartData="packageGrowthData" />
			</view>

			<!-- 集运单交易走势 -->
			<view class="consolidation-order-transaction">
				<view class="icon-title flex-center">
					<image :src="imgUrl + '/dzx_img225.png'" mode="widthFix" />
					<text>{{ $t('集运单交易走势') }}</text>
				</view>
				<qiun-data-charts type="column" :opts="consolidationOrderTransactionOpts"
					:chartData="consolidationOrderTransactionData" />
			</view>


			<!-- TOP路线排名 -->
			<view class="ranking">
				<view class="icon-title flex-center">
					<image :src="imgUrl + '/dzx_img226.png'" mode="widthFix" />
					<text>{{ $t('TOP路线排名') }}</text>
				</view>

				<view class="table-title">
					<view class="">{{ $t('排名') }}</view>
					<view class="">{{ $t('线路名称') }}</view>
					<view class="">{{ $t('订单数量') }}</view>
				</view>
				<view class="table-item" v-for="(items,index) in rankingList" :key='index'>
					<view class="">
						<view :style="'background-image: url('+ imgUrl +'/dzx_img227.png)'" class="serial-number flex-center">{{index+1}}</view>
					</view>
					<view class="">{{items.name}}</view>
					<view class="">
						<view class="schedule" :style="'width:'+ (items.num / items.total * 100) + '%;'"></view>
					</view>
					<view class="">{{items.num}}</view>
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
				gaodu: app.globalData.height,
				navH: app.globalData.navHeight,
				gaodutops: app.globalData.top,
				imgUrl:app.globalData.imgUrl,
				banertrue: false,
				offsetHeight: uni.upx2px(69),
				storehouseIndex: 0, // 选中仓库下表
				storehouse: [], // 仓库列表
				storeid:'',  //选择的仓库id
				packages: [], // 包裹列表数据
				rankingList: [], // 排行列表
				// 集运订单
				consolidationOrder:'',
				consolidationOrderChartData: {},
				consolidationOrderOpts: {
					width: uni.upx2px(195) + 'px',
					height: uni.upx2px(195) + 'px',
					rotate: false,
					rotateLock: false,
					color: ["#FBD537", "#F4657A", "#006EFE"],
					padding: [0, 0, 0, 0],
					dataLabel: false,
					enableScroll: false,
					legend: {
						show: false,
					},
					title: {
						name: "89274",
						fontSize: uni.upx2px(28),
						fontWeight: 600,
						color: "#333333"
					},
					subtitle: {
						name: "全部订单",
						fontSize: uni.upx2px(20),
						color: "#666666"
					},
					extra: {
						ring: {
							ringWidth: 20,
							activeOpacity: 0.5,
							activeRadius: 10,
							offsetAngle: 0,
							border: false,
							borderColor: "#FFFFFF",
							customRadius: uni.upx2px(195) / 2,
							offsetAngle: 90
						}
					}
				},
				// 用户增长情况
				usertongji:'',
				userGrowthChartData: {},
				userGrowthOpts: {
					color: ["#B9E0FF", "#EEF6FE"],
					padding: [15, 0, 0, 0],
					enableScroll: false,
					legend: {},
					xAxis: {
						disabled: false,
						disableGrid: true,
						gridColor: '#DDDDDD',
					},
					yAxis: {
						disabled: false,
						gridType: "dash",
						gridColor: '#DDDDDD',
						dashLength: 2
					},
					extra: {
						area: {
							type: "straight",
							opacity: 1,
							addLine: true,
							width: 2,
							gradient: true,
							activeType: "hollow"
						}
					}
				},
				// 包裹增长情况
				packageGrowthData: {},
				packageGrowthopts: {
					color: ["#1E84FF", "#60D7A7"],
					padding: [15, 0, 0, 0],
					enableScroll: false,
					legend: {},
					xAxis: {
						disableGrid: true,
						gridColor: '#DDDDDD',
					},
					yAxis: {
						disabled: false,
						gridType: "dash",
						gridColor: '#DDDDDD',
						dashLength: 2
					},
					extra: {
						area: {
							type: "curve",
							opacity: 1,
							addLine: true,
							width: 2,
							gradient: true,
							activeType: "solid"
						}
					}
				},
				// 集运单交易走势
				consolidationOrderTransactionData: {},
				consolidationOrderTransactionOpts: {
					color: ["#006EFE"],
					padding: [15, 15, 0, 5],
					enableScroll: false,
					legend: {},
					xAxis: {
						disableGrid: true
					},
					yAxis: {
						data: [{
							min: 0
						}]
					},
					extra: {
						column: {
							type: "group",
							width: uni.upx2px(20),
							activeBgColor: "#000000",
							activeBgOpacity: 1,
							linearType: "custom",
							seriesGap: 5,
							linearOpacity: 1,
							barBorderCircle: true,
							customColor: ['#006EFE']
						}
					}
				}
			};
		},
		onLoad() {
			this.$nextTick(()=>{
				this.getStorehouse()
				this.getUserGrowthChartData()
			})	
		},
		onReady() {
			// this.getStorehouse()
			// this.getUserGrowthChartData()
		},
		methods: {
			// 获取仓库列表
			getStorehouse() {
				var that = this;
				var data = {
					token: uni.getStorageSync('token')
				};
				request.post(`index.php?s=/api/page/storageList&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						that.storeid = res.data.data[0].shop_id,
						that.storehouse = res.data.data
						that.getPackagesData();
						that.getConsolidationOrderData();
						that.getPackageGrowthData();
						that.getConsolidationOrderTransactionData();
						that.getRankingList();
					}
				});
			},
			// 获取包裹列表数据
			getPackagesData() {
				var that = this;
				var data = {
					shop_id:that.storeid,
					token: uni.getStorageSync('token')
				};
				// 图片名称按照设计图顺序 dzx_img212.png - dzx_img219.png
				request.post(`index.php?s=/api/Useropration/screenData&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						that.packages= res.data.data
						console.log(res, 're??');
					}
				});
			},
			// 获取集运订单环形图数据
			getConsolidationOrderData() {
				var that = this;
				var data = {
					shop_id:that.storeid,
					token: uni.getStorageSync('token')
				};
				request.post(`index.php?s=/api/Useropration/getConsolidationOrderData&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						that.consolidationOrderChartData = res.data.data,
						that.consolidationOrder =res.data.data.tongji
						that.consolidationOrderOpts.title.name = res.data.data.tongji.total;
					}
				});
			},
			// 获取包裹增长情况数据
			getPackageGrowthData() {
				var that = this;
				var data = {
					shop_id:that.storeid,
					token: uni.getStorageSync('token')
				};
				request.post(`index.php?s=/api/Useropration/getPackageGrowthData&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						that.packageGrowthData = res.data.data.result
					}
				});
			},
			// 获取用户增长情况数据
			getUserGrowthChartData() {
				var that = this;
				var data = {
					token: uni.getStorageSync('token')
				};
				request.post(`index.php?s=/api/Useropration/getUserGrowthChartData&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						that.userGrowthChartData = res.data.data.result;
						that.usertongji = res.data.data.tongji;
					}
				});			
			},
			// 获取集运单交易走势数据
			getConsolidationOrderTransactionData() {
				var that = this;
				var data = {
					shop_id:that.storeid,
					token: uni.getStorageSync('token')
				};
				request.post(`index.php?s=/api/Useropration/getConsolidationOrderTransactionData&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
							that.consolidationOrderTransactionData = res.data.data.result
					}
				});
			},
			// 获取排行列表
			getRankingList() {
				var that = this;
				var data = {
					shop_id:that.storeid,
					token: uni.getStorageSync('token')
				};
				request.post(`index.php?s=/api/Useropration/getRankingList&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
							that.rankingList = res.data.data.result
					}
				});
			},
			// 切换仓库 调用获取数据接口
			bindPickerStorehouseChange(e) {
				console.log('picker发送选择改变，携带值为', e.detail.value)
				this.storehouseIndex = e.detail.value
				this.storeid = this.storehouse[e.detail.value].shop_id
				// TODO 刷新数据
				this.getPackagesData();
				this.getConsolidationOrderData();
				this.getPackageGrowthData();
				this.getConsolidationOrderTransactionData();
				this.getRankingList();
			},
			jumpzuo(){
				uni.navigateBack()
			}
		}
	};
</script>
<style scoped>
	@import './cangkuyuan_dataScreen.css';
</style>