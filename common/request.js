const app = getApp();
let token = uni.getStorageSync('token')
let baseURL = app.globalData.url; 
export const requestApi = (options) => {
	if (token == '' || token == undefined || token == null) {
		uni.showToast({
			title: '账号已过期，请重新登录',
			icon: 'none',
			complete: function() {
				uni.reLaunch({
					url: '/pages/mine/mine'
				});
			}
		});
	} else {
		let promise = new Promise((resolve, reject) => {
			uni.request({
				url: baseURL + options.url,
				method: options.method || 'GET',
				data: options.data || {},
				dataType: options.dataType || "json",
				header: {
					'Authorization': token,
					'content-type': options.headers['Content-Type'] ||
						'application/x-www-form-urlencoded;charset=UTF-8'
				},
				success: (res) => {
					if (res.data.code == 302) { //用户另一端登录
						uni.showModal({
							title: '提示',
							content: res.data.msg,
							showCancel: false,
							success: function(res) {
								if (res.confirm) {
									uni.reLaunch({
										url: '/pages/login/login'
									});
								}
							}
						});
					} else if (res.data.code == 500) {
						uni.showToast({
							title: res.data.msg,
							icon: 'none',
							mask: true,
							duration: 2000
						});
					} else {
						// uni.showToast({
						// 	title: res.data.code,
						// 	icon: 'none',
						// 	mask: true,
						// 	duration: 2000
						// });
						resolve(res.data);
					}
				},
				fail: (err) => {
					console.log(baseURL + options.url)
					console.log(err)
					reject(err)
				}
			})
		})
		return promise
	}
}
