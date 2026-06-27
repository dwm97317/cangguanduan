/**
 * Scanner 通过广播方式接收扫描头图像
 * 参考：sdk/Scanner-SDK-20241121(2)/Scanner Development document 20241121.pdf 第 4 节
 *
 * 支持两种方式：
 * 4.1 主动调用：每次扫码后发送 action.scanner_capture_image，再接收 scanner_capture_image_result（带 bitmapBytes）
 * 4.2 自动回传：启动时发送一次 com.ubx.barcode.broadcast_image 配置，之后每次扫码自动在广播里带条码+图片（Android 11+，OS 2024+）
 *
 * 当前实现 4.2 自动回传（一次配置，扫码即带条码+图片路径）
 */

var main = null;
var imageReceiver = null;
var imageReceiverRegistered = false;
var BROADCAST_IMAGE_ACTION = 'com.ubx.scanner_capture_image_result';
var SAVE_IMAGE_DIR = '/storage/emulated/0/imageSave/';

function getMainActivity() {
	// #ifdef APP-PLUS
	if (!main) main = plus.android.runtimeMainActivity();
	return main;
	// #endif
	return null;
}

/**
 * 发送“自动回传图片”配置广播（仅需调用一次）
 * 之后每次扫码会自动在广播里带条码+图片（imageName 对应保存路径为 saveImageDirPath + imageName）
 */
function enableAutoSendImage(callback) {
	// #ifdef APP-PLUS
	try {
		var Intent = plus.android.importClass('android.content.Intent');
		var intentImage = new Intent();
		intentImage.setAction('com.ubx.barcode.broadcast_image');
		intentImage.putExtra('imageAction', BROADCAST_IMAGE_ACTION);
		intentImage.putExtra('enableSendImage', true);
		intentImage.putExtra('enableSendFailedImage', true);
		intentImage.putExtra('outputImageMode', 1); // 1: 保存图片输出路径
		intentImage.putExtra('jpegQuality', 100);
		intentImage.putExtra('outputBounds', true);
		intentImage.putExtra('imageFormat', 1); // 1: jpg
		intentImage.putExtra('saveImageDirPath', SAVE_IMAGE_DIR);
		getMainActivity().sendBroadcast(intentImage);
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] enableAutoSendImage: 已发送配置广播 action=com.ubx.barcode.broadcast_image, imageAction=' + BROADCAST_IMAGE_ACTION + ', saveImageDirPath=' + SAVE_IMAGE_DIR);
		}
		if (callback) callback(true);
	} catch (e) {
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] enableAutoSendImage 异常: ' + (e && e.message ? e.message : String(e)));
		}
		if (callback) callback(false);
	}
	// #endif
	// #ifndef APP-PLUS
	if (callback) callback(false);
	// #endif
}

/**
 * 注册“扫码+图片”广播接收器（4.2 自动回传）
 * 回调：{ barcode, imagePath, imageName, bounds }，imagePath = saveImageDirPath + imageName
 */
function registerImageReceiver(callback) {
	// #ifdef APP-PLUS
	if (imageReceiverRegistered) return true;
	try {
		var IntentFilter = plus.android.importClass('android.content.IntentFilter');
		var filter = new IntentFilter();
		filter.addAction(BROADCAST_IMAGE_ACTION);
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] registerImageReceiver: 准备注册接收器 action=' + BROADCAST_IMAGE_ACTION);
		}
		imageReceiver = plus.android.implements('io.dcloud.feature.internal.reflect.BroadcastReceiver', {
			onReceive: function (context, intent) {
				try {
					plus.android.importClass(intent);
					var action = intent.getAction();
					if (typeof console !== 'undefined' && console.log) {
						console.log('[ScannerBroadcast] onReceive 收到广播 action=' + (action || ''));
					}
					if (action !== BROADCAST_IMAGE_ACTION) return;
					var barcode = intent.getStringExtra('barcode');
					var imageName = intent.getStringExtra('imageName');
					var bounds = intent.getIntArrayExtra('bounds');
					var imagePath = imageName ? (SAVE_IMAGE_DIR + imageName) : null;
					if (!imagePath) {
						try {
							var bmpBytes = intent.getByteArrayExtra('bitmapBytes');
							if (bmpBytes && bmpBytes.length > 1) {
								var ts = Date.now();
								var fileName = 'scan_' + ts + '.jpg';
								var docUrl = plus.io.convertLocalFileSystemURL('_doc/');
								var nativDocDir = docUrl.replace('file://', '');
								var tmpPath = nativDocDir + fileName;
								var File = plus.android.importClass('java.io.File');
								var dir = new File(nativDocDir);
								if (!dir.exists()) dir.mkdirs();
								var FileOutputStream = plus.android.importClass('java.io.FileOutputStream');
								var fos = new FileOutputStream(tmpPath);
								fos.write(bmpBytes);
								fos.flush();
								fos.close();
								imagePath = '_doc/' + fileName;
								console.log('[ScannerBroadcast] onReceive: bitmapBytes 已保存到 ' + imagePath + ' (native: ' + tmpPath + ')');
							}
						} catch (e2) {
							console.log('[ScannerBroadcast] onReceive: bitmapBytes 保存失败 ' + (e2 && e2.message ? e2.message : String(e2)));
						}
					}
					if (typeof console !== 'undefined' && console.log) {
						console.log('[ScannerBroadcast] onReceive 解析结果: barcode=' + (barcode || '') + ' imageName=' + (imageName || '') + ' imagePath=' + (imagePath || '') + ' hasBounds=' + !!bounds);
					}
					if (callback) callback({ barcode: barcode || '', imagePath: imagePath, imageName: imageName || '', bounds: bounds });
				} catch (e) {
					if (typeof console !== 'undefined' && console.log) {
						console.log('[ScannerBroadcast] onReceive 异常: ' + (e && e.message ? e.message : String(e)));
					}
					if (callback) callback({ barcode: '', imagePath: null, error: e && e.message ? e.message : String(e) });
				}
			}
		});
		getMainActivity().registerReceiver(imageReceiver, filter);
		imageReceiverRegistered = true;
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] registerImageReceiver: 已注册成功');
		}
		return true;
	} catch (e) {
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] registerImageReceiver 注册异常: ' + (e && e.message ? e.message : String(e)));
		}
		return false;
	}
	// #endif
	// #ifndef APP-PLUS
	return false;
	// #endif
}

function unregisterImageReceiver() {
	// #ifdef APP-PLUS
	if (!imageReceiverRegistered || !imageReceiver) return;
	try {
		getMainActivity().unregisterReceiver(imageReceiver);
		imageReceiverRegistered = false;
		imageReceiver = null;
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] unregisterImageReceiver: 已注销接收器');
		}
	} catch (e) {
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] unregisterImageReceiver 异常: ' + (e && e.message ? e.message : String(e)));
		}
	}
	// #endif
}

/**
 * 关闭自动发图（发送 enableSendImage=false 广播），用于阻止扫描器持续广播图片
 */
function disableAutoSendImage() {
	// #ifdef APP-PLUS
	try {
		var Intent = plus.android.importClass('android.content.Intent');
		var intentImage = new Intent();
		intentImage.setAction('com.ubx.barcode.broadcast_image');
		intentImage.putExtra('enableSendImage', false);
		intentImage.putExtra('enableSendFailedImage', false);
		getMainActivity().sendBroadcast(intentImage);
		console.log('[ScannerBroadcast] disableAutoSendImage: 已发送禁用广播');
	} catch (e) {
		console.log('[ScannerBroadcast] disableAutoSendImage 异常: ' + (e && e.message ? e.message : String(e)));
	}
	// #endif
}

/**
 * 4.1 主动调用：发送 action.scanner_capture_image，并注册一次接收 scanner_capture_image_result
 */
function requestCaptureImage(successCallback, failCallback) {
	// #ifdef APP-PLUS
	try {
		var Intent = plus.android.importClass('android.content.Intent');
		var intentImage = new Intent('action.scanner_capture_image');
		getMainActivity().sendBroadcast(intentImage);
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] requestCaptureImage: 已发送 action.scanner_capture_image，等待 scanner_capture_image_result');
		}
		var IntentFilter = plus.android.importClass('android.content.IntentFilter');
		var filter = new IntentFilter('scanner_capture_image_result');
		var oneShotReceiver = plus.android.implements('io.dcloud.feature.internal.reflect.BroadcastReceiver', {
			onReceive: function (context, intent) {
				try {
					getMainActivity().unregisterReceiver(oneShotReceiver);
					plus.android.importClass(intent);
					var imageName = intent.getStringExtra('imageName');
					if (typeof console !== 'undefined' && console.log) {
						console.log('[ScannerBroadcast] requestCaptureImage onReceive: imageName=' + (imageName || ''));
					}
					var bmpBytes = intent.getByteArrayExtra('bitmapBytes');
					if (bmpBytes && bmpBytes.length > 1) {
						var ts = Date.now();
						var fileName = 'capture_' + ts + '.jpg';
						var docUrl = plus.io.convertLocalFileSystemURL('_doc/');
						var nativeDocDir = docUrl.replace('file://', '');
						var nativePath = nativeDocDir + fileName;
						var File = plus.android.importClass('java.io.File');
						var dir = new File(nativeDocDir);
						if (!dir.exists()) dir.mkdirs();
						var FileOutputStream = plus.android.importClass('java.io.FileOutputStream');
						var fos = new FileOutputStream(nativePath);
						fos.write(bmpBytes);
						fos.flush();
						fos.close();
						var docPath = '_doc/' + fileName;
						console.log('[ScannerBroadcast] requestCaptureImage 保存到: ' + docPath + ' (native: ' + nativePath + ')');
						if (successCallback) successCallback({ path: docPath });
					} else if (imageName && SAVE_IMAGE_DIR) {
						if (successCallback) successCallback({ path: SAVE_IMAGE_DIR + imageName });
					} else {
						if (failCallback) failCallback({ message: '未收到图片' });
					}
				} catch (e) {
					if (failCallback) failCallback(e && e.message ? e : { message: String(e) });
				}
			}
		});
		getMainActivity().registerReceiver(oneShotReceiver, filter);
	} catch (e) {
		if (typeof console !== 'undefined' && console.log) {
			console.log('[ScannerBroadcast] requestCaptureImage 异常: ' + (e && e.message ? e.message : String(e)));
		}
		if (failCallback) failCallback(e && e.message ? e : { message: String(e) });
	}
	// #endif
	// #ifndef APP-PLUS
	if (failCallback) failCallback({ message: '仅 APP 支持' });
	// #endif
}

module.exports = {
	BROADCAST_IMAGE_ACTION,
	enableAutoSendImage,
	disableAutoSendImage,
	registerImageReceiver,
	unregisterImageReceiver,
	requestCaptureImage,
	getMainActivity
};
