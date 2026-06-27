<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 130rpx;">
            <view class="cangkuyuan_saomaruku_center">
                <view class="cangkuyuan_saomaruku_item2">
                    <view class="cangkuyuan_saomaruku_item1_cont">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img186.png'"></image>
                            <text>{{ $t('包裹单号') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <input type="text" :placeholder="$t('请输入包裹单号')" @blur="getdanhao" v-model="danhao" />
                            <view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancode">
                                <image :src="imgUrl+'/dzx_img196.png'" ></image>
                                <text>{{ $t('扫码') }}</text>
                            </view>
                        </view>
                    </view>
					
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_shop==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img187.png'"></image>
                            <text>{{ $t('入库仓库') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <text>{{ arrlist && arrlist.storage && arrlist.storage.shop_name }}</text>
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show==0 && keeper.fahuocang && keeper.fahuocang.is_user==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img188.png'"></image>
                            <text>{{ $t('用户ID') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="text" @blur="yonghuidFun" :placeholder="$t('请输入所属用户ID')" :value="yonghuid" />
							<text v-if="userinfo && userinfo.nickName">{{ userinfo.nickName }}</text>
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show==1 && keeper.fahuocang && keeper.fahuocang.is_user==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img188.png'"></image>
					        <text>{{ $t('用户编号') }}</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @blur="userCodeFun"  :placeholder="$t('请输入用户编号')" :value="userCode" />
							<text v-if="userinfo && userinfo.nickName">{{ userinfo.nickName }}</text>
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_usermark==1">
						<view class="cangkuyuan_saomaruku_item1_cont_l">
							<image :src="imgUrl+'/dzx_img188.png'"></image>
							<text>{{ $t('用户唛头') }}</text>
						</view>
						<view @click="toChooseMark">去选择唛头</view>
						<view class="cangkuyuan_saomaruku_item2_r3" style="width: 40%;">
							<input type="text" :placeholder="$t('请输入用户唛头')" v-model="usermark" @blur="searchUserMark"  />
						</view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_shelf==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img189.png'"></image>
                            <text>{{ $t('所在货架') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <input type="text" :placeholder="$t('包裹不在货架上')" v-model="scanCodeMsghuojia" @blur="suozaihuojia" />
                            <view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancodehuojia">
                                <image :src="imgUrl+'/dzx_img196.png'"></image>
                                <text>{{ $t('扫码') }}</text>
                            </view>
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_shelfchoose==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img189.png'"></image>
					        <text>{{ $t('选择货架') }}</text>
					    </view>
					    <picker
						@change="bindShelfChange"
					    :value="sindex" 
					    :range="shelf" 
					    range-key="shelf_name">
					        <view class="baoguo_item2_cont_r">
					            <text>{{ shelf[sindex] && shelf[sindex].shelf_name ? shelf[sindex].shelf_name : $t('请先选择货架') }}</text>
					            <image :src="imgUrl+'/dzx_img25.png'"></image>
					        </view>
					    </picker>
						<picker @change="bindShelfunitChange"
						:value="shindex" 
						:range="shelfunit" 
						range-key="shelf_unit_no">
						    <view class="baoguo_item2_cont_r">
						        <text>{{ shelfunit[shindex] && shelfunit[shindex].shelf_unit_no ? shelfunit[shindex].shelf_unit_no : $t('请先选择货位') }}</text>
						        <image :src="imgUrl+'/dzx_img25.png'"></image>
						    </view>
						</picker>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont" @tap="shangpinpinlei" v-if="keeper.fahuocang && keeper.fahuocang.is_category==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img28.png'"></image>
					        <text>{{ $t('物品品类') }}</text>
					    </view>
					    <view class=".baoguo_item2_cont_r">
					        <text>{{ shangpinnames }}</text>
					        <image :src="imgUrl+'/dzx_img25.png'"  mode="aspectFit" style="width: 20px; height: 13px;"></image>
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.is_hotcategory==1 && keeper.fahuocang && keeper.fahuocang.is_hot==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l" style="width:175px;">
					        <image :src="imgUrl+'/dzx_img28.png'"></image>
					        <text>{{ $t('热门分类') }}</text>
					    </view>
					    <view class=".baoguo_item2_cont_r">
					        <view class="shangpinpinlei_cont_list">
					            <block v-for="(items, index) in shujulister" :key="index">
					                <view
					                    :class="'shangpinpinlei_cont_list_cont ' + (items.is_show ? 'ons' : '')"
					                    @tap="btnson"
					                    :data-name="items.name"
					                    :data-id="items.category_id"
					                    :data-index="index"
					                >
					                    {{ items.name }}
					                </view>
					            </block>
					        </view>
					    </view>
					</view>
					<view class="baoguo_item2_cont2" v-if="userclient.yubao && userclient.yubao.is_goodslist==1">
						<view class="baoguo_item2_cont_l">
							<view class="">
								<image :src="imgUrl + '/dzx_img30.png'"></image>
								<text>{{ $t('物品信息') }}</text>
							</view>
							<view>
								<button @tap="getData" class="addpack">+</button>
							</view>
						</view>
						<view class="baoguo_item2_cont_txttb" >
							<view  class="yunfeigusuan_item2_list" v-for="(goods,index) in goodslist">
								<uni-collapse ref="collapse" v-model="value">
									<uni-collapse-item :title="goods.pinming?goods.pinming:$t('请输入物品名称')" :open="true" :showAnimation="true">
										<view class="yunfeigusuan_item2_cont">
											<input v-if="userclient.goods && userclient.goods.is_barcode==1" type="text" :placeholder="$t('条码')" :data-index="index" :value="goods.barcode" @input="barcodeFun"/>
											<view style="margin-right: 5px;">
												<button @tap="deleteData(index)" class="addpack">-</button>
											</view>
											<view>
												<button @tap="getScanSku(index)" class="othercss cangkuyuan_saomaruku_item2_r1">
													<image :src="imgUrl+'/dzx_img196.png'" ></image>
												</button>
											</view>
										</view>
										<view v-if="userclient.goods && userclient.goods.is_goods_name==1" class="yunfeigusuan_item2_cont">
											<input type="text" :placeholder="$t('品名')" :data-index="index" :value="goods.pinming" @input="pinmingFun" />
											<view>
												<button @tap="jumptosearchgoods(index)" class="cangkuyuan_saomaruku_item2_r1 othercss">
													<image :src="imgUrl+'/searchgoods.png'" ></image>
												</button>
											</view>
										</view>
										<view v-if="userclient.goods && userclient.goods.is_goods_name_en==1" class="yunfeigusuan_item2_cont">
											<input type="text" :placeholder="$t('英文品名')" :data-index="index" :value="goods.goods_name_en" @input="goodsnameenFun" />
										</view>
										<view v-if="userclient.goods && userclient.goods.is_goods_name_jp==1" class="yunfeigusuan_item2_cont">
											<input type="text" :placeholder="$t('日文品名')" :data-index="index" :value="goods.goods_name_jp" @input="goodsnamejpFun" />
										</view>
										<view style="display: flex;">
											<view v-if="userclient.goods && userclient.goods.is_price==1" class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('单价')" :data-index="index" :value="goods.danjia" @input="danjiaFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="number" :placeholder="$t('数量')" :data-index="index" :value="goods.shuliang" @input="shuliangFun" />
											</view>
										</view>
										<view style="display: flex;">
											<view v-if="userclient.goods && userclient.goods.is_gross_weight==1" class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('毛重')" :data-index="index" :value="goods.gross_weight" @input="grossweightFun" />
											</view>
											<view v-if="userclient.goods && userclient.goods.is_net_weight==1" class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('净重')" :data-index="index" :value="goods.net_weight" @input="netweightFun" />
											</view>
										</view>
										<view style="display: flex;">
											<view v-if="userclient.goods && userclient.goods.is_brand==1" class="yunfeigusuan_item2_cont">
												<input type="text" :placeholder="$t('品牌')" :data-index="index" :value="goods.brand" @input="brandFun" />
											</view>
											<view v-if="userclient.goods && userclient.goods.is_spec==1" class="yunfeigusuan_item2_cont">
												<input type="text" :placeholder="$t('规格')" :data-index="index" :value="goods.spec" @input="specFun" />
											</view>
										</view>
										<view v-if="userclient.goods && userclient.goods.is_depth==1" style="display: flex;">
											<view class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('长')" :data-index="index" :value="goods.depth" @input="depthFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('宽')" :data-index="index" :value="goods.width" @input="widthFun" />
											</view>
											<view class="yunfeigusuan_item2_cont">
												<input type="digit" :placeholder="$t('高')" :data-index="index" :value="goods.height" @input="heightFun" />
											</view>
										</view>
									</uni-collapse-item>
								</uni-collapse>
								
							</view>
						</view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_weight==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img190.png'"></image>
                            <text>{{ $t('重量') }}({{weight_mode.unit}})</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="digit" :placeholder="$t('请输入包裹重量') + (weight_mode.unit)" v-model="weight" />
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont2" v-if="keeper.fahuocang && keeper.fahuocang.is_vol==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img191.png'"></image>
                            <text>{{ $t('包裹体积(选填)') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r4">
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('长') }}</view>
                                <input type="digit"  @focus="handleFocus" :placeholder="$t('单位') +':' + setting.size_mode.unit"  v-model="length" />
                            </view>
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('宽') }}</view>
                                <input type="digit"  @focus="handleFocus" :placeholder="$t('单位') + ':' + setting.size_mode.unit" v-model="width" />
                            </view>
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{ $t('高') }}</view>
                                <input type="digit" @focus="handleFocus" :placeholder="$t('单位') + ':' + setting.size_mode.unit" v-model="height" />
                            </view>1
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_remark==1 && arrlist.remark">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img30.png'"></image>
					        <text>{{ $t('用户备注') }}</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3" >
					        <input style="color: red;" type="text"  disabled="true" :value="arrlist.remark" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont2" v-if="keeper.fahuocang && keeper.fahuocang.is_adminremark==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img30.png'"></image>
					        <text>{{ $t('包裹备注') }}</text>
					    </view>
					    <view class="baoguo_item2_cont_txt">
					        <textarea v-model="remark" :placeholder="$t('请输入备注...')" name="" id="" cols="30" rows="10"></textarea>
					    </view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none" v-if="keeper.fahuocang && keeper.fahuocang.is_photo==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img192.png'"></image>
                            <text>{{ $t('拍照上传(双击图片可删除)') }}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r5" >						
                            <view  :data-id="item" :data-index="index" @click="handleImageClick" v-for="(item,index) in imageSrc" :key="index" class="cangkuyuan_saomaruku_item2_r5_img" >
								<image :src="item"></image>
                            </view>

							<view class="cangkuyuan_saomaruku_item2_r5_img" @click="toSelectImage()">
								<image :src="imgUrl+'/dzx_img193.png'"></image>
							</view>
                        </view>
                    </view>
                </view>
                <view class="baoguo_btns">
                    <view class="baoguo_btns_posi">
                        <view class="baoguo_btn baoguo_btn_print" :class="{ 'btn-disabled': submitLoading }" @tap="saomarukugoPrint">{{ $t('打印入库') }}</view>
                        <view class="baoguo_btn" :class="{ 'btn-disabled': submitLoading }" @tap="saomarukugo">{{ $t('确认入库') }}</view>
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
// pages/shouye/shouye_zkc/shouye_zkc.js
const app = getApp();

let request = require('../../../utils/require');
let thPlatformSDK = require('../../../utils/th-platform-sdk');

export default {
    data() {
        return {
			goodslist:[{
				barcode:'',
				pinming:'',
				goods_name_en:'',
				goods_name_jp:'',
				brand:'',
				spec:'',
				gross_weight:'',
				net_weight:'',
				depth:'',
				width:'',
				height:'',
				danjia:'',
				shuliang:1,
				}],
            navH: 0,
			uindex:0,
			shelf:[{'shelf_name':this.$t('请先选择货架')}],
			sindex:0,
			shelf_id:0,
			shelfunit:[{'shelf_unit_no':this.$t('请先选择货位')}],
			shindex:0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            leixing: 0,
			setting:uni.getStorageSync('setting'),
			keeper:uni.getStorageSync('keeper'),
			userclient:'',
			remark: "",
			usermark:"",
			weight_mode:uni.getStorageSync('weight_mode'),
			price_mode:uni.getStorageSync('price_mode'),
            //1是仓库员，2是分拣员，3是打包员
            rukudanhao: '',
            arrlist: {
                storage: {
                    shop_name: '',
					shop_id:0,
                },
				remark:''
            },
            suozaihuojias: '',
			shangpinnames: this.$t('请选择商品品类'),
			shangpinids: '',
            //所在货架
            scanCodeMsghuojia: '',
			class_ids:'',	
            //扫码货架
            huojialist: '',

            zhongliang: '',
            fenjianhuojia: {},
            yonghuid: '',
			userCode:'',
            is_pre: 0, //没有找到
            length: '',
			weight:'',
            width: '',
			height:'',
			admin_remrk:'',
            kuaidiid: '',
            danhao: '',
			imageSrc:[],
			imageIds:[],
			shujulister:[],
			cunruid: [],
			userinfo:"",
			deleteIds:[],
			clickTimer: null, // 用于检测双击
			clickIndex: -1, // 记录上次点击的图片索引
			submitLoading: false, // 防重复提交：确认入库/打印入库请求中为 true
        };
    },
	
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        var that = this;
        that.leixing = options.id
		that.scanCodeMsg = options.scanCode
		that.getshangpinpinlei();
		that.imgUrl = app.globalData.imgUrl;
		console.log(that.imgUrl ,99999);
		if(options.scanCode != '' && options.scanCode !=undefined){
			that.huojiabaoguo(options.scanCode);		
		}
    },
    onShow() {
        var that = this;
		let pages = getCurrentPages();
		let currPage = pages[pages.length-1];
		
		if (currPage.ids) {
		    this.shangpinids = currPage.ids
			//返回商品品类
			this.shangpinnames = currPage.names //返回商品品类
		}
		that.serviceFun();
		// #ifdef MP-WEIXIN
		if (currPage.data && currPage.data.sku_id) {
			that.sku_id = currPage.data.sku_id;
			that.getSkuplus(that.sku_index,that.sku_id);
		}
		if (currPage.data && currPage.data.mark) {
			that.usermark = currPage.data.mark;
			that.searchUserMark();
		}
		// #endif
		// #ifdef H5
		if (currPage && currPage.sku_id) {
			that.sku_id = currPage.data.sku_id
			that.getSkuplus(that.sku_index,that.sku_id);
		}
		if (currPage && currPage.usermark) {
			that.usermark = currPage.usermark;
			that.searchUserMark();
		}
		// #endif
		that.guojiaid = currPage.guojiaid || ''
		that.guojianame = currPage.guojianame || ''
		that.sku_id = '';
		
		// 如果没有用户ID和编号，自动获取货位
		if((!that.yonghuid || that.yonghuid.trim() === '') && (!that.userCode || that.userCode.trim() === '')) {
			that.getShelfUnit('');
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
    onUnload: function () {
	},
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
		handleFocus(e) {
		    if (uni.getSystemInfoSync().platform === 'ios') {
		      setTimeout(() => {
		        e.target.focus()
		      }, 200)
		    }
		},
		searchUserMark(){
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				usermark:that.usermark
			};
			request.post(`index.php?s=/api/user/getUserInfoByUserMark&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					that.userinfo = res.data.data.userinfo;
					that.yonghuid = that.userinfo.user_id;
					that.userCode = that.userinfo.user_code;
				}
			});
		},
		toChooseMark(){
			uni.navigateTo({
				url: '/pages/cangkuyuans/usermarklist/usermark'
			});
		},
		scan(code) {
			var that = this;
			that.danhao = code
			that.rukusaomas(code, { fromPdaLaser: true });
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
		// 处理图片点击：单击预览，双击删除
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
		deleteimg(e){
			var that = this;
			var imglist = that.imageSrc;
			var index = e.currentTarget.dataset.index;
			var deleteid = this.imageIds[index];
			//splice会改变原数组
			var imageIdlist = that.imageIds;
			imglist.splice(index, 1)
			imageIdlist.splice(index, 1)
			this.imageIds = imageIdlist
			var data = {
			    token: uni.getStorageSync('token'),
			    id: that.arrlist.id,
				imageId:deleteid
			}
			request.post(`index.php?s=/api/userOpration/deleteImage&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					
				}
			});
		},
		//扫码
		getScanSku: function (e) {
		    var that = this;
		    uni.scanCode({
		        //扫描API
		        scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
		        success(res) {
					console.log(res,99000)
		            //扫描成功
					that.getSku(e,res.result);
		        }
		    });
		},
		getSkuplus(a,e){
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				barcode:e
			};
			request.post(`index.php?s=/api/page/getbarcode&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					if(res.data.data){
						for (var i = 0; i < that.goodslist.length; i++) {
							if(that.goodslist[i].barcode ==  res.data.data.barcode){
								that.goodslist[i].shuliang = Number(that.goodslist[i].shuliang) + 1;
								that.wupinjiazhi = Number(that.wupinjiazhi) + Number(that.goodslist[i].danjia)
								return;
							}
						}
						this.wupinjiazhi = Number(that.wupinjiazhi) - Number(this.goodslist[a].danjia) * Number(this.goodslist[a].shuliang ) + Number(res.data.data.price)* Number(this.goodslist[a].shuliang )
						this.goodslist[a].barcode = res.data.data.barcode
						this.goodslist[a].pinming = res.data.data.goods_name
						this.goodslist[a].danjia = res.data.data.price
						this.goodslist[a].goods_name_en = res.data.data.goods_name_en
						this.goodslist[a].goods_name_jp = res.data.data.goods_name_jp
						this.goodslist[a].brand = res.data.data.brand
						this.goodslist[a].spec = res.data.data.spec
						this.goodslist[a].gross_weight = res.data.data.gross_weight
						this.goodslist[a].net_weight = res.data.data.net_weight
						this.goodslist[a].depth = res.data.data.depth
						this.goodslist[a].width = res.data.data.width
						this.goodslist[a].height = res.data.data.height
						
					}else{
						this.goodslist[a].barcode = e
					}
					
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		},
		getSku(a,e){
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				barcode:e
			};
			request.post(`index.php?s=/api/page/getbarcode&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					if(res.data.data){
						for (var i = 0; i < that.goodslist.length; i++) {
							if(that.goodslist[i].barcode ==  res.data.data.barcode){
								that.goodslist[i].shuliang = Number(that.goodslist[i].shuliang) + 1;
								that.wupinjiazhi = Number(that.wupinjiazhi) + Number(that.goodslist[i].danjia)
								return;
							}
						}
						console.log(a,9909)
						this.wupinjiazhi = Number(that.wupinjiazhi) - Number(this.goodslist[a].danjia) * Number(this.goodslist[a].shuliang ) + Number(res.data.data.price)* Number(this.goodslist[a].shuliang )
						this.goodslist[a].barcode = res.data.data.barcode
						this.goodslist[a].pinming = res.data.data.goods_name
						this.goodslist[a].danjia = res.data.data.price
						this.goodslist[a].goods_name_en = res.data.data.goods_name_en
						this.goodslist[a].goods_name_jp = res.data.data.goods_name_jp
						this.goodslist[a].brand = res.data.data.brand
						this.goodslist[a].spec = res.data.data.spec
						this.goodslist[a].gross_weight = res.data.data.gross_weight
						this.goodslist[a].net_weight = res.data.data.net_weight
						this.goodslist[a].depth = res.data.data.depth
						this.goodslist[a].width = res.data.data.width
						this.goodslist[a].height = res.data.data.height
						// this.wupinjiazhi =  Number(that.wupinjiazhi) + Number(res.data.data.price)  
					}else{
						this.goodslist[a].barcode = e
					}
					
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		},
		pinmingFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].pinming = e.detail.value;
		},
		goodsnameenFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].goods_name_en = e.detail.value;
		},
		goodsnamejpFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].goods_name_jp = e.detail.value;
		},
		brandFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].brand = e.detail.value;
		},
		specFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].spec = e.detail.value;
		},
		depthFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].depth = e.detail.value;
		},
		widthFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].width = e.detail.value;
		},
		heightFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].height = e.detail.value;
		},
		barcodeFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].barcode = e.detail.value;
		},
		grossweightFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].gross_weight = e.detail.value;
		},
		netweightFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].net_weight = e.detail.value;
		},
		danjiaFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].danjia = e.detail.value;
			this.wupinjiazhi = 0;
			if(index==0){
				this.wupinjiazhi = this.goodslist[index].danjia * this.goodslist[index].shuliang
			}else{
				for (var i = 0; i < index; i++) {
					this.wupinjiazhi += this.goodslist[i].danjia * this.goodslist[i].shuliang
				}
			}
			
		},
		shuliangFun(e){
			var index = e.currentTarget.dataset.index;
			this.goodslist[index].shuliang = e.detail.value;
			this.wupinjiazhi = 0;
			if(index==0){
				this.wupinjiazhi = this.goodslist[index].danjia * this.goodslist[index].shuliang
				
			}else{
				for (var i = 0; i <= index; i++) {
					this.wupinjiazhi = this.wupinjiazhi + this.goodslist[i].danjia * this.goodslist[i].shuliang
					console.log(this.wupinjiazhi,7876545)
				}
			}
		},
		jumptosearchgoods(e){
			var index = e;
			this.sku_index = e,
			uni.navigateTo({
				url: '/pages/cangkuyuans/goodslist/goodslist?search=' + this.goodslist[index].pinming 
			});
		},
		deleteData(e){
			var that = this;
			that.wupinjiazhi = Number(that.wupinjiazhi) - Number(that.goodslist[e].danjia) * Number(that.goodslist[e].shuliang)
			this.goodslist.splice(e,1);
		},
		async getData() {
		  try {
			var a = [{
				barcode:'',
				pinming:'',
				goods_name_en:'',
				goods_name_jp:'',
				brand:'',
				spec:'',
				gross_weight:'',
				net_weight:'',
				depth:'',
				width:'',
				height:'',
				danjia:'',
				shuliang:1
				}];
			const res = this.goodslist.concat(a);
			this.goodslist = res;
		  } catch (err) {
			console.error(err)
		  }
		},
		bindShelfChange(e){
			this.sindex = e.detail.value
			if (this.shelf && this.shelf[this.sindex] && this.shelf[this.sindex].id) {
				this.shelf_id = this.shelf[this.sindex].id;
				this.getshelfunit();
			}
		},
		bindShelfunitChange(e){
			this.shindex = e.detail.value
			if (this.shelfunit && this.shelfunit[this.shindex] && this.shelfunit[this.shindex].shelf_unit_id) {
				this.fenjianhuojia = this.fenjianhuojia || {};
				this.fenjianhuojia.shelf_unit_id = this.shelfunit[this.shindex].shelf_unit_id;
			}
		},
		serviceFun() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            that.keeper = res.data.data.keeper;
					that.userclient = res.data.data.userclient;
					if(that.keeper.fahuocang.is_shelfchoose ==1){
						that.shelflistFun()
					}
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
		shelflistFun() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/warehouse/shelflists&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
					that.shelf = res.data.data.list;
					if(that.shelf.length>0){
						that.shelf_id = that.shelf[0].id;
						that.getshelfunit();
					}
					
		        } else {
		            uni.showToast({
		                title: res.data.msg,
		                icon: 'none'
		            });
		        }
		    });
		},
		getshelfunit() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token'),
				shelf_id: that.shelf_id
		    };
		    request.post(`index.php?s=/api/warehouse/shelfunitlists&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
					that.shelfunit = res.data.data.list;
					// 自动选择第一个货位
					if(that.shelfunit && that.shelfunit.length > 0 && that.shelfunit[0] && that.shelfunit[0].shelf_unit_id) {
						that.shindex = 0;
						that.fenjianhuojia = that.fenjianhuojia || {};
						that.fenjianhuojia.shelf_unit_id = that.shelfunit[0].shelf_unit_id;
					}
		        } else {
		            uni.showToast({
		                title: res.data.msg,
		                icon: 'none'
		            });
		        }
		    });
		},
		//商品品类
		shangpinpinlei() {
		    uni.navigateTo({
		        url: "/pages/cangkuyuans/shangpinpinlei/shangpinpinlei"
		    });
		},
		// 获取货位（独立的函数，可以在任何地方调用）
		getShelfUnit(userIdOrCode) {
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				user_id: userIdOrCode || '',
			};
			
			// 查询用户的专属货位，如果没有则自动分配（即使没有用户ID也会获取货位）
			request.post(`index.php?s=/api/userOpration/getOrAllocateUserShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1 && res.data.data) {
					// 找到或分配了货位
					if (res.data.data.shelf_unit_id) {
						that.fenjianhuojia = that.fenjianhuojia || {};
						that.fenjianhuojia.shelf_unit_id = res.data.data.shelf_unit_id;
					}
					// 安全地访问 shelf 和 shelf_unit 属性
					if (res.data.data.shelf && res.data.data.shelf.shelf_name && 
						res.data.data.shelf_unit && res.data.data.shelf_unit.shelf_unit_no) {
						that.scanCodeMsghuojia = res.data.data.shelf.shelf_name + res.data.data.shelf_unit.shelf_unit_no;
					}
				} else {
					console.log('获取货位失败:', res.data ? res.data.msg : '未知错误');
				}
			}).catch((err) => {
				console.error('获取货位失败:', err);
				// API方法不存在时，静默失败，不阻塞用户操作
			});
		},
        yonghuidFun(e) {
			var that = this;
			var userId = e.detail.value;
			that.yonghuid = userId;
			
			// 调用获取货位的函数
			that.getShelfUnit(userId);
			
			// 如果有用户ID，查询用户信息
			if(userId && userId.trim() !== '') {
				var data = {
					token: uni.getStorageSync('token'),
					user_id: userId,
				};
				request.post(`index.php?s=/api/user/getUserInfoById&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						this.userinfo = res.data.data.userinfo;
					}
				});
			}
			
        },
		userCodeFun(e) {
			var that = this;
			var userCode = e.detail.value;
			that.userCode = userCode;
			
			// 调用获取货位的函数
			that.getShelfUnit(userCode);
			
			// 如果有用户编号，查询用户信息
			if(userCode && userCode.trim() !== '') {
				var data = {
					token: uni.getStorageSync('token'),
					user_id: userCode,
				};
				request.post(`index.php?s=/api/user/getUserInfoByCode&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						this.userinfo = res.data.data.userinfo;
					}
				});
			}
		},
        saomarukugo2() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                id: that.arrlist.id,
                shelf_id: that.fenjianhuojia.shelf_id,
                length: that.length,
                width: that.width,
                height: that.height,
                weight: that.weight
            };
			if(data.shelf_id && that.keeper.is_shelf_force==1){
				uni.showToast({
				    title: this.$t('请先扫描货架'),
				    icon: 'none'
				});
				return;
			}
			if(data.weight=='' && that.keeper.is_weight_force==1){
				uni.showToast({
				    title: this.$t('包裹重量必填'),
				    icon: 'none'
				});
				return;
			}
			if(((data.length == '' && data.width == '' && data.height == '')) && that.keeper.is_vol_force==1){
				uni.showToast({
				    title: this.$t('包裹体积必填'),
				    icon: 'none'
				});
				return;
			}

            if (data.id) {
				request.post(`index.php?s=/api/userOpration/checkUpShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						uni.showToast({
							title: res.data.data
						});
						setTimeout(() => {
							uni.navigateBack({
								delta: 0
							});
						}, 1000);
						console.log(res, 're??');
					} else {
					}
				});     
            } else {
                uni.showToast({
                    title: this.$t('请先扫描包裹'),
                    icon: 'none'
                });
            }
        },

        //分拣包裹
        huojiabaoguo(e) {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                code: e
            };
            request.post(`index.php?s=/api/Useropration/checkPackInStorage&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.zhongliang = res.data.data.weight
					that.zlength = res.data.data.length
					that.zwidth= res.data.data.width
					that.zgao = res.data.data.height
					that.zyonghuid = res.data.data.member_id
					that.zuserCode = res.data.data.user_code
					that.zarrlist = res.data.data
                } else {
                    that.sarrlist =  {}
					that.yonghuid=''
					that.userCode=''
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },

        //分拣货架
        huojialistFun(e) {
            console.log(e, 'e????jianhuo');
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                code: e
            };
            request.post(`index.php?s=/api/Useropration/getShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.huojialist = res.data.data.shelf_unit_code
					that.scanCodeMsghuojia = res.data.data.shelf_unit_code
					that.fenjianhuojia = res.data.data
                    console.log(res.data.data, 're??');
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },
		//获取分类
		getshangpinpinlei() {
		    var that = this;
		    var data = {};
		    request.get(`index.php?s=/api/package/hotcategory&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            this.shujulister= res.data.data
		            console.log(res.data, 're?????');
		        }
		    });
		},

        //所在货架
        suozaihuojia(e) {
            console.log(e, 'e????');
            this.scanCodeMsghuojia=  e.detail.value

            if (e.detail.value != '') {
                this.huojialistFun(e.detail.value);
            }
        },

        jumpzuo() {
            uni.navigateBack()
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
		/** 上传本地图片路径到服务器并加入当前包裹的拍照列表（供 doLaserAutoPhoto 与广播收图共用）
		 *  silent: true 时静默上传，不弹 loading/toast，避免遮罩阻塞 PDA 键盘扫码事件 */
		uploadImagePath(path, silent) {
			var that = this;
			if (!path) return;
			console.log('[uploadImagePath] 开始上传(silent=' + !!silent + '): ' + path);
			if (!silent) uni.showLoading({ title: this.$t('上传中...') });
			uni.uploadFile({
				url: getApp().globalData['url'] + '/index.php?s=/api/upload/image&wxapp_id=' + uni.getStorageSync('web_id') + '&token=' + uni.getStorageSync('token'),
				filePath: path,
				name: 'iFile',
				success: function(res) {
					if (!silent) uni.hideLoading();
					console.log('[uploadImagePath] 上传响应: ' + res.data);
					var data = {};
					try { data = JSON.parse(res.data); } catch (e) {}
					if (data.code == 1 && data.data) {
						that.imageSrc.push(data.data.file_path);
						that.imageIds.push(data.data.file_id);
						console.log('[uploadImagePath] 上传成功: file_path=' + data.data.file_path + ' file_id=' + data.data.file_id);
						if (!silent) uni.showToast({ title: that.$t('拍照已上传'), icon: 'success' });
					} else {
						console.log('[uploadImagePath] 上传失败: ' + (data.msg || ''));
						if (!silent) uni.showToast({ title: data.msg || that.$t('上传失败'), icon: 'none' });
					}
				},
				fail: function(err) {
					if (!silent) uni.hideLoading();
					console.log('[uploadImagePath] 上传异常: ' + JSON.stringify(err));
					if (!silent) uni.showToast({ title: that.$t('上传失败'), icon: 'none' });
				}
			});
		},
		/** PDA 激光扫码时自动拍照：优先广播收图路径，其次 TH-PlatformSDK.acquireImage，否则 plus.camera（仅 APP 生效） */
		doLaserAutoPhoto() {
			var that = this;
			// #ifdef APP-PLUS
			function uploadPath(path) {
				that.uploadImagePath(path);
			}
			if (thPlatformSDK.isAvailable()) {
				thPlatformSDK.captureImage(
					function(res) { uploadPath(res.path); },
					function(err) {
						uni.showToast({ title: (err && err.message) || that.$t('拍照失败'), icon: 'none' });
					}
				);
				return;
			}
			try {
				var cam = plus.camera.getCamera(2);
				var opt = { filename: '_doc/camera/' };
				if (cam.supportedImageResolutions && cam.supportedImageResolutions.length > 0) opt.resolution = cam.supportedImageResolutions[0];
				if (cam.supportedImageFormats && cam.supportedImageFormats.length > 0) opt.format = cam.supportedImageFormats[0];
				cam.captureImage(function(path) {
					uploadPath(path);
				}, function(err) {
					uni.showToast({ title: that.$t('拍照失败') || '拍照失败', icon: 'none' });
				}, opt);
			} catch (e) {
				uni.showToast({ title: that.$t('拍照不可用') || '拍照不可用', icon: 'none' });
			}
			// #endif
		},
		/** 手动点击拍照时调起相机（保留用于非激光扫码场景） */
		openCameraAndUpload() {
			var that = this;
			uni.chooseImage({
				count: 1,
				sourceType: ['camera'],
				success: function(res) {
					if (res.tempFiles && res.tempFiles.length > 0) {
						uni.showLoading({ title: that.$t('上传中...') });
						that.uploadImgFile(res.tempFiles[0], function() {
							uni.hideLoading();
						});
					}
				}
			});
		},
        uploadImgFile(filePath, callback){
			 var that = this;
			 console.log(filePath,77)
			 uni.uploadFile({
					url:app.globalData['url']+"/index.php?s=/api/upload/image&wxapp_id="+ uni.getStorageSync('web_id')+"&token="+uni.getStorageSync('token'),
					filePath: filePath.path,
					name: 'iFile',
					success: response => {
						let res = JSON.parse(response.data);
						if (res.code == 1) {
							that.imageSrc.push(res.data.file_path);
							that.imageIds.push(res.data.file_id);
						}
						console.log(that.imageIds, '--666--res');
						// 调用回调函数
						if(callback && typeof callback === 'function') {
							callback();
						}
					},
					fail: err => {
						console.log('上传失败', err);
						// 调用回调函数
						if(callback && typeof callback === 'function') {
							callback();
						}
					}
			    });
		},
		clearall(){
			this.wupinjiazhi = '',
			this.shangpinbeizhu = '',
			this.imageIds = [],
			this.imageSrc = [],
			this.goodslist = [{
				pinming:'',
				goods_name_en:'',
				goods_name_jp:'',
				brand:'',
				spec:'',
				gross_weight:'',
				net_weight:'',
				depth:'',
				width:'',
				height:'',
				danjia:'',
				shuliang:1,
			}]
			
		},
        //打印入库按钮
        saomarukugoPrint() {
            var that = this;
			if (that.submitLoading) return;
			var ids = [];
			if (this.cunruid.length != 0) {
				for (var i = 0; i < this.cunruid.length; i++) {				
				    ids.push(this.cunruid[i].id);
				}
				that.shangpinids = ids.toString()
			}
			
            if (that.is_pre==0) {
                var data = {
                    token: uni.getStorageSync('token'),
                    express_num: that.danhao,
					user_Code:that.userCode,
                    user_id: that.yonghuid,
                    is_pre: that.is_pre,
					length: that.length,
					width: that.width,
					weight:that.weight,
					height:that.height,
					imageIds:that.imageIds,
					remark:that.remark,
					class_ids: that.shangpinids,
					shop_id:that.arrlist.storage.shop_id,
					shelf_id:that.shelf_id,
					shelf_unit:that.fenjianhuojia.shelf_unit_id,
					usermark:that.usermark,
					goodslist:that.goodslist,
					is_print: 1,
                };
            } else {
                var data = {
                    token: uni.getStorageSync('token'),
					express_num: that.danhao,
                    id: that.arrlist.id,
                    user_id: that.yonghuid,
					user_Code:that.userCode,
                    is_pre: that.is_pre,
					class_ids: that.shangpinids,
					length: that.length,
					width: that.width,
					weight:that.weight,
					height:that.height,
					imageIds:that.imageIds,
					remark:that.remark,
					shelf_id:that.shelf_id,
					shelf_unit:that.fenjianhuojia.shelf_unit_id,
					is_print: 1,
                };
            }
			if(data.express_num==''){
				uni.showToast({
				    title: this.$t('快递单号不能为空'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.user_id==undefined && data.user_Code==undefined && that.keeper.fahuocang.is_user_force==1){
				uni.showToast({
				    title: this.$t('用户ID(编号)必填'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}

			if(data.shelf_unit==undefined && (that.keeper.fahuocang.is_shelf_force==1 || that.keeper.fahuocang.is_shelfchoose_force) ){
				uni.showToast({
				    title: this.$t('请先扫描货架'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.class_ids=='' && that.keeper.fahuocang.is_category_force==1){
				uni.showToast({
				    title: this.$t('请先选择物品品类'), 
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.weight==undefined && that.keeper.fahuocang.is_weight_force==1){
				uni.showToast({
				    title: this.$t('包裹重量必填'), 
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(((data.length ==undefined || data.width ==undefined || data.height ==undefined)) && that.keeper.fahuocang.is_vol_force==1){
				uni.showToast({
				    title: this.$t('请输入长宽高'), 
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}

			if(data.remark==undefined && that.keeper.fahuocang.is_adminremark_force==1){
				uni.showToast({
				    title: this.$t('管理员备注必填'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.imageIds.length==0 && that.keeper.fahuocang.is_photo_force==1){
				uni.showToast({
				    title: this.$t('包裹必须拍照后才能提交'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			that.submitLoading = true;
			uni.showLoading({ title: that.$t('提交中...') || '提交中...', mask: true });
            request.post(`index.php?s=/api/userOpration/inStoragePlus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
					console.log('已入库前');
					that.playmusic(3);
					console.log('已入库后');
					uni.hideLoading();
                    uni.showToast({
                        title: res.data.data
                    });
                    setTimeout(() => {
                        that.is_pre = 0;
						that.danhao = '';
						that.weight = '';
						that.length = '';
						that.width = '';
						that.height = '';
						that.remark = '';
						that.imageSrc = [];
						that.imageIds = [];
						that.shangpinids = '';
						that.shangpinnames = '';
						that.class_ids='';
						that.cunruid = [];
						that.clearall();
						that.shelf_id = 0;
						that.shelf_unit = 0;
						that.scanCodeMsghuojia = '';
						that.fenjianhuojia = {};
						that.shindex = 0;
						that.sindex = 0; // 重置货架选择索引
						that.shelfunit = [{'shelf_unit_no':that.$t('请先选择货位')}]; // 重置货位列表
						that.arrlist = {};
						for (var i = 0; i < that.shujulister.length; i++) {
							that.shujulister[i].is_show = false;
						}
						var shopsetting = uni.getStorageSync("shopsetting");
						if(!shopsetting || shopsetting.mes_status==0){
							that.yonghuid = '';
							that.userCode ='';
							that.userinfo = '';
						}
						that.submitLoading = false;
                    }, 1000);
                    console.log(that.imageSrc,'重置');
					
                } else {
					that.submitLoading = false;
					uni.hideLoading();
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
					that.playmusic(2);
                }
            }).catch(() => {
				that.submitLoading = false;
				uni.hideLoading();
				uni.showToast({ title: that.$t('网络请求失败') || '网络请求失败', icon: 'none' });
			});
        },
        //确认入库按钮
        saomarukugo() {
            var that = this;
			if (that.submitLoading) return;
			var ids = [];
			if (this.cunruid.length != 0) {
				for (var i = 0; i < this.cunruid.length; i++) {				
				    ids.push(this.cunruid[i].id);
				}
				that.shangpinids = ids.toString()
			}
			
            if (that.is_pre==0) {
                var data = {
                    token: uni.getStorageSync('token'),
                    express_num: that.danhao,
					user_Code:that.userCode,
                    user_id: that.yonghuid,
                    is_pre: that.is_pre,
					length: that.length,
					width: that.width,
					weight:that.weight,
					height:that.height,
					imageIds:that.imageIds,
					remark:that.remark,
					class_ids: that.shangpinids,
					shop_id:that.arrlist.storage.shop_id,
					shelf_id:that.shelf_id,
					shelf_unit:that.fenjianhuojia.shelf_unit_id,
					usermark:that.usermark,
					goodslist:that.goodslist,
					is_print: 0,
                };
            } else {
                var data = {
                    token: uni.getStorageSync('token'),
					express_num: that.danhao,
                    id: that.arrlist.id,
                    user_id: that.yonghuid,
					user_Code:that.userCode,
                    is_pre: that.is_pre,
					class_ids: that.shangpinids,
					length: that.length,
					width: that.width,
					weight:that.weight,
					height:that.height,
					imageIds:that.imageIds,
					remark:that.remark,
					shelf_id:that.shelf_id,
					shelf_unit:that.fenjianhuojia.shelf_unit_id,
					is_print: 0,
                };
            }
			if(data.express_num==''){
				uni.showToast({
				    title: this.$t('快递单号不能为空'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.user_id==undefined && data.user_Code==undefined && that.keeper.fahuocang.is_user_force==1){
				uni.showToast({
				    title: this.$t('用户ID(编号)必填'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}

			if(data.shelf_unit==undefined && (that.keeper.fahuocang.is_shelf_force==1 || that.keeper.fahuocang.is_shelfchoose_force) ){
				uni.showToast({
				    title: this.$t('请先扫描货架'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.class_ids=='' && that.keeper.fahuocang.is_category_force==1){
				uni.showToast({
				    title: this.$t('请先选择物品品类'), 
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.weight==undefined && that.keeper.fahuocang.is_weight_force==1){
				uni.showToast({
				    title: this.$t('包裹重量必填'), 
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(((data.length ==undefined || data.width ==undefined || data.height ==undefined)) && that.keeper.fahuocang.is_vol_force==1){
				uni.showToast({
				    title: this.$t('请输入长宽高'), 
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}

			if(data.remark==undefined && that.keeper.fahuocang.is_adminremark_force==1){
				uni.showToast({
				    title: this.$t('管理员备注必填'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			if(data.imageIds.length==0 && that.keeper.fahuocang.is_photo_force==1){
				uni.showToast({
				    title: this.$t('包裹必须拍照后才能提交'),
				    icon: 'none'
				});
				that.playmusic(2);
				return false;
			}
			that.submitLoading = true;
			uni.showLoading({ title: that.$t('提交中...') || '提交中...', mask: true });
            request.post(`index.php?s=/api/userOpration/inStoragePlus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
					console.log('已入库前');
					that.playmusic(3);
					console.log('已入库后');
					uni.hideLoading();
                    uni.showToast({
                        title: res.data.data
                    });
                    setTimeout(() => {
                        that.is_pre = 0;
						that.danhao = '';
						that.weight = '';
						that.length = '';
						that.width = '';
						that.height = '';
						that.remark = '';
						that.imageSrc = [];
						that.imageIds = [];
						that.shangpinids = '';
						that.shangpinnames = '';
						that.class_ids='';
						that.cunruid = [];
						that.clearall();
						that.shelf_id = 0;
						that.shelf_unit = 0;
						that.scanCodeMsghuojia = '';
						that.fenjianhuojia = {};
						that.shindex = 0;
						that.sindex = 0; // 重置货架选择索引
						that.shelfunit = [{'shelf_unit_no':that.$t('请先选择货位')}]; // 重置货位列表
						that.arrlist = {};
						for (var i = 0; i < that.shujulister.length; i++) {
							that.shujulister[i].is_show = false;
						}
						var shopsetting = uni.getStorageSync("shopsetting");
						if(!shopsetting || shopsetting.mes_status==0){
							that.yonghuid = '';
							that.userCode ='';
							that.userinfo = '';
						}
						that.submitLoading = false;
                    }, 1000);
                    console.log(that.imageSrc,'重置');
					
                } else {
					that.submitLoading = false;
					uni.hideLoading();
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
					that.playmusic(2);
                }
            }).catch(() => {
				that.submitLoading = false;
				uni.hideLoading();
				uni.showToast({ title: that.$t('网络请求失败') || '网络请求失败', icon: 'none' });
			});
        },
		//播放音频
		playmusic(status) {
		  const music = uni.createInnerAudioContext(); // 创建音频上下文
		  music.autoplay = true;
		
		  if (status == 1) music.src = "/static/music/chenggong.mp3";
		  if (status == 2) music.src = "/static/music/shibai.mp3";
		  if (status == 3) music.src = "/static/music/yiruku.mp3";
		
		  music.onCanplay(() => { // 确保音频可以播放
		    music.play();
		  });
		
		  // 不要立即置空，可以在播放结束后销毁（可选）
		  music.onEnded(() => {
		    music.destroy(); // 播放结束后销毁
		  });
		},
        //入库扫码
        rukusaomas(e, opts) {
            var that = this;
            var fromPdaLaser = !!(opts && opts.fromPdaLaser);
            var data = {
                token: uni.getStorageSync('token'),
                code: e
            };
            request.post(`index.php?s=/api/userOpration/checkPack&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    that.is_pre = res.data.data.is_pre
					that.arrlist = res.data.data
					that.yonghuid = res.data.data.member_id
					if(res.data.data.user_code){
						that.userCode = res.data.data.user_code
					}
					that.length = res.data.data.length
					that.width = res.data.data.width
					that.height = res.data.data.height
					that.weight = res.data.data.weight
					that.remark = res.data.data.admin_remark
					if(res.data.data.packageimage){
						for (var i = 0; i < res.data.data.packageimage.length; i++) {
							that.imageSrc.push(res.data.data.packageimage[i].filepackage.file_path)
							that.imageIds.push(res.data.data.packageimage[i].filepackage.file_id)
						}
					}
					
					// 扫描包裹成功后，自动获取货位（仅在扫码模式 is_shelf==1 时执行）
					// 优先使用用户编号，如果没有则使用用户ID，如果都没有则传空字符串
					if(that.keeper && that.keeper.fahuocang && that.keeper.fahuocang.is_shelf==1) {
						var userIdOrCode = '';
						if(that.userCode && that.userCode.trim() !== '') {
							userIdOrCode = that.userCode;
						} else if(that.yonghuid && that.yonghuid !== '' && that.yonghuid !== 0) {
							userIdOrCode = that.yonghuid;
						}
						that.getShelfUnit(userIdOrCode);
					}
					
					if(res.data.data.ismorepack && res.data.data.ismorepack==1){
						uni.showModal({
							title:"包裹是否是多箱?",
							cancelText:"单包裹",
							confirmText:"多包裹",
							success: (res) => {
								if (res.confirm) {
									console.log('执行多包裹逻辑');
									that.arrlist.id = "";
									that.is_pre = 0;
								}
							}
						})
					}
				
                }else if (res.data.code == 2) {
					
					console.log(res.data.data,888)
                    that.is_pre= 0
					that.arrlist=res.data.data
					that.yonghuid = ""
                }else {
                    that.is_pre = 0
					that.kuaidiid = res.data.data.express_num
					that.arrlist = {}
					that.yonghuid = ""
                    // uni.showToast({
                    //     title: res.data.msg,
                    //     icon: 'none'
                    // }); 
                }
            });
        },

        getdanhao(e) {
			console.log(e)
            this.danhao = e.detail.value
			console.log(e.currentTarget.dataset,'333333');
            if (e.detail.value != '') {
				 this.rukusaomas(e.detail.value);
            }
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
                    that.rukusaomas(res.result);
                }
            });
        },
        //所在货架扫码
        getScancodehuojia: function (e) {
            var that = this;
            uni.scanCode({
                //扫描API
                scanType: ['qrCode', 'barCode', 'datamatrix', 'pdf417'],
                success(res) {
                    //扫描成功
                    that.huojialistFun(res.result);
                }
            });
        },
		btnson(e) {
		    var that = this;
			var cunruids = that.cunruid;
			var shujulists = that.shujulister;
			if (cunruids.length == 0) {
				shujulists[e.currentTarget.dataset.index].is_show = true;
				 var items = {
					 id: e.currentTarget.dataset.id,
				 };
				that.cunruid = cunruids.concat(items)
				that.shujulister =  shujulists
				console.log(that.cunruid);
			}else{
				for (var i = 0; i < cunruids.length; i++) {
				    if (cunruids[i].id == e.currentTarget.dataset.id) {
				        cunruids.splice(i, 1);
				        shujulists[e.currentTarget.dataset.index].is_show= false;
				        that.cunruid = cunruids
				    } else {
				        var items = {
				            id: e.currentTarget.dataset.id,
				        };
				        that.cunruid = cunruids.concat(items)
				       shujulists[e.currentTarget.dataset.index].is_show = true;
				    }
				}
				console.log(that.cunruid,8976);
			}
			// that.setData({
			//     shujulister: shujulists
			// });
		},
    }
};
</script>
<style>
@import './cangkuyuan_saomaruku.css';
</style>
