<template>
    <view class="indexs">
        <!-- #ifdef APP-PLUS -->
        <qs-scanlistener @scan="handleScan"></qs-scanlistener>
        <!-- #endif -->
        <view class="index_center">
            <view class="shelf_management_center">
                <view class="shelf_header">
                    <view class="shelf_title">
                        <image :src="imgUrl+'/dzx_img47.png'"></image>
                        <text>{{ $t('货位管理') }}</text>
                    </view>
                    <view class="shelf_filters">
                        <view class="shelf_selector">
                            <view class="selector_label">{{ $t('选择货架') }}：</view>
                            <view class="selector_dropdown" @tap="showShelfSelector">
                                <text class="selector_text">{{ selectedShelfName || $t('请选择货架') }}</text>
                                <image :src="imgUrl+'/dzx_img176.png'" class="selector_arrow"></image>
                            </view>
                        </view>
                        <view class="shelf_search">
                            <input type="text" :placeholder="$t('搜索货位号')" v-model="searchKeyword" @input="handleSearch" />
                        </view>
                    </view>
                </view>
                
                <!-- 货位列表 -->
                <view class="shelf_list">
                    <view class="shelf_item" v-for="(shelf, index) in filteredShelfList" :key="shelf.shelf_unit_id">
                        <view class="shelf_info">
                            <view class="shelf_code">{{ shelf.shelf_unit_code }}({{ shelf.is_normal == 1 ? $t('敏货') : $t('普货') }})</view>
                            <view class="shelf_user_id" v-if="shelf.user_id">
                                <text class="user_id_label">{{ $t('归属用户') }}:</text>
                                <text class="user_id_value">{{setting.usercode_mode.is_show==1?shelf.user.user_code:shelf.user_id }}</text>
                            </view>
                            <view class="shelf_user" v-if="shelf.bound_user">
                                <text>{{ $t('专属用户') }}: {{ shelf.bound_user.real_name || shelf.bound_user.mobile }}</text>
                            </view>
                        </view>
                        <view class="shelf_actions">
                            <view class="action_btn clear_btn" @tap="clearShelf(shelf)" v-if="shelf.package_count > 0">
                                <image :src="imgUrl+'/dzx_img179.png'"></image>
                                <text>{{ $t('一键清理') }}</text>
                            </view>
                            <view class="action_btn bind_btn" @tap="bindUser(shelf)">
                                <text>{{ $t('绑定用户') }}</text>
                            </view>
                            <view class="action_btn clear_all_btn" @tap="clearAllConfirm(shelf)">
                                <text>{{ $t('一键清空') }}</text>
                            </view>
                        </view>
                    </view>
                </view>
                
                <!-- 空状态 -->
                <view class="empty_state" v-if="filteredShelfList.length === 0">
                    <image :src="imgUrl+'/dzx_img177.png'"></image>
                    <text>{{ $t('暂无货位数据') }}</text>
                </view>
            </view>
        </view>
        
        <!-- 用户ID输入弹窗 -->
        <view class="user_modal" v-if="showUserModal" @tap="closeUserModal">
            <view class="modal_content" @tap.stop>
                <view class="modal_header">
                    <text>{{ $t('绑定用户') }}</text>
                    <view class="close_btn" @tap="closeUserModal">×</view>
                </view>
                <view class="user_input_section">
                    <view class="input_label">{{ setting.usercode_mode.is_show == 1 ? $t('请输入用户编号') : $t('请输入用户ID') }}</view>
                    <input type="text" :placeholder="setting.usercode_mode.is_show == 1 ? $t('请输入用户编号') : $t('请输入用户ID')" v-model="inputUserId" class="user_id_input" />
                </view>
                <view class="modal_actions">
                    <view class="modal_btn cancel_btn" @tap="closeUserModal">{{ $t('取消') }}</view>
                    <view class="modal_btn confirm_btn" @tap="confirmBindUser">{{ $t('确认绑定') }}</view>
                </view>
            </view>
        </view>
        
        <!-- 一键清空确认弹窗 -->
        <view class="confirm_modal" v-if="showClearConfirmModal" @tap="closeClearConfirmModal">
            <view class="modal_content" @tap.stop>
                <view class="modal_header">
                    <text>{{ $t('确认清空') }}</text>
                    <view class="close_btn" @tap="closeClearConfirmModal">×</view>
                </view>
                <view class="confirm_content">
                    <text class="confirm_message">{{ $t('确定要清空货位') }}《{{ selectedShelfForClear ? selectedShelfForClear.shelf_unit_code : '' }}》{{ $t('吗？') }}</text>
                    <text class="confirm_warning">{{ $t('此操作不可撤销！') }}</text>
                </view>
                <view class="modal_actions">
                    <view class="modal_btn cancel_btn" @tap="closeClearConfirmModal">{{ $t('取消') }}</view>
                    <view class="modal_btn confirm_btn" @tap="confirmClearAll">{{ $t('确认清空') }}</view>
                </view>
            </view>
        </view>
        
        <!-- 货架选择弹窗 -->
        <view class="shelf_selector_modal" v-if="showShelfModal" @tap="closeShelfSelector">
            <view class="modal_content" @tap.stop>
                <view class="modal_header">
                    <text>{{ $t('选择货架') }}</text>
                    <view class="close_btn" @tap="closeShelfSelector">×</view>
                </view>
                <view class="shelf_list_modal">
                    <view class="shelf_option" v-for="shelf in shelfList" :key="shelf.id" @tap="selectShelf(shelf)">
                        <text>{{ shelf.shelf_name || shelf.shelf_code }}</text>
                        <view class="option_indicator" v-if="selectedShelfId == shelf.id">✓</view>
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
            imgUrl: app.globalData.imgUrl,
            shelfList: [], // 货位列表
            filteredShelfList: [], // 过滤后的货位列表
            searchKeyword: '',
            showUserModal: false,
            selectedShelf: null, // 选中的货位（用于绑定用户）
            inputUserId: '', // 输入的用户ID
            showClearConfirmModal: false, // 显示清空确认弹窗
            selectedShelfForClear: null, // 选中要清空的货位
            // 货架选择相关
            showShelfModal: false,
            selectedShelfId: null, // 选中的货架ID
            selectedShelfName: '', // 选中的货架名称
            allShelfUnits: [] ,// 所有货位数据
			setting:uni.getStorageSync('setting'),
        };
    },
    onLoad(options) {
        var that = this;
        that.getShelfList();
    },
    onShow() {

    },
    methods: {
        // 处理PDA扫码
        handleScan(code) {
            var that = this;
            console.log('扫码结果:', code);
            
            // 清除之前的搜索关键词
            that.searchKeyword = '';
            
            // 提取货位号前缀（如A-01中的A）
            var shelfPrefix = '';
            if (code && code.includes('-')) {
                shelfPrefix = code.split('-')[0];
            } else if (code && code.length > 0) {
                // 如果货位号格式不是A-01，取第一个字符作为前缀
                shelfPrefix = code.charAt(0);
            }
            
            if (!shelfPrefix) {
                uni.showToast({
                    title: this.$t('货位号格式错误'),
                    icon: 'none',
                    duration: 2000
                });
                return;
            }
            
            console.log('提取的货架前缀:', shelfPrefix);
            console.log('当前货架列表:', that.shelfList);
            
            // 在货架列表中查找匹配的货架（增加更多匹配条件）
            var targetShelf = that.shelfList.find(shelf => {
                console.log('检查货架:', shelf, '匹配前缀:', shelfPrefix);
                return shelf.shelf_code === shelfPrefix || 
                       shelf.shelf_name === shelfPrefix ||
                       (shelf.shelf_code && shelf.shelf_code.includes(shelfPrefix)) ||
                       (shelf.shelf_name && shelf.shelf_name.includes(shelfPrefix)) ||
                       (shelf.shelf_code && shelf.shelf_code.toUpperCase() === shelfPrefix.toUpperCase()) ||
                       (shelf.shelf_name && shelf.shelf_name.toUpperCase() === shelfPrefix.toUpperCase());
            });
            
            if (targetShelf) {
                console.log('找到匹配货架:', targetShelf);
                
                // 显示加载提示
                uni.showLoading({
                    title: this.$t('获取货位中...')
                });
                
                // 先切换到该货架
                that.selectedShelfId = targetShelf.id;
                that.selectedShelfName = targetShelf.shelf_name || targetShelf.shelf_code;
                
                // 获取该货架的所有货位
                that.getShelfUnitList().then(() => {
                    uni.hideLoading();
                    
                    // 在获取到的货位中查找匹配的货位
                    var foundShelf = that.allShelfUnits.find(shelf => 
                        shelf.shelf_unit_code === code || 
                        shelf.shelf_unit_no === code
                    );
                    
                    if (foundShelf) {
                        // 找到匹配的货位，只显示这个货位
                        that.filteredShelfList = [foundShelf];
                        
                        // 显示成功提示
                        uni.showToast({
                            title: this.$t('找到货位') + '：' + foundShelf.shelf_unit_code,
                            icon: 'success',
                            duration: 2000
                        });
                        
                        // 滚动到该货位（如果列表很长）
                        setTimeout(() => {
                            that.scrollToShelf(foundShelf.shelf_unit_id);
                        }, 500);
                    } else {
                        // 在指定货架中没有找到匹配的货位
                        uni.showToast({
                            title: this.$t('在货架') + shelfPrefix + this.$t('中未找到货位') + '：' + code,
                            icon: 'none',
                            duration: 2000
                        });
                        
                        // 显示该货架的所有货位
                        that.filteredShelfList = that.allShelfUnits;
                    }
                }).catch((error) => {
                    uni.hideLoading();
                    uni.showToast({
                        title: this.$t('获取货位失败'),
                        icon: 'none'
                    });
                });
            } else {
                // 没有找到匹配的货架，尝试在当前货架中查找
                console.log('未找到匹配的货架，前缀:', shelfPrefix);
                console.log('可用货架列表:', that.shelfList.map(shelf => ({
                    id: shelf.id,
                    shelf_code: shelf.shelf_code,
                    shelf_name: shelf.shelf_name
                })));
                
                // 备用方案：在当前已选择的货架中查找货位
                if (that.selectedShelfId && that.allShelfUnits && that.allShelfUnits.length > 0) {
                    console.log('尝试在当前货架中查找货位:', code);
                    var foundShelf = that.allShelfUnits.find(shelf => 
                        shelf.shelf_unit_code === code || 
                        shelf.shelf_unit_no === code
                    );
                    
                    if (foundShelf) {
                        // 找到匹配的货位
                        that.filteredShelfList = [foundShelf];
                        
                        uni.showToast({
                            title: this.$t('找到货位') + '：' + foundShelf.shelf_unit_code,
                            icon: 'success',
                            duration: 2000
                        });
                        
                        setTimeout(() => {
                            that.scrollToShelf(foundShelf.shelf_unit_id);
                        }, 500);
                        return;
                    }
                }
                
                uni.showToast({
                    title: this.$t('未找到货架') + '：' + shelfPrefix,
                    icon: 'none',
                    duration: 3000
                });
            }
        },
        
        // 滚动到指定货位
        scrollToShelf(shelfId) {
            // 这里可以添加滚动到指定货位的逻辑
            // 由于uni-app的限制，可能需要使用scroll-view组件来实现
            console.log('滚动到货位:', shelfId);
        },
        
        // 获取货架列表
        getShelfList() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token')
            };
            
            uni.showLoading({
                title: this.$t('加载中...')
            });
            
            request.post(`index.php?s=/api/Useropration/getShelfList&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                uni.hideLoading();
                if (res.data.code == 1) {
                    that.shelfList = res.data.data;
                    // 获取货架列表后，默认选择第一个货架
                    if (that.shelfList && that.shelfList.length > 0) {
                        that.selectFirstShelf();
                    }
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            }).catch((error) => {
                uni.hideLoading();
                uni.showToast({
                    title: this.$t('加载失败'),
                    icon: 'none'
                });
            });
        },
        
        // 选择第一个货架
        selectFirstShelf() {
            var that = this;
            if (that.shelfList && that.shelfList.length > 0) {
                var firstShelf = that.shelfList[0];
                that.selectedShelfId = firstShelf.id;
                that.selectedShelfName = firstShelf.shelf_name || firstShelf.shelf_no;
                // 选择第一个货架后获取其货位
                that.getShelfUnitList();
            }
        },
        
        // 获取货位列表
        getShelfUnitList() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token')
            };
            
            // 始终传递货架ID参数，避免获取所有货位
            if (that.selectedShelfId) {
                data.id = that.selectedShelfId;
            } else {
                // 如果没有选择货架，也不获取所有数据，提示用户选择货架
                console.log('请先选择货架');
                that.filteredShelfList = [];
                return Promise.reject('请先选择货架');
            }
            
            return request.post(`index.php?s=/api/Useropration/getShelfUnitList&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.allShelfUnits = res.data.data;
                    that.filteredShelfList = res.data.data;
                    return res.data.data;
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                    throw new Error(res.data.msg);
                }
            }).catch((error) => {
                uni.showToast({
                    title: this.$t('加载失败'),
                    icon: 'none'
                });
                throw error;
            });
        },
        
        // 搜索货位
        handleSearch() {
            var that = this;
            that.filterShelfUnits();
        },
        
        // 筛选货位（根据搜索关键词）
        filterShelfUnits() {
            var that = this;
            var filtered = that.allShelfUnits;
            
            // 根据搜索关键词筛选
            if (that.searchKeyword.trim() !== '') {
                filtered = filtered.filter(shelf => 
                    shelf.shelf_unit_code.toLowerCase().includes(that.searchKeyword.toLowerCase())
                );
            }
            
            that.filteredShelfList = filtered;
        },
        
        // 显示货架选择器
        showShelfSelector() {
            var that = this;
            that.showShelfModal = true;
        },
        
        // 关闭货架选择器
        closeShelfSelector() {
            var that = this;
            that.showShelfModal = false;
        },
        
        // 选择货架
        selectShelf(shelf) {
            var that = this;
            that.selectedShelfId = shelf.id;
            that.selectedShelfName = shelf.shelf_name || shelf.shelf_code;
            that.closeShelfSelector();
            // 选择货架后重新获取货位数据
            that.getShelfUnitList();
        },
        
        // 一键清理货位
        clearShelf(shelf) {
            var that = this;
            uni.showModal({
                title: this.$t('确认清理'),
                content: this.$t('确定要清理货位') + shelf.shelf_unit_code + this.$t('的所有包裹吗？'),
                success: function(res) {
                    if (res.confirm) {
                        that.performClearShelf(shelf.shelf_unit_id);
                    }
                }
            });
        },
        
        // 执行清理货位
        performClearShelf(shelfUnitId) {
            var that = this;
            var data = {
                shelf_unit_id: shelfUnitId,
                token: uni.getStorageSync('token')
            };
            
            uni.showLoading({
                title: this.$t('清理中...')
            });
            
            request.post(`index.php?s=/api/Useropration/clearShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                uni.hideLoading();
                if (res.data.code == 1) {
                    uni.showToast({
                        title: res.data.msg || this.$t('清理成功'),
                        icon: 'success'
                    });
                    that.getShelfUnitList();
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            }).catch((error) => {
                uni.hideLoading();
                uni.showToast({
                    title: this.$t('清理失败'),
                    icon: 'none'
                });
            });
        },
        
        // 绑定用户
        bindUser(shelf) {
            var that = this;
            that.selectedShelf = shelf;
            that.inputUserId = '';
            that.showUserModal = true;
        },
        
        
        // 确认绑定用户
        confirmBindUser() {
            var that = this;
            if (!that.inputUserId || that.inputUserId.trim() === '') {
                uni.showToast({
                    title: that.setting.usercode_mode.is_show == 1 ? that.$t('请输入用户编号') : that.$t('请输入用户ID'),
                    icon: 'none'
                });
                return;
            }
            
            var data = {
                shelf_unit_id: that.selectedShelf.shelf_unit_id,
                user_id: that.inputUserId.trim(),
                token: uni.getStorageSync('token')
            };
            
            uni.showLoading({
                title: this.$t('绑定中...')
            });
            
            request.post(`index.php?s=/api/Useropration/bindShelfUser&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                uni.hideLoading();
                if (res.data.code == 1) {
                    uni.showToast({
                        title: res.data.msg || this.$t('绑定成功'),
                        icon: 'success'
                    });
                    that.closeUserModal();
                    that.getShelfUnitList();
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            }).catch((error) => {
                uni.hideLoading();
                uni.showToast({
                    title: this.$t('绑定失败'),
                    icon: 'none'
                });
            });
        },
        
        // 关闭用户选择弹窗
        closeUserModal() {
            var that = this;
            that.showUserModal = false;
            that.selectedShelf = null;
            that.inputUserId = '';
        },
        
        // 一键清空确认
        clearAllConfirm(shelf) {
            var that = this;
            that.selectedShelfForClear = shelf;
            that.showClearConfirmModal = true;
        },
        
        // 关闭清空确认弹窗
        closeClearConfirmModal() {
            var that = this;
            that.showClearConfirmModal = false;
            that.selectedShelfForClear = null;
        },
        
        // 确认清空货位
        confirmClearAll() {
            var that = this;
            if (!that.selectedShelfForClear) {
                uni.showToast({
                    title: this.$t('请选择要清空的货位'),
                    icon: 'none'
                });
                return;
            }
            
            var data = {
                token: uni.getStorageSync('token'),
                shelf_unit_id: that.selectedShelfForClear.shelf_unit_id
            };
            
            uni.showLoading({
                title: this.$t('清空中...')
            });
            
            request.post(`index.php?s=/api/Useropration/clearShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                uni.hideLoading();
                if (res.data.code == 1) {
                    uni.showToast({
                        title: res.data.data || this.$t('清空成功'),
                        icon: 'success'
                    });
                    that.closeClearConfirmModal();
                    that.getShelfUnitList(); // 刷新货位列表
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            }).catch((error) => {
                uni.hideLoading();
                uni.showToast({
                    title: this.$t('清空失败'),
                    icon: 'none'
                });
            });
        }
    }
};
</script>
<style>
@import './cangkuyuan_shelfmanagement.css';
</style>
