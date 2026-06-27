<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 130rpx;">
            <view class="search_box">
                <view class="search_input">
                    <image :src="imgUrl+'/dzx_img38.png'"></image>
                    <input type="text" :placeholder="$t('请输入包裹单号')" v-model="keyword" @confirm="searchPackage" />
                </view>
            </view>
            
            <view class="package_list">
                <view class="package_item" v-for="(item, index) in packageList" :key="index" @tap="toggleSelect(index)">
                    <view class="package_checkbox">
                        <view class="checkbox_icon" :class="{ 'checked': item.selected }">
                            <text v-if="item.selected">✓</text>
                        </view>
                    </view>
                    <view class="package_info">
                        <view class="package_express">
                            <text class="label">{{ $t('包裹单号') }}：</text>
                            <text class="value">{{ item.express_num }}</text>
                        </view>
                        <view class="package_shelf" v-if="item.shelfunititem && item.shelfunititem.shelfunit">
                            <text class="label">{{ $t('货架位置') }}：</text>
                            <text class="value">{{ item.shelfunititem.shelfunit.shelf.shelf_name }} - {{ item.shelfunititem.shelfunit.shelf_unit_no }}</text>
                        </view>
                        <view class="package_weight">
                            <text class="label">{{ $t('包裹重量') }}：</text>
                            <text class="value">{{ item.weight || 0 }} kg</text>
                        </view>
                        <view class="package_time">
                            <text class="label">{{ $t('入库时间') }}：</text>
                            <text class="value">{{ item.entering_warehouse_time || item.created_time }}</text>
                        </view>
                        <view class="package_images" v-if="item.packageimage && item.packageimage.length > 0">
                            <text class="label">{{ $t('包裹图片') }}：</text>
                            <view class="images_wrap">
                                <image v-for="(img, idx) in item.packageimage" :key="idx" :src="img.file_path" mode="aspectFill" @tap.stop="previewImage(item.packageimage, idx)"></image>
                            </view>
                        </view>
                    </view>
                </view>
                
                <view class="no_data" v-if="!loading && packageList.length === 0">
                    <text>{{ $t('暂无可添加的包裹') }}</text>
                </view>
            </view>
        </view>
        
        <view class="bottom_bar">
            <view class="selected_info">
                <text>{{ $t('已选择') }} {{ selectedCount }} {{ $t('个包裹') }}</text>
            </view>
            <view class="confirm_btn" :class="{ 'disabled': selectedCount === 0 }" @tap="confirmAdd">
                <text>{{ $t('确认添加') }}</text>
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
            imgUrl: app.globalData.imgUrl,
            order_id: '',
            member_id: '',
            keyword: '',
            packageList: [],
            loading: false,
            selectedCount: 0
        };
    },
    onLoad(options) {
        this.order_id = options.order_id;
        this.member_id = options.member_id;
        this.getAvailablePackages();
    },
    onShow() {
        
    },
    methods: {
        // 获取可用包裹列表（已入库且未加入其他订单）
        getAvailablePackages() {
            var that = this;
            that.loading = true;
            var data = {
                token: uni.getStorageSync('token'),
                member_id: that.member_id,
                keyword: that.keyword
            };
            request.post(`index.php?s=/api/userOpration/getAvailablePackages&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                that.loading = false;
                if (res.data.code == 1) {
                    // 给每个包裹添加选中状态
                    that.packageList = res.data.data.map(item => {
                        return {
                            ...item,
                            selected: false
                        };
                    });
                } else {
                    uni.showToast({
                        title: res.data.msg || that.$t('获取数据失败'),
                        icon: 'none'
                    });
                }
            }).catch(() => {
                that.loading = false;
            });
        },
        
        // 搜索包裹
        searchPackage() {
            this.getAvailablePackages();
        },
        
        // 切换选中状态
        toggleSelect(index) {
            this.packageList[index].selected = !this.packageList[index].selected;
            this.updateSelectedCount();
        },
        
        // 更新选中数量
        updateSelectedCount() {
            this.selectedCount = this.packageList.filter(item => item.selected).length;
        },
        
        // 预览图片
        previewImage(images, index) {
            let urls = images.map(img => img.file_path);
            uni.previewImage({
                current: index,
                urls: urls
            });
        },
        
        // 确认添加包裹
        confirmAdd() {
            var that = this;
            if (that.selectedCount === 0) {
                uni.showToast({
                    title: that.$t('请选择要添加的包裹'),
                    icon: 'none'
                });
                return;
            }
            
            let selectedIds = that.packageList.filter(item => item.selected).map(item => item.id);
            
            uni.showLoading({
                title: that.$t('添加中...')
            });
            
            var data = {
                token: uni.getStorageSync('token'),
                order_id: that.order_id,
                package_ids: selectedIds.join(',')
            };
            
            request.post(`index.php?s=/api/userOpration/addPackagesToOrder&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                uni.hideLoading();
                if (res.data.code == 1) {
                    uni.showToast({
                        title: that.$t('添加成功'),
                        icon: 'success'
                    });
                    setTimeout(() => {
                        uni.navigateBack();
                    }, 1500);
                } else {
                    uni.showToast({
                        title: res.data.msg || that.$t('添加失败'),
                        icon: 'none'
                    });
                }
            }).catch(() => {
                uni.hideLoading();
                uni.showToast({
                    title: that.$t('网络错误'),
                    icon: 'none'
                });
            });
        }
    }
};
</script>

<style>
@import './cangkuyuan_addpackage.css';
</style>
