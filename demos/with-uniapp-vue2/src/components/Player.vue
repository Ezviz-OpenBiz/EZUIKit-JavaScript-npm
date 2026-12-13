<template>
  <div class="ezuikit-js">
    <h2>{{ importMode ? "ezuikit.js import 示例" : "ezuikit-js 示例" }}</h2>
    <div>
      <div id="video-container" style="width: 100%;height: 300px"></div>
    </div>
    <div style="margin-bottom: 12px">
      <label style="display: block; margin-bottom: 8px">url: <input v-model="url" type="text" style="width: 100%" /></label>
      <label style="display: block; margin-bottom: 8px">accessToken: <input v-model="accessToken" type="text" style="width: 100%" /></label>
      <label style="display: block; margin-bottom: 8px">staticPath: <input v-model="staticPath" type="text" style="width: 100%" /></label>
      <label style="display: block">domain: <input v-model="domain" type="text" style="width: 100%" /></label>
    </div>
    <div>
      <button v-on:click="init">init</button>
      <button v-on:click="stop">stop</button>
      <button v-on:click="play">play</button>
      <button v-on:click="openSound">openSound</button>
      <button v-on:click="closeSound">closeSound</button>
      <button v-on:click="startSave">startSave</button>
      <button v-on:click="stopSave">stopSave</button>
      <button v-on:click="capturePicture">capturePicture</button>
      <button v-on:click="fullscreen">fullscreen</button>
      <button v-on:click="getOSDTime">getOSDTime</button>
      <button v-on:click="startTalk">startTalk</button>
      <button v-on:click="stopTalk">stopTalk</button>
      <button v-on:click="destroy">destroy</button>
    </div>
  </div>
</template>

<script>
import { EZUIKitPlayer } from "ezuikit-js";
var player = null;

export default {
  name: "Player",
  props: {
    msg: String,
    importMode: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      url: "ezopen://open.ys7.com/BC7799091/1.hd.live",
      accessToken: "YOUR_ACCESS_TOKEN",
      staticPath: "",
      domain: "https://open.ys7.com",
    };
  },
  mounted() {
    console.group("mounted 组件挂载完毕状态===============》");
  },
  beforeDestroy() {
    // 组件销毁前销毁播放器实例，避免内存泄漏
    if (player) {
      player.destroy();
      player = null;
    }
  },
  methods: {
    async init() {
      if (player) {
        this.destroy();
      }

      const systemInfo = uni.getSystemInfoSync();
      const windowWidth = systemInfo.windowWidth;

      let PlayerConstructor = EZUIKitPlayer;
      if (this.importMode) {
        const bundle = await import("ezuikit-js/ezuikit.js");
        PlayerConstructor = bundle.default.EZUIKitPlayer;
      }

      player = new PlayerConstructor({
        id: "video-container", // 视频容器ID
        accessToken: this.accessToken,
        url: this.url,
        // simple: 极简版; pcLive: pc直播; pcRec: pc回放; mobileLive: 移动端直播; mobileRec: 移动端回放;security: 安防版; voice: 语音版;
        template: "mobileLive",
        plugin: ["talk"], // 加载插件，talk-对讲
        width: windowWidth || 375,
        height: 300,
        audio: false,
        dpr: 2,
        enableSharedArrayBufferGuide: false,
        talkChannelNo: 0,
        useHardDev: true,
        handleError: (error) => {
          console.error("handleError", error);
        },
        // quality: 1, //
        // language: "en", // zh | en
        staticPath: this.staticPath || undefined,
        // isCloudRecord: true, // 如果是云录制的播放 需要这个值，是必须的, 8.2.0 开始 默认支持
        scaleMode: 1, // 默认 0 完全填充窗口，会有拉伸 1: 等比适配 2: 等比完全填充窗口, 超出隐藏 @sine 8.2.0
        env: {
          // https://open.ys7.com/help/1772?h=domain
          // domain默认是 https://open.ys7.com, 如果是私有化部署或海外的环境，请配置对应的domain
          // The default domain is https://open.ys7.com If it is a private deployment or overseas (outside of China) environment, please configure the corresponding domain
          domain: this.domain || "https://open.ys7.com",
        },
        // staticPath:"https://openstatic.ys7.com/ezuikit_js/v8.1.9/ezuikit_static",
        // 日志打印设置
        loggerOptions: {
          // player.setLoggerOptions(options)
          level: "INFO", // INFO LOG  WARN  ERROR
          name: "ezuikit",
          showTime: true,
        },
        showStreamInfo: false,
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
        // ],
        // 回放列表弹框
        // recListOptions: null,
        // 时间选择器
        // timeOptions: null,
        recordOptions: {
          // 是否开启录制水印， 默认开启
          enabledWatermarkRecord: false,
        },
      });

      player.on(EZUIKitPlayer.EVENTS.videoInfo, (info) => {
        console.log("videoinfo", info);
      });

      player.on(EZUIKitPlayer.EVENTS.audioInfo, (info) => {
        console.log("audioInfo", info);
      });

      // 首帧渲染成功
      // first frame display
      player.on(
        EZUIKitPlayer.EVENTS.firstFrameDisplay,
        () => {
          console.log("firstFrameDisplay ");
        }
      );
      player.on(
        EZUIKitPlayer.EVENTS.streamInfoCB,
        (info) => {
          console.log("streamInfoCB ", info);
        }
      );

      window.player = player;
    },
    play() {
      var playPromise = player.play();
      playPromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    stop() {
      var stopPromise = player.stop();
      stopPromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    getOSDTime() {
      var getOSDTimePromise = player.getOSDTime();
      getOSDTimePromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    capturePicture() {
      var capturePicturePromise = player.capturePicture(
        `${new Date().getTime()}`
      );
      capturePicturePromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    openSound() {
      var openSoundPromise = player.openSound();
      openSoundPromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    closeSound() {
      var openSoundPromise = player.closeSound();
      openSoundPromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    startSave() {
      var startSavePromise = player.startSave(`${new Date().getTime()}`);
      startSavePromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    stopSave() {
      var stopSavePromise = player.stopSave();
      stopSavePromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
    },
    startTalk() {
      player.startTalk();
    },
    stopTalk() {
      player.stopTalk();
    },
    fullscreen() {
      player.fullscreen();
    },
    destroy() {
      var destroyPromise = player.destroy();
      destroyPromise.then((data) => {
        console.log("promise 获取 数据", data);
      });
      player = null;
    },
  },
};
</script>
