<script lang="ts" setup>
	import {
		EZUIKitPlayer
	} from "ezuikit-js";
	import {
		onMounted,
		ref,
		onBeforeUnmount
	} from "vue";

	const props = defineProps<{ importMode?: boolean }>();

	interface IPlayer {
		play: Function;
		stop: Function;
		getOSDTime: Function;
		capturePicture: Function;
		openSound: Function;
		closeSound: Function;
		startSave: Function;
		stopSave: Function;
		startTalk: Function;
		stopTalk: Function;
		fullscreen: Function;
		destroy: Function;
		setWaterMarkFont: Function;
		on: any; // 8.2.0+ 事件监听
	}

	let player: IPlayer;
	const url = ref("ezopen://open.ys7.com/BC7799091/1.hd.live");
	const accessToken = ref("YOUR_ACCESS_TOKEN");
	const staticPath = ref("");
	const domain = ref("https://open.ys7.com");

	const play = () => {
		const playPromise = player.play();
		playPromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const stop = () => {
		const stopPromise = player.stop();
		stopPromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const getOSDTime = () => {
		const getOSDTimePromise = player.getOSDTime();
		getOSDTimePromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const capturePicture = () => {
		const capturePicturePromise = player.capturePicture(
			`${new Date().getTime()}`
		);
		capturePicturePromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const openSound = () => {
		const openSoundPromise = player.openSound();
		openSoundPromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const closeSound = () => {
		const openSoundPromise = player.closeSound();
		openSoundPromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const startSave = () => {
		const startSavePromise = player.startSave(`${new Date().getTime()}`);
		startSavePromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const stopSave = () => {
		const stopSavePromise = player.stopSave();
		stopSavePromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
	};

	const startTalk = () => {
		player.startTalk();
	};

	const stopTalk = () => {
		player.stopTalk();
	};

	const fullscreen = () => {
		player.fullscreen();
	};

	const destroy = () => {
		const destroyPromise = player.destroy();
		destroyPromise.then((data: any) => {
			console.log("promise 获取 数据", data);
		});
		player = null!;
	};

	const setWaterMarkFont=()=>{
		player.setWaterMarkFont({
			fontString: ["watermark"], // 水印文本内容
			startPos: {
				fX: 0.1,
				fY: 0.1
			},
			fontColor: {
				fR: 0, // 红色分量(黑色)
				fG: 0, // 绿色分量(黑色)
				fB: 0, // 蓝色分量(黑色)
				fA: 1, // 透明度(不透明)
			},
			fontSize: {
				nFontWidth: 24,
				nFontHeight: 24,
			},
			fontRotate: {
				fRotateAngle: 0, // 旋转角度
				fFillFullscreen: true, // 平铺整个屏幕
			},
			fontFamily: "Arial", // 字体
			fontNumber: {
				nRowNumber: 4, // 行数
				nColNumber: 4, // 列数
			},
			space: 1, // 行间距
		});
	}

	const init = async () => {
		if (player) {
			destroy();
		}

		const systemInfo = uni.getSystemInfoSync();
		const windowWidth = systemInfo.windowWidth;

		console.group("mounted 组件挂载完毕状态===============》", systemInfo);
		// fetch("https://open.ys7.com/jssdk/ezopen/demo/token")
		//   .then((response) => response.json())
		//   .then((res) => {
		//     var accessToken = res.data.accessToken;
		let PlayerConstructor = EZUIKitPlayer;
		if (props.importMode) {
			try {
				const bundle = await import("ezuikit-js/ezuikit.js");
				PlayerConstructor = bundle.default.EZUIKitPlayer;
			} catch (error) {
				console.error("Failed to load ezuikit.js bundle", error);
				return;
			}
		}

		player = new PlayerConstructor({
			id: "video-container", // 视频容器ID
			accessToken: accessToken.value,
			url: url.value,
			// simple: 极简版; pcLive: pc直播; pcRec: pc回放; mobileLive: 移动端直播; mobileRec: 移动端回放;security: 安防版; voice: 语音版;
			template: "mobileLive",
			plugin: ["talk"], // 加载插件，talk-对讲
			width: windowWidth || 375,
			height: 300,
			dpr: 2,
			// quality: 1, //
			// language: "en", // zh | en
			handleError: (err: any) => {
				console.error("handleError", err);
			},
			staticPath: staticPath.value || undefined,
			// isCloudRecord: true, // 如果是云录制的播放 需要这个值，是必须的, 8.2.0 开始 默认支持
        	scaleMode: 1, // 默认 0 完全填充窗口，会有拉伸 1: 等比适配 2: 等比完全填充窗口, 超出隐藏 @sine 8.2.0
			env: {
				// https://open.ys7.com/help/1772?h=domain
				// domain默认是 https://open.ys7.com, 如果是私有化部署或海外的环境，请配置对应的domain
				// The default domain is https://open.ys7.com If it is a private deployment or overseas (outside of China) environment, please configure the corresponding domain
				domain: domain.value || "https://open.ys7.com",
			},
			// staticPath: "https://openstatic.ys7.com/ezuikit_js/v8.1.9/ezuikit_static",
			// 日志打印设置
			loggerOptions: {
				// player.setLoggerOptions(options)
				level: "INFO", // INFO LOG  WARN  ERROR
				name: "ezuikit",
				showTime: true,
			},
			// 视频流的信息回调类型
			/**
			 * 打开流信息回调，监听 streamInfoCB 事件
			 * 0 : 每次都回调
			 * 1 : 只回调一次
			 * 注意：会影响性能
			 * 默认值 1
			 */
			streamInfoCBType: 1,
			// v8.1.10
			// 自定义清晰度 默认 null, 如果有值 sdk 内部不在进行获取, null 默认使用接口获取的清晰度列表, videoLevelList.length === 0 不展示清晰度控件 sdk 内部不在进行获取, videoLevelList.length > 0 展示控件 sdk 内部不在进行获取
			// videoLevelList: [
			//   { level: 1, name: "标清", streamTypeIn: 2 }, // 需要保证支持子码流 (streamTypeIn=2)
			//   { level: 2, name: "高清", streamTypeIn: 1 },
			// ],
			// videoLevelList: [
			//   { level: -1, name: "标清", streamTypeIn: 2 }, // 8.1.17 开始 当 level 的值小于 0时， 不在向设备发送指令，仅根据 streamTypeIn 切换码流 （请保证 streamTypeIn 对应的码流存在）
			//   { level: -2, name: "高清", streamTypeIn: 1 }, // 8.1.17 开始 当 level 的值小于 0时， 不在向设备发送指令，仅根据 streamTypeIn 切换码流 （请保证 streamTypeIn 对应的码流存在）
			// ]
			handleFirstFrameDisplay:()=>{
				player.setWaterMarkFont({
					fontString: ["watermark"], // 水印文本内容
					startPos: {
						fX: 0.1,
						fY: 0.1
					},
					fontColor: {
						fR: 0, // 红色分量(黑色)
						fG: 0, // 绿色分量(黑色)
						fB: 0, // 蓝色分量(黑色)
						fA: 1, // 透明度(不透明)
					},
					fontSize: {
						nFontWidth: 24,
						nFontHeight: 24,
					},
					fontRotate: {
						fRotateAngle: 0, // 旋转角度
						fFillFullscreen: true, // 平铺整个屏幕
					},
					fontFamily: "Arial", // 字体
					fontNumber: {
						nRowNumber: 4, // 行数
						nColNumber: 4, // 列数
					},
					space: 1, // 行间距
				});
			},
			// 回放列表弹框
			// recListOptions: null,
			// 时间选择器
			// timeOptions: null,
			recordOptions: {
				// 是否开启录制水印， 默认开启
				enabledWatermarkRecord: false,
			},
		});

		player.on(EZUIKitPlayer.EVENTS.videoInfo, (info: any) => {
			console.log("videoinfo", info);
		});

		player.on(EZUIKitPlayer.EVENTS.audioInfo, (info: any) => {
			console.log("audioInfo", info);
		});

		// 首帧渲染成功
		// first frame display
		player.on(EZUIKitPlayer.EVENTS.firstFrameDisplay, () => {
			console.log("firstFrameDisplay ");
		});
		player.on(EZUIKitPlayer.EVENTS.streamInfoCB, (info: any) => {
			console.log("streamInfoCB ", info);
		});
		window.player = player;
		// });
	};

	onMounted(() => {
		if (!props.importMode) init();
	});

	onBeforeUnmount(() => {
		// 组件卸载时销毁播放器，避免内存泄漏
		if (player) {
			player.destroy();
			player = null;
		}
	});
</script>

<template>
	<div class="hello-ezuikit-js">
	<h2>{{ props.importMode ? "ezuikit.js import 示例" : "ezuikit-js 示例" }}</h2>
		<div>
			<div id="video-container" style="width: 100%;height: 300px"></div>
		</div>
		<div>
			<label style="display: block; margin-bottom: 8px">
				url:
				<input v-model="url" type="text" placeholder="请输入播放地址" style="width: 100%" />
			</label>
			<label style="display: block; margin-bottom: 8px">
				accessToken:
				<input v-model="accessToken" type="text" placeholder="请输入 accessToken" style="width: 100%" />
			</label>
			<label style="display: block; margin-bottom: 8px">
				staticPath:
				<input v-model="staticPath" type="text" placeholder="可选，本地静态资源路径" style="width: 100%" />
			</label>
			<label style="display: block; margin-bottom: 8px">
				domain:
				<input v-model="domain" type="text" placeholder="请输入 domain" style="width: 100%" />
			</label>
			<button @click="init">init</button>
		</div>
		<div>
			<button @click="stop">stop</button>
			<button @click="play">play</button>
			<button @click="openSound">openSound</button>
			<button @click="closeSound">closeSound</button>
			<button @click="startSave">startSave</button>
			<button @click="stopSave">stopSave</button>
			<button @click="capturePicture">capturePicture</button>
			<button @click="setWaterMarkFont">setWaterMarkFont</button>
			<button @click="fullscreen">fullscreen</button>
			<button @click="getOSDTime">getOSDTime</button>
			<button @click="startTalk">startTalk</button>
			<button @click="stopTalk">stopTalk</button>
			<button @click="destroy">destroy</button>
		</div>
	</div>
</template>
