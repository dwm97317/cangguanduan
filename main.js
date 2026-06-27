import App from './App'

import en from './common/lang/en.json'
import zh from './common/lang/zh.json'
import th from './common/lang/th.json'
import korean from './common/lang/korean.json'
import traditional  from './common/lang/traditional.json'
import vietnamese  from './common/lang/vietnamese.json'
import russian  from './common/lang/russian.json'

const messages = {
	en,zh,th,korean,traditional,vietnamese,russian 
}

let shopsetting = uni.getStorageSync("shopsetting")
let i18nConfig = {
  locale:"zh",
  messages,
};
if(shopsetting != ''){
	let type = 'zh'
	if(shopsetting.lang==0){
		type = 'zh'
	}
	if(shopsetting.lang==1){
		type = 'en'
	}
	if(shopsetting.lang==2){
		type = 'th'
	}
	if(shopsetting.lang==3){
		type = 'korean'
	}
	if(shopsetting.lang==4){
		type = 'traditional'
	}
	if(shopsetting.lang==5){
		type = 'vietnamese'
	}
	if(shopsetting.lang==6){
		type = 'russian'
	}
	i18nConfig.locale = type;
  }

// #ifndef VUE3
import Vue from 'vue'
import VueI18n from 'vue-i18n'
Vue.use(VueI18n)
const i18n = new VueI18n(i18nConfig)
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
    i18n,...App
})

// 配置扫码广播参数
uni._qs_scanlistener_action = 'android.intent.action.RECEIVE_SCANDATA_BROADCAST'; // 默认值
uni._qs_scanlistener_label = 'android.intent.extra.SCAN_BROADCAST_DATA'; // 默认值
console.log(shopsetting,999999)
if(shopsetting != ''){
	uni._qs_scanlistener_action = shopsetting.action;
	uni._qs_scanlistener_label = shopsetting.label;
}
// uni._qs_scanlistener_action = 'android.intent.ACTION_DECODE_DATA'; // 默认值
// uni._qs_scanlistener_label = 'barcode_string'; // 默认值
import uView from '@/uni_modules/uview-ui';
Vue.use(uView)
uni.$u.setConfig({
	config: {
		unit: 'rpx'
	},
	props: {
		radio: {
			size: 15
		}
	}
})

app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import { createI18n } from 'vue-i18n'
const i18n = createI18n(i18nConfig)
export function createApp() {
  const app = createSSRApp(App)
  app.use(i18n)
  return {
    app
  }
}
// #endif