//封装请求函数
const app = getApp();
let httpurl = app.globalData.url; // let timestamp = (new Date()).valueOf();   //获取当前时间戳

function POST(url, data) {
    const promise1 = new Promise((resolve, reject) => {
        //网络请求
        uni.showLoading({
            title: '加载中...'
        });
        uni.request({
            url: httpurl + `${url}`,
            data: data,
            method: 'POST',
            header: {
				platform:"H5"
			},

            success(res) {
                uni.hideLoading({
                    success: (res) => {}
                });

                if (res.data.code == -1) {
                    uni.removeStorageSync('token');
                    uni.removeStorageSync('userInfo');
                    uni.showModal({
                        title: '',
                        content: '您的登录状态已过期，请重新登录！',
                        showCancel: false,
                        confirmText: '去登录',
                        success(res) {
                            if (res.confirm) {
                                console.log('用户点击确定')
                                uni.navigateTo({
                                    url:'/pages/login/login'
                                });
                            }
                        }
                    });
                }

                resolve(res);
            },

            fail(error) {
                uni.showToast({
                    title: '网络似乎开小差了2',
                    icon: 'none',
                    duration: 2000
                });
                reject(error);
            }
        }); // wx.hideLoading();
    });
    return promise1;
} //封装请求函数

function GET(url, data) {
    const promise1 = new Promise((resolve, reject) => {
        //网络请求
        uni.showLoading({
            title: '加载中...'
        });
        uni.request({
            url: httpurl + `${url}`,
            data: data,
            method: 'GET',
            header: {
				platform:"H5"
			},

            success(res) {
                uni.hideLoading({
                    success: (res) => {}
                }); // console.log(res)

                if (res.data.code == -1) {
                    uni.removeStorageSync('token');
                    uni.removeStorageSync('userInfo');
                    uni.showModal({
                        title: '',
                        content: '您的登录状态已过期，请重新登录！',
                        showCancel: false,
                        confirmText: '去登录',

                        success(res) {
                            if (res.confirm) {
                                console.log('用户点击确定')
                                uni.navigateTo({
                                    url:'/pages/login/login'
                                });
                            }
                        }
                    });
                }

                resolve(res);
            },

            fail(error) {
                uni.showToast({
                    title: '网络似乎开小差了',
                    icon: 'none',
                    duration: 2000
                });
                reject(error);
            }
        });
    });
    return promise1;
}

module.exports = {
    post: POST,
    get: GET
};
