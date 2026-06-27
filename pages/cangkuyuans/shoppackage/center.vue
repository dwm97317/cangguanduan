<template>
	<view class="indexs">
		<view class="index_center" :style="'padding:20px 30rpx 0;'">
			<view class="all-packages">
				<view class="all-packages-container">
					<view class="all-packages-item" v-for="(item, index) in packages" :key="index" @click="tiaozhuan(item.method)">
						<image :src="item.icon" mode="widthFix" />
						<view class="all-packages-item-info">
							<view class="all-packages-item-num">{{item.num}}</view>
							<view class="all-packages-item-content">{{item.content}}</view>
						</view>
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
				gaodu: app.globalData.height,
				navH: app.globalData.navHeight,
				gaodutops: app.globalData.top,
				imgUrl:app.globalData.imgUrl,
				banertrue: false,
				offsetHeight: uni.upx2px(69),
				storehouse: [], // 仓库列表
				packages: [], // 包裹列表数据
			};
		},
		onLoad() {
			this.getPackagesData();
		},
		onReady() {
		},
		methods: {
			// 获取包裹列表数据
			getPackagesData() {
				var that = this;
				var data = {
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
			jumpzuo(){
				uni.navigateBack()
			},
			tiaozhuan(e){
				uni.navigateTo({
					url:e
				})
			}
		}
	};
</script>
<style scoped>
	@import './center.css';
</style>