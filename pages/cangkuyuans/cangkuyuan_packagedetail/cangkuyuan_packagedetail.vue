<template>
    <view class="indexs">
        <view class="index_center" style="padding-bottom: 130rpx;">
            <view class="cangkuyuan_saomaruku_center">
                <view class="cangkuyuan_saomaruku_item2">
                    <view class="cangkuyuan_saomaruku_item1_cont">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img186.png'"></image>
                            <text>{{$t('包裹单号')}}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <input type="text" :placeholder="$t('请输入包裹单号')" @blur="getdanhao" v-model="danhao" />
                            <view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancode">
                                <image :src="imgUrl+'/dzx_img196.png'" ></image>
                                <text>{{$t('扫码')}}</text>
                            </view>
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_shop==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img187.png'"></image>
                            <text>{{$t('入库仓库')}}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <text>{{ arrlist.storage.shop_name }}</text>
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show!=1 && keeper.fahuocang && keeper.fahuocang.is_user==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img188.png'"></image>
                            <text>{{$t('用户ID')}}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="text" @blur="yonghuidFun" :placeholder="$t('请输入所属用户ID')" :value="yonghuid" />
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.usercode_mode && setting.usercode_mode.is_show!=0 && keeper.fahuocang && keeper.fahuocang.is_user==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img188.png'"></image>
					        <text>{{$t('用户编号')}}</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3">
					        <input type="text" @blur="userCodeFun"  :placeholder="$t('请输入用户编号')" :value="userCode" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_usermark==1">
						<view class="cangkuyuan_saomaruku_item1_cont_l">
							<image :src="imgUrl+'/dzx_img188.png'"></image>
							<text>{{$t('用户唛头')}}</text>
						</view>
						<picker @change="bindPickerChange" 
						:value="uindex" 
						:range="usermarklist" 
						range-key="mark">
						    <view class="baoguo_item2_cont_r">
						        <text>{{ usermarklist[uindex] ? usermarklist[uindex].mark : '' }}</text>
						        <image :src="imgUrl+'/dzx_img25.png'"></image>
						    </view>
						</picker>
						<view class="cangkuyuan_saomaruku_item2_r3" style="width: 30%;">
							<input type="text" :placeholder="$t('请输入用户唛头')" v-model="usermark" />
						</view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_shelf==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img189.png'"></image>
                            <text>{{$t('所在货架')}}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r">
                            <input type="text" :placeholder="$t('包裹不在货架上')" :value="scanCodeMsghuojia" @blur="suozaihuojia" />
                            <view class="cangkuyuan_saomaruku_item2_r1" @tap="getScancodehuojia">
                                <image :src="imgUrl+'/dzx_img196.png'"></image>
                                <text>{{$t('扫码')}}</text>
                            </view>
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_shelfchoose==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img189.png'"></image>
					        <text>{{$t('选择货架')}}</text>
					    </view>
					    <picker
						@change="bindShelfChange"
					    :value="sindex" 
					    :range="shelf" 
					    range-key="shelf_name">
					        <view class="baoguo_item2_cont_r">
					            <text>{{ shelf[sindex] ? shelf[sindex].shelf_name : '' }}</text>
					            <image :src="imgUrl+'/dzx_img25.png'"></image>
					        </view>
					    </picker>
						<picker @change="bindShelfunitChange"
						:value="shindex" 
						:range="shelfunit" 
						range-key="shelf_unit_no">
						    <view class="baoguo_item2_cont_r">
						        <text>{{ shelfunit[shindex] ? shelfunit[shindex].shelf_unit_no : '' }}</text>
						        <image :src="imgUrl+'/dzx_img25.png'"></image>
						    </view>
						</picker>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont" @tap="shangpinpinlei" v-if="keeper.fahuocang && keeper.fahuocang.is_category==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img28.png'"></image>
					        <text>{{$t('物品品类')}}</text>
					    </view>
					    <view class=".baoguo_item2_cont_r">
					        <text>{{ shangpinnames }}</text>
					        <image :src="imgUrl+'/dzx_img25.png'"  mode="aspectFit" style="width: 20px; height: 13px;"></image>
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="setting.is_hotcategory==1 && keeper.fahuocang && keeper.fahuocang.is_hot==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l" style="width:175px;">
					        <image :src="imgUrl+'/dzx_img28.png'"></image>
					        <text>{{$t('热门分类')}}</text>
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
								<text>{{$t('物品信息')}}</text>
							</view>
							<view>
								<button @tap="getData" class="addpack">+</button>
							</view>
						</view>
						<view class="baoguo_item2_cont_txttb" >
							<view  class="yunfeigusuan_item2_list" v-for="(goods,index) in goodslist">
								<uni-collapse ref="collapse" v-model="collapseValue">
									<uni-collapse-item :title="goods.pinming?goods.pinming:$t('请输入物品名称')" open="true" show-animation="true">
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
                            <text>{{$t('重量')}}({{weight_mode.unit}})</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r3">
                            <input type="text" :placeholder="$t('请输入包裹重量')+(weight_mode.unit)" v-model="weight" />
                        </view>
                    </view>
                    <view class="cangkuyuan_saomaruku_item1_cont2" v-if="keeper.fahuocang && keeper.fahuocang.is_vol==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img191.png'"></image>
                            <text>{{$t('包裹体积(选填)')}}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r4">
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{$t('长')}}</view>
                                <input type="text" :placeholder="$t('单位')+':' + setting.size_mode.unit"  v-model="length" />
                            </view>
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{$t('宽')}}</view>
                                <input type="text" :placeholder="$t('单位')+':' + setting.size_mode.unit" v-model="width" />
                            </view>
                            <view class="cangkuyuan_saomaruku_item2_r4_cont">
                                <view class="cangkuyuan_saomaruku_item2_r4_t1">{{$t('高')}}</view>
                                <input type="text" :placeholder="$t('单位')+':' + setting.size_mode.unit" v-model="height" />
                            </view>
                        </view>
                    </view>
					<view class="cangkuyuan_saomaruku_item1_cont" v-if="keeper.fahuocang && keeper.fahuocang.is_remark==1 && arrlist.remark">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img30.png'"></image>
					        <text>{{$t('用户备注')}}</text>
					    </view>
					    <view class="cangkuyuan_saomaruku_item2_r3" >
					        <input type="text"  disabled="true" :value="arrlist.remark" />
					    </view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont2" v-if="keeper.fahuocang && keeper.fahuocang.is_adminremark==1">
					    <view class="cangkuyuan_saomaruku_item1_cont_l">
					        <image :src="imgUrl+'/dzx_img30.png'"></image>
					        <text>{{$t('包裹备注')}}</text>
					    </view>
					    <view class="baoguo_item2_cont_txt">
					        <textarea v-model="remark" :placeholder="$t('请输入备注...')" name="" id="" cols="30" rows="10"></textarea>
					    </view>
					</view>
                    <view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none" v-if="keeper.fahuocang && keeper.fahuocang.is_photo==1">
                        <view class="cangkuyuan_saomaruku_item1_cont_l">
                            <image :src="imgUrl+'/dzx_img192.png'"></image>
                            <text>{{$t('拍照上传(双击图片可删除)')}}</text>
                        </view>
                        <view class="cangkuyuan_saomaruku_item2_r5" >						
                            <view  @click="handleImageClick" :data-id="item" :data-index="index" v-for="(item,index) in imageSrc" :key="index"  class="cangkuyuan_saomaruku_item2_r5_img" >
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
                        <view class="baoguo_btn" v-if="is_verify==0" @tap="heyanpass">{{$t('核验完成')}}</view><view class="baoguo_btn" @tap="saomarukugo">保存</view>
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
			goodslist:[{
				barcode:'',
				pinming:'',
				goods_name:'',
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
			usermarklist:[{'mark':'请先输入用户信息'}],
			shelf:[{'shelf_name':'请先选择货架'}],
			sindex:0,
			shelf_id:0,
			shelfunit:[{'shelf_unit_no':'请先选择货位'}],
			shindex:0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
			setting:uni.getStorageSync('setting'),
			keeper:uni.getStorageSync('keeper') || {
				fahuocang: {},
				shopkeeper: {}
			},
			userclient:{
				yubao: {},
				goods: {}
			},
			remark: "",
			usermark:"",
			weight_mode:uni.getStorageSync('weight_mode'),
			price_mode:uni.getStorageSync('price_mode'),
            //1是仓库员，2是分拣员，3是打包员
            rukudanhao: '',
			optionsid:0,
            arrlist: {
                storage: {
                    shop_name: '',
					shop_id:0,
                },
				remark:''
            },
            suozaihuojias: '',
			shangpinnames: '请选择商品品类',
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
			is_verify:0,
			collapseValue: [],
			clickTimer: null, // 用于检测双击
			clickIndex: -1 // 记录上次点击的图片索引
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
		that.optionsid = options.id
		that.scanCodeMsg = options.scanCode
		that.getshangpinpinlei();
		if(options.scanCode != '' && options.scanCode !=undefined){
			that.huojiabaoguo(options.scanCode);		
		}
		that.baoguoxqFun();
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
		// #endif
		// #ifdef H5
		if (currPage && currPage.sku_id) {
			that.sku_id = currPage.data.sku_id
			that.getSkuplus(that.sku_index,that.sku_id);
		}
		// #endif
		that.guojiaid = currPage.guojiaid || ''
		that.guojianame = currPage.guojianame || ''
		that.sku_id = '';
		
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
		heyanpass(){
			this.is_verify = 1;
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
		//包裹详情
		baoguoxqFun() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token'),
		        id: that.optionsid
		    };
		    request.post(`index.php?s=/api/userOpration/packagedetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
					var detail = res.data.data || {};
					var storage = detail.storage || {};
					var packageimage = detail.packageimage || [];
					var packitem = detail.packitem || [];
		            that.danhao = detail.express_num || ''
					that.userCode = detail.member ? detail.member.user_code : ''
					that.yonghuid = detail.member ? detail.member.user_id : ''
					that.arrlist.storage.shop_id = detail.storage_id || 0
					that.arrlist.storage.shop_name = storage.shop_name || ''
					that.remark = detail.admin_remark || ''
					that.usermark= detail.usermark || ''
					that.length = detail.length || ''
					that.width = detail.width || ''
					that.height = detail.height || ''
					that.weight = detail.weight || ''
					that.arrlist.id = detail.id || 0
					that.arrlist.remark = detail.remark || ''
					that.is_verify = detail.is_verify || 0
					that.imageSrc = [];
					that.imageIds = [];
					for (var i = 0; i < packageimage.length; i++) {
						if (packageimage[i].filepackage) {
							that.imageSrc.push(packageimage[i].filepackage.file_path)
							that.imageIds.push(packageimage[i].filepackage.file_id)
						}
					}
					
					that.goodslist = [{
						barcode:'',
						pinming:'',
						goods_name:'',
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
					}];
					for (var i = 0; i < packitem.length; i++) {
						if(i>=1){
							that.getData();
						}
						that.goodslist[i].barcode = packitem[i].barcode ? packitem[i].barcode : "";
						that.goodslist[i].pinming = packitem[i].goods_name ? packitem[i].goods_name : ""
						that.goodslist[i].danjia = packitem[i].price ? packitem[i].price : ""
						that.goodslist[i].goods_name_en = packitem[i].goods_name_en ? packitem[i].goods_name_en : ""
						that.goodslist[i].goods_name_jp = packitem[i].goods_name_jp ? packitem[i].goods_name_jp : ""
						that.goodslist[i].brand = packitem[i].brand ? packitem[i].brand : ""
						that.goodslist[i].spec = packitem[i].spec ? packitem[i].spec : ""
						that.goodslist[i].gross_weight = packitem[i].gross_weight ? packitem[i].gross_weight : ""
						that.goodslist[i].net_weight = packitem[i].net_weight ? packitem[i].net_weight : ""
						that.goodslist[i].depth = packitem[i].depth ? packitem[i].depth : ""
						that.goodslist[i].width = packitem[i].width ? packitem[i].width : ""
						that.goodslist[i].height = packitem[i].height ? packitem[i].height : ""
						that.shangpinids = packitem[i].cllass_id ? packitem[i].cllass_id : ""
						that.shangpinnames = packitem[i].class_name ? packitem[i].class_name : ""
					}
					console.log(that.goodslist,9999);
		        }
		    });
		}, 
		deleteimg(e){
			console.log(e,99000);
			var that = this;
			var imglist = that.imageSrc;
			var index = e.currentTarget.dataset.index;
			var deleteid = this.imageIds[index];
			//splice会改变原数组
			var imageIdlist = that.imageIds;
			imglist.splice(index, 1)
			imageIdlist.splice(index, 1)
			this.imageIds = imageIdlist
			console.log(this.imageIds,999)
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
						console.log(res.data.data.barcode,999);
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
						console.log(res.data.data.barcode,999);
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
		bindPickerChange(e){
			this.uindex = e.detail.value
			this.usermark = this.usermarklist[this.uindex].mark;
		},
		bindShelfChange(e){
			this.sindex = e.detail.value
			this.shelf_id = this.shelf[this.sindex].id;
			this.getshelfunit();
		},
		bindShelfunitChange(e){
			this.shindex = e.detail.value
			this.fenjianhuojia.shelf_unit_id = this.shelfunit[this.shindex].shelf_unit_id;
		},
		serviceFun() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token')
		    };
		    request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            that.keeper = res.data.data.keeper || { fahuocang: {}, shopkeeper: {} };
					that.userclient = res.data.data.userclient || { yubao: {}, goods: {} };
					if(that.keeper.fahuocang && that.keeper.fahuocang.is_shelfchoose ==1){
						that.shelflistFun()
					}
					console.log(that.setting,98765);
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
					that.shelf = res.data.data.list && res.data.data.list.length ? res.data.data.list : [{'shelf_name':'请先选择货架'}];
					that.shelf_id = that.shelf.length>0?that.shelf[0].id:0;
					that.sindex = 0;
					if(that.shelf_id>0){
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
					that.shelfunit = res.data.data.list && res.data.data.list.length ? res.data.data.list : [{'shelf_unit_no':'请先选择货位'}];
					that.shindex = 0;
					that.fenjianhuojia.shelf_unit_id = that.shelfunit[0] ? that.shelfunit[0].shelf_unit_id : undefined;
					console.log(res.data.data.list,999);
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
        yonghuidFun(e) {
			console.log(this.keeper,6767)
            this.yonghuid = e.detail.value
			//查询下该用户的包裹存在什么货架上
			if(this.keeper.shopkeeper && this.keeper.shopkeeper.is_shelf==1){
				var data = {
				    token: uni.getStorageSync('token'),
				    user_id: this.yonghuid,
				};
				request.post(`index.php?s=/api/userOpration/searchuserShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						uni.showModal({
							title:"用户上一个保存在" + res.data.data.shelf.shelf_name + res.data.data.shelf_unit.shelf_unit_no + ",点击确认后该包裹自动存入相同货架货位，点取消则请重新扫货位",
							success: (ress) => {
								if(ress.confirm) {  
									this.fenjianhuojia.shelf_unit_id  = res.data.data.shelf_unit_id,
									this.scanCodeMsghuojia = res.data.data.shelf.shelf_name + res.data.data.shelf_unit.shelf_unit_no
								} else {  
									console.log('cancel') //点击取消之后执行的代码
								}  
							}
						})
					}
				});
			}
			
			if(this.keeper.fahuocang && this.keeper.fahuocang.is_usermark==1){
				request.post(`index.php?s=/api/userOpration/getusermark&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						this.usermarklist = res.data.data;
						this.usermark = this.usermarklist[this.uindex].mark;
					}
				});
			}
        },
		userCodeFun(e) {
		    this.userCode = e.detail.value
			//查询下该用户的包裹存在什么货架上
			if(this.keeper.shopkeeper && this.keeper.shopkeeper.is_shelf==1){
				var data = {
				    token: uni.getStorageSync('token'),
				    user_id: this.userCode,
				};
				request.post(`index.php?s=/api/userOpration/searchuserShelf&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						uni.showModal({
							title:"用户上一个保存在" + res.data.data.shelf.shelf_name + res.data.data.shelf_unit.shelf_unit_no + ",点击确认后该包裹自动存入相同货架货位，点取消则请重新扫货位",
							success: (ress) => {
								if(ress.confirm) {  
									this.fenjianhuojia.shelf_unit_id  = res.data.data.shelf_unit_id,
									this.scanCodeMsghuojia = res.data.data.shelf.shelf_name + res.data.data.shelf_unit.shelf_unit_no
								} else {  
									console.log('cancel') //点击取消之后执行的代码
								}  
							}
						})
					}
				});
			}
			
			if(this.keeper.fahuocang && this.keeper.fahuocang.is_usermark==1){
				request.post(`index.php?s=/api/userOpration/getusermark&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					if (res.data.code == 1) {
						this.usermarklist = res.data.data;
						this.usermark = this.usermarklist[this.uindex].mark;
					}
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
        uploadImgFile(filePath, callback){
			 var that = this;
			 console.log(filePath,77)
			 uni.uploadFile({
					url:app.globalData['url']+"/index.php?s=/api/upload/image&wxapp_id="+ uni.getStorageSync('web_id')+"&token="+uni.getStorageSync('token'),
					filePath: filePath.path,
					name: 'iFile',
					success: response => {
						let res = JSON.parse(response.data);
						console.log(res,987654)
						if (res.code == 1) {
							that.imageSrc.push(res.data.file_path);
							that.imageIds.push(res.data.file_id);
						}
						console.log(that.imageSrc, '--666--res');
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
        //确认入库按钮
        saomarukugo() {
            var that = this;
			var ids = [];
			if (this.cunruid.length != 0) {
				for (var i = 0; i < this.cunruid.length; i++) {				
				    ids.push(this.cunruid[i].id);
				}
				that.shangpinids = ids.toString()
			}
			var data = {
				token: uni.getStorageSync('token'),
				express_num: that.danhao,
				id: that.arrlist.id,
				goodslist:that.goodslist,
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
				is_verify:that.is_verify
			};
			if(data.express_num==''){
				uni.showToast({
				    title: '快递单号不能为空',
				    icon: 'none'
				});
				return false;
			}
			if(!data.user_id && !data.user_Code && that.keeper.fahuocang && that.keeper.fahuocang.is_user_force==1){
				uni.showToast({
				    title: '用户ID(编号)必填',
				    icon: 'none'
				});
				return false;
			}

			if(!data.shelf_unit && that.keeper.fahuocang && (that.keeper.fahuocang.is_shelf_force==1 || that.keeper.fahuocang.is_shelfchoose_force) ){
				uni.showToast({
				    title: '请先扫描货架',
				    icon: 'none'
				});
				return false;
			}
			if(data.class_ids=='' && that.keeper.fahuocang && that.keeper.fahuocang.is_category_force==1){
				uni.showToast({
				    title: '请先选择物品品类',
				    icon: 'none'
				});
				return false;
			}
			if(!data.weight && that.keeper.fahuocang && that.keeper.fahuocang.is_weight_force==1){
				uni.showToast({
				    title: '包裹重量必填',
				    icon: 'none'
				});
				return false;
			}
			if((!data.length || !data.width || !data.height) && that.keeper.fahuocang && that.keeper.fahuocang.is_vol_force==1){
				uni.showToast({
				    title: '请输入长宽高',
				    icon: 'none'
				});
				return false;
			}

			if(!data.remark && that.keeper.fahuocang && that.keeper.fahuocang.is_adminremark_force==1){
				uni.showToast({
				    title: '管理员备注必填',
				    icon: 'none'
				});
				return false;
			}
			if(data.imageIds.length==0 && that.keeper.fahuocang && that.keeper.fahuocang.is_photo_force==1){
				uni.showToast({
				    title: '包裹必须拍照后才能提交',
				    icon: 'none'
				});
				return false;
			}
            request.post(`index.php?s=/api/userOpration/editPackagePlus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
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
						that.yonghuid = '';
						that.shangpinids = '';
						that.shangpinnames = '';
						that.class_ids='';
						that.is_verify = 0;
						that.cunruid = [];
						that.scanCodeMsghuojia = '';
						
						for (var i = 0; i < that.shujulister.length; i++) {
							that.shujulister[i].is_show = false;
						}
						uni.navigateBack();
                    }, 1000);
					
                } else {
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        },
        //入库扫码
        rukusaomas(e) {
            var that = this;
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
@import './cangkuyuan_packagedetail.css';
</style>
