<template>
    <view class="indexs">
        <view class="index_center">
            <view class="cangkuyuan_qsbaoguo_center" style='margin-top: 20px;'>
                <view class="cangkuyuan_qsbaoguo_item2" >
                    <input type="text" :placeholder="$t('请输入包裹快递单号')" v-model="chenggong" @blur="wenben" />
                </view>
				<view class="direct">
					<view class="cangkuyuan_qsbaoguo_item3">
						<view class="cangkuyuan_qsbaoguo_item3_btn" @tap="querenxiajia">{{ $t('手动下架') }}</view>
					</view>
					<view class="cangkuyuan_qsbaoguo_item4">
						<view class="cangkuyuan_qsbaoguo_item4_btn" @tap="getScancode">
							<image :src="imgUrl+'/dzx_img183.png'"></image>
							<text>{{ $t('扫码出库') }}</text>
						</view>
					</view>
				</view>
				<view class="cangkuyuan_qsbaoguo_item5">
				    <view class="cangkuyuan_qsbaoguo_item3_btn" @tap="settofengxiang">{{ $t('打包完成(封箱)') }}</view>
				</view>
				<view class="cangkuyuan_qsbaoguo_item4">
					<view style="color:#3375ff;">{{ $t('注：双击单号即可切换扫码状态') }}</view>	
				</view>
            </view>
        </view>
		<view class="saomaxiajia_item3">
		    <view class="saomaxiajia_item3_title">
		      <image :src="imgUrl+'/scan_title.png'"></image>
		      <text>{{ $t('包裹信息') }}</text>
			  <view class="remark">{{ $t('重量') }}：{{xinxi.weight}} - {{ $t('包裹数量') }}：{{ xinxi.countpack }} - {{ $t('剩余') }}：{{ xinxi.countnoscanpack }}</view>
		    </view>
		    <view class="saomaxiajia_item3_list" v-for="(item, index) in xinxi.packs" :key="index">
		      <view class="saomaxiajia_item3_cont" >
		        <view class="saomaxiajia_item3_t1" @click="getpackdetail"  :data-id="item.id">
		          {{ item.express_num }}
		        </view>
				<view class="saomaxiajia_item3_t1">
				  {{ item.shelfunititem?(item.shelfunititem.shelfunit?item.shelfunititem.shelfunit.shelf_unit_code:""):"" }}
				</view>
		        <view @click="fndbClick" :data-scan="item.is_scan" :data-expnum="item.express_num" class="saomaxiajia_item3_t1" :style="item.is_scan==2?'color:green':''">
		          <image :src="imgUrl+'/sacn.png'"></image>
		          <text>{{ $t('状态') }}：</text>
		           {{ item.is_scan==1?$t('未扫描'):$t('已扫描') }}
		        </view>
		      </view>
			  <view class="remark" v-if="item.remark">{{ $t('用户备注') }}：{{item.remark}}</view>
			  <view class="remark" v-if="item.admin_remark">{{ $t('管理员备注') }}：{{item.admin_remark}}</view>
		    </view>
			<view class="" v-if="showdetail" class="popup-overlay" @click="closePopup">
				<view class="popup-content" @click.stop>
					<view>
						<text>{{ $t('重量') }}：</text>
						<text>{{ packdetail.weight }}</text>
					</view>
					<view>
						<text>{{ $t('货位') }}：</text>
						<text>{{ packdetail.shelfunititem?packdetail.shelfunititem.shelfunit.shelf_unit_code:'' }}</text>
					</view>
					<view>
						<text>{{ $t('物品') }}：</text>
						<text v-for="(itemy, index) in packdetail.packitem">{{ itemy.class_name }}</text>
					</view>
					<view>
						<text>{{ $t('图片') }}：</text>
						<view class="index_item5_cont_bottom_img" :data-url="packdetail"  @click="previewImage">
						    <view class="index_item5_cont_bottom_imgs"  v-for="(items, index1) in packdetail.packageimage" :key="index1" :data-url="items.filepackage" :data-index="index1" @click="getIndex">
						        <image :src="items.filepackage.file_path" mode="aspectFill"></image>
						    </view>
						</view>
					</view>
					<button @click="closePopup">{{ $t('关闭') }}</button>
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

export default {
    data() {
        return {
            navH: 0,
            gaodu: app.globalData.height,
            gaodutops: app.globalData.top,
			imgUrl:app.globalData.imgUrl,
            baoguozhuangtai: 0,
			showdetail:false,
			packdetail:"",
            //0是签收包裹，1是包裹转移，2是打包封箱
            scanCodeMsg: '',
			jid:'',
            chenggong: '',
            chenggongid: '',
			xinxi:[],
            saomazhuanyilist: {
                id: false
            },
			index: 0,  
			start_time: 0,  
			end_time: 0,  
            huojialist: {
                shelf_unit_no: ''
            },

            //扫码封箱
            saomafengxiangwenben: '',

            saomafengxianglist: '',
            fengxiangs: '',
            saomazhuanyiwenben: '',
            saomazhuanyi: '',
			music:'',
			imgindex:0,
			index1:0,
			artimages:[],
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad(options) {
        var that = this;
        that.jid = options.jid
		that.jianhuoxiangq();
    },
    onShow() {
        var that = this;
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
		settofengxiang(){
			var that = this;
			that.jianhuoxiangq();
			setTimeout(()=>{
			    that.fengxiang();
			},1000)
		},
		fengxiang(){
			var that = this;
			var data = {
			    token: uni.getStorageSync('token'),
				id:that.xinxi.id,
				status:5
			};
			
			if(that.xinxi.is_scan==1){
				uni.showToast({
					icon:'none',
					title:this.$t('包裹未全部扫描出库')
				})
				return;
			}
			uni.showModal({
				title: this.$t('温馨提示'),
				content: this.$t('订单状态将更改为已查验'),
				success(res) {
					if (res.confirm) {
					request.post(`index.php?s=/api/Useropration/changeOrderStatus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
							if (res.data.code == 1) {
								uni.showToast({
									title: res.data.data,
									icon: 'none'
								});
								console.log(that.xinxi.id,988888);
								uni.navigateTo({
								    url: '/pages/cangkuyuans/checkorderdetail/checkorderdetail?id='+ that.xinxi.id
								});
								console.log(that.xinxi.id,988888);
							} else {
								uni.showToast({
									title: res.data.msg,
									icon: 'none'
								});
							}
					})
					}
				}
			})
		},
		previewImage(e){
			var len = e.currentTarget.dataset.url.packageimage.length
			console.log(len,88888)
			var artimages = this.artimages;
			for(var i=0;i< len;i++){
				artimages[i] = e.currentTarget.dataset.url.packageimage[i].filepackage.file_path
			};
			uni.previewImage({
				current:this.imgindex,
				urls:this.artimages
			})
		},
		getIndex(e){
			this.imgindex = e.currentTarget.dataset.index
		},
		closePopup() {
		  this.showdetail = false;
		},
		scan(code) {
			var that = this;
			that.chenggong = code
			that.saomaxiajia(code);
		},
		//详情
		jianhuoxiangq() {
		    var that = this;
		    var data = {
		        token: uni.getStorageSync('token'),
		        id: that.jid
		    };
		    request.post(`index.php?s=/api/userOpration/loadingpackdetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
		        if (res.data.code == 1) {
		            that.xinxi = res.data.data
		        }
		    });
		},
        //确认下架
        querenxiajia: function () {
            var that = this;
            var data = {
                jid : that.jid,
				code: that.chenggong,
                token: uni.getStorageSync('token')
            };
            if (that.chenggong == '') {
                uni.showToast({
                    title: this.$t('请先输入包裹单号'),
                    icon: 'none'
                });
            } else {
                request.post(`index.php?s=/api/userOpration/checkPackScan&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
					console.log(res,978654);
                    if (res.data.code == 1) {
						console.log(res.data.data,88);
						that.renderScan(res.data.data);
						that.chenggong = "";
                    } else {
						console.log(923);
                        uni.showToast({
                            title: res.data.msg,
                            icon: 'none'
                        });
						that.playmusic(2);
                    }
                });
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
                    console.log(res); //输出回调信息

                    that.scanCodeMsg = res.result
                    that.saomaxiajia(res.result); // wx.showToast({
                }
            });
        },
		
        wenben(e) {
            this.chenggong = e.detail.value;
        },
        renderScan(num){
			var pack = this.xinxi.packs;
			pack.forEach((item,index)=>{
				if(item.express_num == num){
					pack[index].is_scan =2;
					this.playmusic(3)
				}
			})
			this.packs = pack;
		},
		renderScanplus(num,status){
			var pack = this.xinxi.packs;
			pack.forEach((item,index)=>{
				if(item.express_num == num){
					if(status==2){
						pack[index].is_scan = 1;
						this.playmusic(1)
					}else{
						pack[index].is_scan = 2;
						this.playmusic(3)
					}
				}
			})
			this.packs=pack;
		},
		//播放音频
		playmusic(status) {
		  const music = uni.createInnerAudioContext(); // 创建音频上下文
		  music.autoplay = true;
		
		  if (status == 1) music.src = "/static/music/chenggong.mp3";
		  if (status == 2) music.src = "/static/music/shibai.mp3";
		  if (status == 3) music.src = "/static/music/yixiajia.mp3";
		
		  music.onCanplay(() => { // 确保音频可以播放
		    music.play();
		  });
		
		  // 不要立即置空，可以在播放结束后销毁（可选）
		  music.onEnded(() => {
		    music.destroy(); // 播放结束后销毁
		  });
		},
        //扫码下架
        saomaxiajia(e) {
            var that = this;
            var data = {
                code: e,
				jid : that.jid,
                token: uni.getStorageSync('token')
            };
			console.log(that.data);
            request.post(`index.php?s=/api/Useropration/checkPackScan&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
                if (res.data.code == 1) {
					that.renderScan(res.data.data);
                } else {
					that.playmusic(2);
                    uni.showToast({
                        title: res.data.msg,
                        icon: 'none'
                    });
                }
            });
        }, 
		getpackdetail(e){
			var that = this;
			var data = {
				id : e.currentTarget.dataset.id,
				token: uni.getStorageSync('token'),
			};
			request.post(`index.php?s=/api/Useropration/packagedetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
			    if (res.data.code == 1) {
					that.showdetail = true;
					that.packdetail = res.data.data
			    }
			});
		},
		fndbClick(e) {
					var that = this;
		            this.index = this.index == 0 ? 1 : this.index + 1;  
		            if (this.index == 1) {
						
		                this.start_time = new Date().getTime();  
		                setTimeout(()=>{  
		                    this.index = this.start_time = this.end_time = 0;  
		                },200)
		            } else if (this.index == 2) {
						var data = {
							express_num : e.currentTarget.dataset.expnum,
							token: uni.getStorageSync('token'),
							scan:e.currentTarget.dataset.scan
						};
		                this.end_time = new Date().getTime();  
		                if (this.end_time - this.start_time < 300) {  
		                    //处理状态切换
							request.post(`index.php?s=/api/Useropration/changeStatus&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
							    if (res.data.code == 1) {
									that.renderScanplus(data.express_num,data.scan);
									that.jianhuoxiangq();
							    } else {
									that.playmusic(2);
							        uni.showToast({
							            title: res.data.msg,
							            icon: 'none'
							        });
							    }
							});
		                }  
		                this.index = this.start_time = this.end_time = 0;  
		            }  
		},
		jumpzuo() {
            uni.navigateBack()
        }
    }
};
</script>
<style>
@import './cangkuyuan_qsbaoguo.css';
</style>
