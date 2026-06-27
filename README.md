
#### 框架目录结构
│─common                公共方法存放目录    
│─components            组件存放目录    
├─pages                 业务页面文件存放的目录  /  主包  
│  ├─index  
│  │  └─index.vue       index页面  
│  └─mine  
│     └─mine.vue        mine页面  
├─static                存放应用引用的本地静态资源  注意：静态资源只能存放于此  
├─subPackage            业务页面文件存放的目录 / 分包  
│  ├─static             分包也可以拥有自己独立的static目录，用来对静态资源进行分包  
│  ├─components         该分包下公共组件目录  
│  └─list  
│     └─list.vue        list页面  
├─uni_modules           存放[uView-ui]的插件  
├─unpackage             打包目录  
├─main.js               入口文件  
├─App.vue               配置App全局样式以及监听 应用生命周期  
├─manifest.json         配置应用名称、appid、logo、版本等打包信息  
├─pages.json            配置页面路由等页面类信息  
├─README.md               


#### 关于样式变量
- 全局样式变量文件移步`uni.scss`,注释部分为uni-app内置样式(考虑到包体积暂注释,若项目开发用到可酌情恢复);
- 未注释部分原为uView内置样式,根据UI设计规范进行了样式覆盖;
- 为便于后续界面调整,编写css尽量使用scss变量;
  * 使用方法:
     1. 无需引入,直接使用变量名即可; example:`color:$u-primary`
	 2. 参照uView使用, 用关键字也可控制样式; example:`<u-button type="primary" text="确定"></u-button>` 
  * 改变项目主题色: 替换`uni.scss`文件各变量即可;
  * 全局公共样式:`common.scss` 
  
  
#### 关于小程序分包
- 通过在 `app.json subpackages` 字段声明项目分包结构
- 分包优化: 
```
"optimization" : {
	"subPackages" : true
}
```
- 懒加载优化:
```
 "lazyCodeLoading" : "requiredComponents"
```
- 分包预加载
```
"preloadRule": {
	"subPackage/list/list": {
		"network": "all",
		"packages": ["__APP__"] 
	}
},
```


  


