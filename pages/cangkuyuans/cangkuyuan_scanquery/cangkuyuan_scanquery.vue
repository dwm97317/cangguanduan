<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_scanquery_center">
                <view class="cangkuyuan_scanquery_item1">
                    <image :src="imgUrl+'/dzx_img182.png'"></image>
                    <text>{{ $t('扫码或输入快递单号查询包裹所在货位') }}</text>
                </view>
                <view class="cangkuyuan_scanquery_item2">
                    <input type="text" :placeholder="$t('请输入包裹快递单号')" :value="expressNumber" @blur="handleInput" />
                </view>
                
                <!-- 货位号单独显示 -->
                <view class="shelf_location" v-if="packageInfo && packageInfo.shelfunititem">
                    <view class="shelf_code">{{ packageInfo.shelfunititem.shelfunit.shelf_unit_code }}</view>
                </view>
                
                <!-- 查询结果展示 -->
                <view class="cangkuyuan_scanquery_result" v-if="packageInfo">
                    <view class="result_title">{{ $t('包裹信息') }}</view>
                    <view class="result_item">
                        <text class="label">{{ $t('快递单号') }}：</text>
                        <text class="value">{{ packageInfo.express_num }}</text>
                    </view>
                    <view class="result_item" v-if="packageInfo.weight">
                        <text class="label">{{ $t('重量') }}：</text>
                        <text class="value">{{ packageInfo.weight }}kg</text>
                    </view>
                    <view class="result_item" v-if="packageInfo.length && packageInfo.width && packageInfo.height">
                        <text class="label">{{ $t('尺寸') }}：</text>
                        <text class="value">{{ packageInfo.length }}×{{ packageInfo.width }}×{{ packageInfo.height }}cm</text>
                    </view>
                    <view class="result_item" v-if="packageInfo.member_id">
                        <text class="label">{{ $t('用户ID') }}：</text>
                        <text class="value">{{setting.usercode_mode.is_show==1?packageInfo.member.user_code:packageInfo.member_id }}</text>
                    </view>
                    <view class="result_item" v-if="packageInfo.shelfunit && packageInfo.shelfunit.length > 0">
                        <text class="label">{{ $t('专属货位') }}：</text>
                        <view class="exclusive_locations">
                            <view class="location_item" v-for="(item, index) in packageInfo.shelfunit" :key="index">
                                <text class="location_code">{{ item.shelf_unit_code }}</text>
                            </view>
                        </view>
                    </view>
                </view>
                
                <view class="cangkuyuan_scanquery_item4">
                    <view class="cangkuyuan_scanquery_item4_btn" @tap="getScancode">
                        <text>{{ $t('扫码查询') }}</text>
                    </view>
                    <!-- PDA上架按钮 -->
                    <view class="cangkuyuan_scanquery_item4_btn shelf_btn" v-if="packageInfo && packageInfo.shelfunititem" @tap="scanShelfCode">
                        <text>{{ $t('PDA上架') }}</text>
                    </view>
                    <!-- 扫码上架按钮（小程序摄像头） -->
                    <view class="cangkuyuan_scanquery_item4_btn shelf_btn_camera" v-if="packageInfo && packageInfo.shelfunititem" @tap="scanShelfCodeWithCamera">
                        <text>{{ $t('扫码上架') }}</text>
                    </view>
                </view>
                
                <!-- #ifdef APP-PLUS -->
                <qs-scanlistener @scan="scan"></qs-scanlistener>
                <!-- #endif -->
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
            imgUrl: app.globalData.imgUrl,
            expressNumber: '',
            packageInfo: null,
			setting:uni.getStorageSync('setting'),
            isShelfScanMode: false, // 是否处于扫码上架模式
        };
    },
    onLoad(options) {
        var that = this;
    },
    onShow() {
        var that = this;
    },
    methods: {
        scan(code) {
            var that = this;
            
            // 如果处于扫码上架模式，验证货位码
            if (that.isShelfScanMode) {
                that.verifyShelfCode(code);
                return;
            }
            
            // 否则查询包裹信息
            that.expressNumber = code;
            if (that.expressNumber != '') {
                this.queryPackage(that.expressNumber);
            }
        },
        
        handleInput(e) {
            this.expressNumber = e.detail.value;
            if (e.detail.value != '') {
                this.queryPackage(e.detail.value);
            }
        },
        
        // 查询包裹信息
        queryPackage(code) {
            var that = this;
            var data = {
                code: code,
                token: uni.getStorageSync('token')
            };
            
            uni.showLoading({
                title: this.$t('查询中...')
            });
            
            request.post(`index.php?s=/api/Useropration/searchPackInStorage&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                uni.hideLoading();
                if (res.data.code == 1) {
                    that.packageInfo = res.data.data;
                    that.expressNumber = res.data.data.express_num;
                    that.isShelfScanMode = false; // 查询新包裹时重置扫码模式
                    uni.showToast({
                        title: this.$t('查询成功'),
                        icon: 'success'
                    });
                } else {
                    that.packageInfo = null;
                    that.isShelfScanMode = false; // 查询失败时重置扫码模式
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            }).catch((error) => {
                uni.hideLoading();
                that.packageInfo = null;
                that.isShelfScanMode = false; // 查询失败时重置扫码模式
                uni.showToast({
                    title: this.$t('查询失败'),
                    icon: 'none'
                });
            });
        },
        
        // 扫码
        getScancode: function (e) {
            var that = this;
            uni.scanCode({
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
                success(res) {
                    console.log(res);
                    that.queryPackage(res.result);
                },
                fail() {
                    uni.showToast({
                        title: that.$t('扫码失败'),
                        icon: 'none'
                    });
                }
            });
        },
        
        // PDA上架（使用PDA扫码）
        scanShelfCode: function() {
            var that = this;
            
            // 检查是否有查询结果和货位信息
            if (!that.packageInfo || !that.packageInfo.shelfunititem) {
                uni.showToast({
                    title: that.$t('请先查询包裹信息'),
                    icon: 'none'
                });
                return;
            }
            
            // 设置为扫码上架模式，等待PDA扫码
            that.isShelfScanMode = true;
            
            uni.showToast({
                title: that.$t('请使用PDA扫描货位码'),
                icon: 'none',
                duration: 2000
            });
        },
        
        // 扫码上架（使用小程序摄像头）
        scanShelfCodeWithCamera: function() {
            var that = this;
            
            // 检查是否有查询结果和货位信息
            if (!that.packageInfo || !that.packageInfo.shelfunititem) {
                uni.showToast({
                    title: that.$t('请先查询包裹信息'),
                    icon: 'none'
                });
                return;
            }
            
            // 获取查询到的货位码
            var queryShelfCode = that.packageInfo.shelfunititem.shelfunit.shelf_unit_code;
            
            // 调用摄像头扫码功能
            uni.scanCode({
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
                success(res) {
                    var scannedCode = res.result;
                    
                    // 对比扫码的货位码和查询的货位码
                    if (scannedCode == queryShelfCode) {
                        // 货位码一致，调用上架接口
                        that.submitShelf();
                    } else {
                        // 货位码不一致，提示错误
                        uni.showToast({
                            title: that.$t('货位不一致，请扫描正确的货位码'),
                            icon: 'none',
                            duration: 2000
                        });
                    }
                },
                fail() {
                    uni.showToast({
                        title: that.$t('扫码失败'),
                        icon: 'none'
                    });
                }
            });
        },
        
        // 验证货位码
        verifyShelfCode: function(scannedCode) {
            var that = this;
            
            // 检查是否有查询结果和货位信息
            if (!that.packageInfo || !that.packageInfo.shelfunititem) {
                that.isShelfScanMode = false;
                uni.showToast({
                    title: that.$t('包裹信息不完整'),
                    icon: 'none'
                });
                return;
            }
            
            // 获取查询到的货位码
            var queryShelfCode = that.packageInfo.shelfunititem.shelfunit.shelf_unit_code;
            
            // 对比扫码的货位码和查询的货位码
            if (scannedCode == queryShelfCode) {
                // 货位码一致，调用上架接口
                that.isShelfScanMode = false; // 重置模式
                that.submitShelf();
            } else {
                // 货位码不一致，提示错误，但保持扫码上架模式，可以继续扫码
                uni.showToast({
                    title: that.$t('货位不一致，请扫描正确的货位码'),
                    icon: 'none',
                    duration: 2000
                });
            }
        },
        
        // 提交上架
        submitShelf: function() {
            var that = this;
            
            if (!that.packageInfo || !that.packageInfo.shelfunititem) {
                uni.showToast({
                    title: that.$t('包裹信息不完整'),
                    icon: 'none'
                });
                return;
            }
            
            var data = {
                code: [that.packageInfo.express_num],
                shelf_unit_id: that.packageInfo.shelfunititem.shelf_unit_id,
                token: uni.getStorageSync('token')
            };
            
            uni.showLoading({
                title: that.$t('上架中...')
            });
            
            request.post(`index.php?s=/api/userOpration/updatetoShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                uni.hideLoading();
                if (res.data.code == 1) {
                    uni.showToast({
                        title: res.data.data || that.$t('上架成功'),
                        icon: 'success'
                    });
                    // 上架成功后可以清空查询结果或刷新
                    that.isShelfScanMode = false; // 重置扫码模式
                    setTimeout(() => {
                        that.packageInfo = null;
                        that.expressNumber = '';
                    }, 1500);
                } else {
                    uni.showToast({
                        title: res.data.msg || that.$t('上架失败'),
                        icon: 'none'
                    });
                }
            }).catch((error) => {
                uni.hideLoading();
                uni.showToast({
                    title: that.$t('上架失败'),
                    icon: 'none'
                });
            });
        }
    }
};
</script>
<style>
@import './cangkuyuan_scanquery.css';
</style>
