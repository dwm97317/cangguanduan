<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 120rpx;">
            <view class="dairuku_xgxx">
				<view class="cangkuyuan_baoguodetails_item1">
				    <view class="cangkuyuan_baoguodetails_item1_dis">
				        <image :src="arrlist.member.avatarUrl" mode="aspectFill"></image>
				        <view class="cangkuyuan_baoguodetails_txt">
				            <view class="cangkuyuan_baoguodetails_item1_t1">{{ arrlist.member.nickName }}</view>
				            <view class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=1">
				                {{$t('用户ID')}}：
				                <text>{{ arrlist.member.user_id }}</text>
				            </view>
							<view class="cangkuyuan_baoguodetails_item1_t2" v-if="setting.usercode_mode.is_show !=0">
							    {{$t('用户Code')}}：
							    <text>{{ arrlist.member.user_code }}</text>
							</view>
				        </view>
				    </view>
				</view>
                <view class="dairuku_xgxx_item1">
                    <view class="dairuku_xgxx_item1_title">{{$t('订单信息')}}</view>
                    <view class="dairuku_xgxx_item1_list">
                        <view class="dairuku_xgxx_item1_cont">
                            <view class="dairuku_top_l">
                                <image :src="imgUrl+'/dzx_img26.png'"></image>
                                <text>{{$t('快递单号')}}</text>
                            </view>
                            <view class="dairuku_top_r">
                                <text>{{ arrlist.order_sn}}</text>
                            </view>
                        </view>
                        <view class="dairuku_xgxx_item1_cont">
                            <view class="dairuku_top_l">
                                <image :src="imgUrl+'/dzx_img27.png'"></image>
                                <text>{{$t('国际单号')}}</text>
                            </view>
                            <view class="dairuku_top_r">
                                <input type="text" :placeholder="$t('请输入国际单号')" :value="arrlist.t_order_sn?arrlist.t_order_sn:''" @input="baoguodanhaoFun" />
                            </view>
                        </view>
                    </view>
                </view>

                <view class="dairuku_xgxx_item1">
                    <view class="dairuku_xgxx_item1_title">{{$t('补充订单信息')}}</view>
                    <view class="dairuku_xgxx_item1_list">
						<view class="dairuku_xgxx_item1_cont">
						    <view class="dairuku_top_l">
						        <image :src="imgUrl+'/dzx_img29.png'"></image>
						        <text>{{$t('路线费用')}}</text>
						    </view>
						    <view class="dairuku_top_r">
						        <text>{{price_mode.unit}}</text>
						        <input type="text" style="width: 35%" :placeholder="free==0?arrlist.free:free" value=""  @input="freeFun" />
						    </view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
						    <view class="dairuku_top_l">
						        <image :src="imgUrl+'/dzx_img29.png'"></image>
						        <text>{{$t('附加费')}}</text>
						    </view>
						    <view class="dairuku_top_r">
								<text>{{price_mode.unit}}</text>
						        <input type="text" style="width: 35%" :placeholder="otherfree==0?arrlist.other_free:otherfree" value=""  @input="otherfreeFun" />
						    </view>
						</view>
                        <view class="dairuku_xgxx_item1_cont">
                            <view class="dairuku_top_l">
                                <image :src="imgUrl+'/dzx_img29.png'"></image>
                                <text>{{$t('服务项目费用')}}</text>
                            </view>
                            <view class="dairuku_top_r">
                                <text>{{price_mode.unit}}</text>
                                <input type="text" disabled="true" style="width:35%" :placeholder="packfree==0?arrlist.pack_free:packfree" value="" @input="packfreeFun"/>
                            </view>
                        </view>
						<view class="dairuku_xgxx_item1_cont">
						    <view class="dairuku_top_l">
						        <image :src="imgUrl+'/dzx_img29.png'"></image>
						        <text>{{$t('总费用')}}</text>
						    </view>
						    <view class="dairuku_top_r">
						        <text>{{price_mode.unit}}</text>
						        <input type="text" disabled="true" style="width: 35%" placeholder="0.00" :value="arrlist.total"/>
						    </view>
						</view>
						<view class="yunfeigusuan_item1_title">
						    <view class="yunfeigusuan_item1_l">
						        <image style="width: 40rpx; height: 42rpx" :src="imgUrl+'/dzx_img41.png'"></image>
						        <text>{{$t('耗材使用')}}</text>
						        <view class="yunfeigusuan_item2_t1" v-if="consumableslist.length > 0">
						            ({{$t('已选择')}}{{consumableslist.length}}{{$t('种')}})
						        </view>
						    </view>
							<view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancode">
							    <image :src="imgUrl+'/dzx_img196.png'" ></image>
							    <text>{{ $t('扫码') }}</text>
							</view>
							<view class="cangkuyuan_saomaruku_item2_r1" @tap="addConsumable" style="margin-left: 20rpx;">
							    <text>{{ $t('手动添加') }}</text>
							</view>
						</view>
						<view class="baoguo_item2_cont_txttb" >
							<view v-if="consumableslist.length === 0" class="empty-tip">
					<text>{{ $t('在需要使用耗材时添加，扫码或手动添加') }}</text></view>
							<view  class="yunfeigusuan_item2_list" v-for="(item,index) in consumableslist" :key="item.id">
								<uni-collapse ref="collapse" v-model="value">
									<uni-collapse-item :title="$t('第') + (index+1) + $t('类')" open="true" show-animation="true">
										<view style="display: flex;">
											<view class="yunfeigusuan_item2_cont">
												<input type="text" :placeholder="$t('耗材名称')" :data-index="index" :value="item.name" @input="nameFun"/>
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="text"  :placeholder="$t('数量')" :data-index="index" :value="item.usenum" @input="usenumFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<view @tap="deleteConsumable(index)" class="addpack">{{ $t('删除')}}</view>
											</view>
										</view>
									</uni-collapse-item>
								</uni-collapse>
							</view>
						</view>
						
						<view class="yunfeigusuan_item1_title">
						    <view class="yunfeigusuan_item1_l">
						        <image style="width: 40rpx; height: 42rpx" :src="imgUrl+'/dzx_img41.png'"></image>
						        <text>{{$t('货物尺寸')}}</text>
						        <view class="yunfeigusuan_item2_t1">({{$t('选填输入尺寸')}})</view>
						    </view>
							<view @tap="getData"  class="yunfeigusuan_item2_t1">+</view>
						</view>
						<view class="baoguo_item2_cont_txttb" >
							<view  class="yunfeigusuan_item2_list" v-for="(goods,index) in goodslist">
								<uni-collapse ref="collapse" v-model="value">
									<uni-collapse-item :title="$t('第') + (index+1) + $t('箱')" open="true" show-animation="true">
										<view style="display: flex;">
											<view class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('长')" :data-index="index" :value="goods.length" @input="lengthFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="digit"  :placeholder="$t('宽')" :data-index="index" :value="goods.width" @input="widthFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="digit"  :placeholder="$t('高')" :data-index="index" :value="goods.height" @input="heightFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('重量')" :data-index="index" :value="goods.weight" @input="weightFun"/>
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="digit"  :placeholder="$t('数量')" :data-index="index" :value="goods.num" @input="numFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<view @tap="deleteData(index)" class="addpack">{{ $t('删除')}}</view>
											</view>
										</view>
									</uni-collapse-item>
								</uni-collapse>
							</view>
						</view>
						
                        <view class="baoguo_item2_cont2">
                            <view class="dairuku_top_l">
                                <image :src="imgUrl+'/dzx_img30.png'"></image>
                                <text>{{$t('订单备注')}}</text>
                            </view>
                            <view class="baoguo_item2_cont_txt">
                                <textarea @input="shangpinbeizhuFun" :value="shangpinbeizhu!=''?shangpinbeizhu:arrlist.remark" name="" id="" cols="30" rows="10"></textarea>
                            </view>
                        </view>
						<view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none">
						    <view class="cangkuyuan_saomaruku_item1_cont_l">
						        <image :src="imgUrl+'/dzx_img192.png'"></image>
						        <text>{{$t('拍照上传')}}</text>
						    </view>
						    <view class="cangkuyuan_saomaruku_item2_r5" >
						        <view :data-id="item.id" :data-index="index" @click="handleImageClick"  v-for="(item,index) in imageSrc" :key="index" class="cangkuyuan_saomaruku_item2_r5_img" >
									<image :src="item.file_path"></image>
						        </view>
						
								<view class="cangkuyuan_saomaruku_item2_r5_img" @click="toSelectImage()">
									<image :src="imgUrl+'/dzx_img193.png'"></image>
								</view>
						    </view>
						</view>
						<view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none">
						    <view class="cangkuyuan_saomaruku_item1_cont_l">
						        <image :src="imgUrl+'/dzx_img192.png'"></image>
						        <text>{{$t('重量/体积重实拍图')}}</text>
						    </view>
						    <view class="cangkuyuan_saomaruku_item2_r5" >
						        <view :data-id="item.id" :data-index="index" @click="handleVwImageClick"  v-for="(item,index) in vwimageSrc" :key="index" class="cangkuyuan_saomaruku_item2_r5_img" >
									<image :src="item.file_path"></image>
						        </view>
						
								<view class="cangkuyuan_saomaruku_item2_r5_img" @click="toSelectvwImage()">
									<image :src="imgUrl+'/dzx_img193.png'"></image>
								</view>
						    </view>
						</view>
                    </view>
                </view>
                <view class="baoguo_btns">
                    <view class="baoguo_btns_posi">
                        <view class="baoguo_btn" @tap="tijiao">{{$t('提交保存')}}</view>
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
			price_mode:uni.getStorageSync('price_mode'),
			setting:uni.getStorageSync('setting'),
			shangpinbeizhu:'',
			otherfree: 0.00,
			packfree:0,
			free:0,
            cangkuarray: [],
            index: null,
            baoguodanhao: '',
            //详情
            arrlist: {},
			t_order_sn:'',
            optionsid: '',
			imageSrc:[],
			imageIds:[],
			deleteIds:[],
			vwimageSrc:[],
			vwimageIds:[],
			vwdeleteIds:[],
			goodslist:[{
				length:'',
				width:'',
				height:'',
				weight:'',
				num:1
			}],
			consumableslist:[],
			consumables:[],
			clickTimer: null, // 用于检测双击
			clickIndex: -1, // 记录上次点击的图片索引
			vwClickTimer: null, // 用于检测双击（体积重图片）
			vwClickIndex: -1 // 记录上次点击的图片索引（体积重图片）
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.optionsid = options.id
        that.inpackdetail();
    },
    onShow() {
        var that = this;
        let pages = getCurrentPages();
        let currPage = pages[pages.length - 1];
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
		getconsumableslist() {
		    var that = this;
		    // 检查是否有订单ID
		    if (!that.arrlist || !that.arrlist.id) {
		        console.log('订单信息未准备好，跳过获取耗材列表');
		        return;
		    }
		    
		    var data = {
		        token: uni.getStorageSync('token'),
		        id: that.arrlist.id,
		    };
			request.post(`index.php?s=/api/page/getconsumableslist&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					that.consumables = res.data.data.list || [];
				} else {
					console.log('获取耗材列表失败:', res.data.msg);
					that.consumables = [];
				}
			}).catch(err => {
				console.error('获取耗材列表异常:', err);
				that.consumables = [];
			});     
		},
		//扫码
		getScancode: function (e) {
		    var that = this;
		    uni.scanCode({
		        //扫描API
		        scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
		        success(res) {
		            //扫描成功
		            that.scanCodeMsg = res.result,
					that.danhao = res.result
					console.log(res.result,9988)
		            that.getconsumablesdetail(res.result);
		        }
		    });
		},
		getconsumablesdetail(e){
			var that = this;
			var data = {
			    token: uni.getStorageSync('token'),
				code:e
			};
			request.post(`index.php?s=/api/page/getconsumablesdetail&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					var detail = res.data.data.detail;
					detail['usenum'] = 1;
					
					// 检查是否已存在相同的耗材
					var existingIndex = -1;
					for (var i = 0; i < that.consumableslist.length; i++) {
						if(that.consumableslist[i].id == detail.id){
							existingIndex = i;
							break;
						}
					}
					
					if(existingIndex >= 0){
						// 如果已存在相同耗材，数量+1
						that.consumableslist[existingIndex].usenum += 1;
						uni.showToast({
							title: that.$t('耗材数量已增加'),
							icon: 'success'
						});
					} else {
						// 如果不存在，添加新的耗材
						that.consumableslist.push(detail);
						uni.showToast({
							title: that.$t('耗材添加成功'),
							icon: 'success'
						});
					}
				} else {
					uni.showToast({
						title: res.data.msg || that.$t('扫码失败'),
						icon: 'none'
					});
				}
			}).catch(err => {
				console.error('获取耗材信息失败:', err);
				uni.showToast({
					title: that.$t('网络错误，请重试'),
					icon: 'none'
				});
			});     
		},
		querenfenxiang() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token'),
		        id: that.arrlist.id,
		        sonlist: that.goodslist,
		    };
			request.post(`index.php?s=/api/package/addSonInpackItem&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					uni.showToast({
						title: res.data.data
					});
				}
			});     
		},
		lengthFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].length = e.detail.value;
		},
		widthFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].width = e.detail.value;
		},
		heightFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].height = e.detail.value;
		},
		weightFun(e){
			var index = e.currentTarget.dataset.index;
			console.log(e,999)
			this.goodslist[index].weight = e.detail.value;
		},
		numFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].num = e.detail.value;
		},
		deleteData(e){
			var that = this;
			this.goodslist.splice(e,1);
		},
		
		// 耗材名称输入处理
		nameFun(e){
			var index = e.currentTarget.dataset.index;
			this.consumableslist[index].name = e.detail.value;
		},
		
		// 耗材数量输入处理
		usenumFun(e){
			var index = e.currentTarget.dataset.index;
			var value = parseInt(e.detail.value) || 1;
			if(value < 1) value = 1;
			this.consumableslist[index].usenum = value;
		},
		
		// 删除耗材
		deleteConsumable(index){
			this.consumableslist.splice(index, 1);
		},
		
		// 手动添加耗材
		addConsumable(){
			// 检查是否有可用的耗材列表
			if (!this.consumables || this.consumables.length === 0) {
				uni.showToast({
					title: this.$t('暂无可用耗材，请先添加耗材到系统'),
					icon: 'none'
				});
				return;
			}
			
			// 显示当前耗材使用情况
			const currentCount = this.consumableslist.length;
			const availableCount = this.consumables.length;
			
			if (currentCount > 0) {
				uni.showModal({
					title: this.$t('当前耗材使用情况'),
					content: this.$t('已选择') + currentCount + this.$t('种耗材') + '\n' + this.$t('系统共有') + availableCount + this.$t('种耗材'),
					showCancel: true,
					cancelText: this.$t('查看详情'),
					confirmText: this.$t('继续添加'),
					success: (res) => {
						if (res.confirm) {
							// 显示耗材选择弹窗
							this.showConsumableSelector();
						} else if (res.cancel) {
							// 滚动到耗材列表区域
							this.scrollToConsumables();
						}
					}
				});
			} else {
				// 显示可用耗材信息
				uni.showModal({
					title: this.$t('选择耗材'),
					content: this.$t('系统共有') + availableCount + this.$t('种耗材可供选择'),
					confirmText: this.$t('开始选择'),
					success: (res) => {
						if (res.confirm) {
							// 显示耗材选择弹窗
							this.showConsumableSelector();
						}
					}
				});
			}
		},
		
		// 滚动到耗材列表区域
		scrollToConsumables(){
			// 这里可以实现滚动到耗材列表的逻辑
			uni.showToast({
				title: this.$t('请查看下方耗材列表'),
				icon: 'none'
			});
		},
		
		// 显示耗材选择弹窗
		showConsumableSelector(){
			// 如果耗材数量较少，使用ActionSheet
			if (this.consumables.length <= 10) {
				uni.showActionSheet({
					itemList: this.consumables.map(item => item.name),
					success: (res) => {
						const selectedIndex = res.tapIndex;
						const selectedConsumable = this.consumables[selectedIndex];
						
						// 显示数量输入弹窗
						this.showQuantityInput(selectedConsumable);
					},
					fail: (err) => {
						console.log('用户取消选择');
					}
				});
			} else {
				// 如果耗材数量较多，使用搜索选择
				this.showSearchableConsumableSelector();
			}
		},
		
		// 显示可搜索的耗材选择弹窗
		showSearchableConsumableSelector(){
			// 这里可以实现一个更复杂的搜索选择界面
			// 暂时使用简单的选择方式
			uni.showActionSheet({
				itemList: this.consumables.map(item => item.name),
				success: (res) => {
					const selectedIndex = res.tapIndex;
					const selectedConsumable = this.consumables[selectedIndex];
					
					// 显示数量输入弹窗
					this.showQuantityInput(selectedConsumable);
				},
				fail: (err) => {
					console.log('用户取消选择');
				}
			});
		},
		
		// 显示数量输入弹窗
		showQuantityInput(consumable){
			// 检查是否已存在相同的耗材
			const existingIndex = this.consumableslist.findIndex(item => item.id === consumable.id);
			const currentQuantity = existingIndex >= 0 ? this.consumableslist[existingIndex].usenum : 0;
			
			let title = this.$t('请输入数量');
			let content = '';
			
			if (existingIndex >= 0) {
				title = this.$t('修改数量');
				content = '';
			}
			
			uni.showModal({
				title: title,
				content: content,
				editable: true,
				placeholderText: '1',
				success: (res) => {
					if (res.confirm) {
						const quantity = parseInt(res.content) || 1;
						if (quantity < 1) {
							uni.showToast({
								title: this.$t('数量不能小于1'),
								icon: 'none'
							});
							return;
						}
						
						if (existingIndex >= 0) {
							// 如果已存在相同耗材，更新数量
							this.consumableslist[existingIndex].usenum = quantity;
							uni.showToast({
								title: this.$t('耗材数量已更新'),
								icon: 'success'
							});
						} else {
							// 如果不存在，添加新的耗材
							const newConsumable = {
								...consumable,
								usenum: quantity
							};
							this.consumableslist.push(newConsumable);
							uni.showToast({
								title: this.$t('耗材添加成功'),
								icon: 'success'
							});
						}
					}
				}
			});
		},
		getfenxiang(){
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				inpack_id:that.arrlist.id
			};
			request.post(`index.php?s=/api/package/getInpackItem&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					that.goodslist = res.data.data
					if(that.goodslist.length==0){
						var a = [{
							length:'',
							width:'',
							height:'',
							weight:'',
							num:1
							}];
						const res = this.goodslist.concat(a);
						this.goodslist = res;
					}
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		},
		async getData() {
		  try {
			var a = [{
				length:'',
				width:'',
				height:'',
				weight:'',
				num:1
				}];
			const res = this.goodslist.concat(a);
			this.goodslist = res;
		  } catch (err) {
			console.error(err)
		  }
		},
        inpackdetail() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                id: that.optionsid,
                method: 'edit'
            };
            request.post(`index.php?s=/api/userOpration/loadingpackdetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.arrlist = res.data.data
					that.imageSrc = res.data.data.inpackimage
					that.vwimageSrc = res.data.data.wvimages
					that.getfenxiang();
					// 获取订单详情后，获取耗材列表
					that.getconsumableslist();
                }
            });
        },

        //提交更新
        tijiao() {
            var that = this;
            var data = {           
                t_order_sn: that.t_order_sn!=''?that.t_order_sn:that.arrlist.t_order_sn,  //包裹单号
                remark: that.shangpinbeizhu!=''?that.shangpinbeizhu:that.arrlist.remark,//备注
                token: uni.getStorageSync('token'),//token用户登录凭证
                id: that.optionsid ,//id
				vwimageIds:that.vwimageIds,
				vwdeleteIds:that.vwdeleteIds,
				free:that.free!=0?that.free:that.arrlist.free,
				pack_free:that.packfree!=0?that.packfree:that.arrlist.free,
				other_free:that.otherfree!=0?that.otherfree:that.arrlist.other_free,
				imageIds:that.imageIds,
				deleteIds:that.deleteIds,
				boxes: that.goodslist,
				consumables: that.consumableslist, // 添加耗材数据
            };
			
            request.post(`index.php?s=/api/Useropration/editOrder&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
					that.querenfenxiang();
                    uni.showToast({
                        title: res.data.data
                    });
                    setTimeout(() => {
                        uni.reLaunch({
                        	url:"/pages/cangkuyuan/cangkuyuan"
                        })
                    }, 1000);
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },

        //商品备注
        shangpinbeizhuFun(e) {
            this.shangpinbeizhu = e.detail.value
        },

		//附加费用
		otherfreeFun(e){
            this.otherfree = e.detail.value
			console.log(this.otherfree,77);
        },
		packfreeFun(e){
			this.packfree = e.detail.value
		},
		//总费用
		freeFun(e){
			this.free = e.detail.value
		},
        //包裹单号
        baoguodanhaoFun(e) {
			this.t_order_sn = e.detail.value
        },
        jumpzuo() {
            uni.navigateBack()
        },
		// 获取完整图片URL
		getFullImageUrl(url) {
			if (!url) return '';
			// 处理字符串类型：可能是路径字符串，也可能是对象转字符串
			var path = url;
			if (typeof url === 'object' && url.file_path) {
				path = url.file_path;
			}
			if (!path) return '';
			// 如果已经是完整URL（包含 http:// 或 https://），直接返回
			if (path.indexOf('http://') === 0 || path.indexOf('https://') === 0) {
				return path;
			}
			// 如果路径以 / 开头，需要拼接完整URL
			if (path.indexOf('/') === 0) {
				return app.globalData['url'] + path;
			}
			// 否则也拼接完整URL
			return app.globalData['url'] + '/' + path;
		},
		// 处理图片点击：单击预览，双击删除（普通图片）
		handleImageClick(e) {
			var that = this;
			var index = e.currentTarget.dataset.index;
			
			// 如果点击的是同一张图片，且在300ms内，认为是双击
			if (this.clickIndex === index && this.clickTimer) {
				clearTimeout(this.clickTimer);
				this.clickTimer = null;
				this.clickIndex = -1;
				// 双击删除
				this.deleteimg(e);
				return;
			}
			
			// 单击预览
			this.clickIndex = index;
			if (this.clickTimer) {
				clearTimeout(this.clickTimer);
			}
			this.clickTimer = setTimeout(() => {
				// 单击预览图片 - 转换为完整URL
				var urls = this.imageSrc.map(item => {
					// 兼容对象和字符串两种格式
					var path = typeof item === 'object' ? item.file_path : item;
					return this.getFullImageUrl(path);
				});
				var currentPath = typeof this.imageSrc[index] === 'object' ? this.imageSrc[index].file_path : this.imageSrc[index];
				var current = this.getFullImageUrl(currentPath);
				uni.previewImage({
					urls: urls,
					current: current
				});
				this.clickIndex = -1;
				this.clickTimer = null;
			}, 300);
		},
		// 处理图片点击：单击预览，双击删除（体积重图片）
		handleVwImageClick(e) {
			var that = this;
			var index = e.currentTarget.dataset.index;
			
			// 如果点击的是同一张图片，且在300ms内，认为是双击
			if (this.vwClickIndex === index && this.vwClickTimer) {
				clearTimeout(this.vwClickTimer);
				this.vwClickTimer = null;
				this.vwClickIndex = -1;
				// 双击删除
				this.deletevwimg(e);
				return;
			}
			
			// 单击预览
			this.vwClickIndex = index;
			if (this.vwClickTimer) {
				clearTimeout(this.vwClickTimer);
			}
			this.vwClickTimer = setTimeout(() => {
				// 单击预览图片 - 转换为完整URL
				var urls = this.vwimageSrc.map(item => {
					// 兼容对象和字符串两种格式
					var path = typeof item === 'object' ? item.file_path : item;
					return this.getFullImageUrl(path);
				});
				var currentPath = typeof this.vwimageSrc[index] === 'object' ? this.vwimageSrc[index].file_path : this.vwimageSrc[index];
				var current = this.getFullImageUrl(currentPath);
				uni.previewImage({
					urls: urls,
					current: current
				});
				this.vwClickIndex = -1;
				this.vwClickTimer = null;
			}, 300);
		},
		deleteimg(e){
			var that = this;
			var imglist = that.imageSrc;
			var deletelist = that.deleteIds;
			var index = e.currentTarget.dataset.index;
			var imgid = e.currentTarget.dataset.id;
			//splice会改变原数组
			imglist.splice(index, 1)
			deletelist.push(imgid);
			that.deleteIds = deletelist
		},
		deletevwimg(e){
			var that = this;
			var imglist = that.vwimageSrc;
			var deletelist = that.vwdeleteIds;
			var index = e.currentTarget.dataset.index;
			var imgid = e.currentTarget.dataset.id;
			//splice会改变原数组
			imglist.splice(index, 1)
			deletelist.push(imgid);
			that.vwdeleteIds = deletelist
		},
		toSelectImage(){
			var that = this;
			uni.chooseImage({
					count: 9, // 最多可以选择的图片张数，默认9
					sizeType: ['original', 'compressed'], //original 原图，compressed 压缩图，默认二者都有
					sourceType: ['album', 'camera'], 
					success: function(res) {
						//判断图片格式
						uni.showLoading({
							title:that.$t('上传中...')
						})
						console.log(res)
						// 检查所有图片大小
						for(var i=0;i<res.tempFiles.length;i++){
							if(res.tempFiles[i]['size']>2*1024*1024){
								uni.hideLoading();
								uni.showToast({
									title: that.$t('图片大小不能超过2M'),
									icon: 'none',
									duration: 3000
								});
								return;
							}
						}
						// 上传所有图片
						var uploadCount = 0;
						var totalCount = res.tempFiles.length;
						for(var i=0;i<res.tempFiles.length;i++){
							that.uploadImgFile(res.tempFiles[i], function() {
								uploadCount++;
								if(uploadCount >= totalCount) {
									uni.hideLoading();
								}
							})
						}
						// 如果没有图片需要上传，隐藏loading
						if(totalCount === 0) {
							uni.hideLoading();
						}
					}
				});
		},
		uploadImgFile(filePath, callback){
			 var that = this;
			 uni.uploadFile({
					url:app.globalData['url']+"/index.php?s=/api/upload/image&wxapp_id="+ uni.getStorageSync('web_id')+"&token="+uni.getStorageSync('token'),
					filePath: filePath.path,
					name: 'iFile',
					success: response => {
						let res = JSON.parse(response.data);
						if (res.code == 1) {
							that.imageSrc.push(res.data);
							that.imageIds.push(res.data.file_id);
						}
						console.log(that.imageIds, '--666--res');
						// 调用回调函数
						if(callback && typeof callback === 'function') {
							callback();
						}
					},
					fail: err => {
						console.log('请求失败_______________', err);
						// 调用回调函数
						if(callback && typeof callback === 'function') {
							callback();
						}
					}
			    });
		},
		toSelectvwImage(){
			var that = this;
			uni.chooseImage({
					count: 9, // 最多可以选择的图片张数，默认9
					sizeType: ['original', 'compressed'], //original 原图，compressed 压缩图，默认二者都有
					sourceType: ['album', 'camera'], 
					success: function(res) {
						//判断图片格式
						uni.showLoading({
							title:that.$t('上传中...')
						})
						console.log(res)
						// 检查所有图片大小
						for(var i=0;i<res.tempFiles.length;i++){
							if(res.tempFiles[i]['size']>2*1024*1024){
								uni.hideLoading();
								uni.showToast({
									title: that.$t('图片大小不能超过2M'),
									icon: 'none',
									duration: 3000
								});
								return;
							}
						}
						// 上传所有图片
						var uploadCount = 0;
						var totalCount = res.tempFiles.length;
						for(var i=0;i<res.tempFiles.length;i++){
							that.uploadvwImgFile(res.tempFiles[i], function() {
								uploadCount++;
								if(uploadCount >= totalCount) {
									uni.hideLoading();
								}
							})
						}
						// 如果没有图片需要上传，隐藏loading
						if(totalCount === 0) {
							uni.hideLoading();
						}
					}
				});
		},
        uploadvwImgFile(filePath, callback){
        	 var that = this;
        	 uni.uploadFile({
        			url:app.globalData['url']+"/index.php?s=/api/upload/image&wxapp_id="+ uni.getStorageSync('web_id')+"&token="+uni.getStorageSync('token'),
        			filePath: filePath.path,
        			name: 'iFile',
        			success: response => {
        				let res = JSON.parse(response.data);
        				if (res.code == 1) {
							console.log(that.vwimageSrc,9888)
        					that.vwimageSrc.push(res.data);
        					that.vwimageIds.push(res.data.file_id);
        				}
        				console.log(that.imageIds, '--666--res');
        				// 调用回调函数
        				if(callback && typeof callback === 'function') {
        					callback();
        				}
        			},
        			fail: err => {
        				console.log('请求失败_______________', err);
        				// 调用回调函数
        				if(callback && typeof callback === 'function') {
        					callback();
        				}
        			}
        	    });
        },
    }
};
</script>
<style>
@import './checkorderdetail.css';
</style>
