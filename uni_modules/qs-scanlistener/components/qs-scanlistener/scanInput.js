let main, receiver, filter, _codeQueryTag = false, temp = [], init = false, start = false;
export default {
	initScan() {
		if(init) return
		let _this = this;
		main = plus.android.runtimeMainActivity();
		var IntentFilter = plus.android.importClass('android.content.IntentFilter');
		filter = new IntentFilter();
		var scanAction = uni._qs_scanlistener_action || "android.intent.action.RECEIVE_SCANDATA_BROADCAST";
		var scanLabel = uni._qs_scanlistener_label || "barcode_string";
		console.log('[qs-scanlistener] initScan action=' + scanAction + ' label=' + scanLabel);
		filter.addAction(scanAction);
		receiver = plus.android.implements('io.dcloud.feature.internal.reflect.BroadcastReceiver', {
			onReceive: function(context, intent) {
				plus.android.importClass(intent);
				var action = intent.getAction();
				console.log('[qs-scanlistener] onReceive action=' + action);
				let code = intent.getStringExtra(scanLabel);
				console.log('[qs-scanlistener] onReceive code=' + (code || '(empty)'));
				_this.queryCode(code);
			}
		});
		init = true
	},
	startScan() {
		if(!start) {
			start = true
			main.registerReceiver(receiver, filter);
			console.log('[qs-scanlistener] startScan: receiver registered');
		}
	},
	stopScan() {
		if(start) {
			start = false
			main.unregisterReceiver(receiver);
		}
	},
	install(fn) {
		if(typeof fn == 'function' && !~temp.indexOf(fn)) temp.push(fn)
	},
	uninstall(fn) {
		if(typeof fn == 'function') {
			const index = temp.find(i=>i == fn)
			if(~index) temp.splice(index, 1)
		}
	},
	queryCode: function(code) {
		//防重复
		// if (_codeQueryTag) return false;
		// _codeQueryTag = true;
		// setTimeout(function() {
		// 	_codeQueryTag = false;
		// }, 150);
		if(temp && temp.length) {
			temp[temp.length - 1](code)
		}
		uni.vibrateShort()
		uni.$emit("qs_scanlistener_handle", code);
	}
}
