<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_baoguoliebiao_center">
                <view class="baoguo_item2_cont2">
                	<view class="baoguo_item2_cont_l">
                		<view class="">
                			<text>{{ $t('请添加+号添加订单分箱')}}</text>
                		</view>
                		<view>
                			<button @tap="getData" class="addpack">+</button>
                		</view>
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
											<input type="digit"  :placeholder="$t('重量')" :data-index="index" :value="goods.weight" @input="weightFun" />
										</view>
										<view class="yunfeigusuan_item2_cont">
											<button @tap="deleteData(index)" class="addpack">{{ $t('删除')}}</button>
										</view>
                					</view>
                				</uni-collapse-item>
                			</uni-collapse>
                		</view>
                	</view>
                </view>
                <view class="baoguo_btns">
                    <view class="baoguo_btns_posi">
                        <view class="baoguo_btn" @tap="querenfenxiang">{{ $t('确认')}}</view>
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
			setting:uni.getStorageSync('setting'),
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            liebiaos: 0,
            //0是待查验清单，1是打包列表
            //分页
            page: 1,
            ispage: true,
            inpack_id:0,
			index: 0,
            goodslist:[{
            	length:'',
            	width:'',
            	height:'',
            	weight:'',
            }],
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
		that.inpack_id = options.id
    },
    onShow() {
        var that = this;
		that.getfenxiang();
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
		deleteData(e){
			var that = this;
			console.log(e,88999)
			this.goodslist.splice(e,1);
		},
		getfenxiang(a){
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				inpack_id:that.inpack_id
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
		querenfenxiang() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token'),
		        id: that.inpack_id,
		        sonlist: that.goodslist,
		    };
			request.post(`index.php?s=/api/package/addSonInpackItem&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					uni.showToast({
						title: res.data.data
					});
					setTimeout(() => {
						uni.navigateBack({
							delta: 0
						});
					}, 1000);
				} else {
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
			this.goodslist[index].weight = e.detail.value;
		},
		async getData() {
		  try {
			var a = [{
				length:'',
				width:'',
				height:'',
				weight:'',
				}];
			const res = this.goodslist.concat(a);
			this.goodslist = res;
		  } catch (err) {
			console.error(err)
		  }
		},
        //列表
        jianhuolist() {
            var that = this;
            var data = {
                token: uni.getStorageSync('token'),
                page: that.page,
                keyword: that.keyword,
                status: that.type
            };
            request.post(that.urllist + `&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
                    if (that.page > res.data.data.last_page) {
                        that.ispage = false
                    } else {
                        that.arrlist = that.arrlist.concat(res.data.data.data)
                    }
                }
            });
        },
        jumpzuo() {
            uni.navigateBack()
        }
    }
};
</script>
<style>
@import './cangkuyuan_sonorder.css';
</style>
