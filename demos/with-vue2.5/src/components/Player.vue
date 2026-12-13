<template>
  <div class="ezuikit-js">
    <h2>{{ importMode ? "ezuikit.js import 示例" : "ezuikit-js 示例" }}</h2>
    <div>
      <div id="video-container" style="height: 400px"></div>
    </div>
    <div style="margin-bottom: 12px">
        <label style="display: block; margin-bottom: 8px">
          url:
          <input
            v-model="url"
            type="text"
            placeholder="请输入播放地址"
            style="width: 100%"
          />
        </label>
        <label style="display: block; margin-bottom: 8px">
          accessToken:
          <input
            v-model="accessToken"
            type="text"
            placeholder="请输入 accessToken"
            style="width: 100%"
          />
        </label>
        <label style="display: block">
          staticPath:
          <input
            v-model="staticPath"
            type="text"
            placeholder="可选，本地静态资源路径"
            style="width: 100%"
          />
        </label>
        <label style="display: block; margin-top: 8px">
          domain:
          <input
            v-model="domain"
            type="text"
            placeholder="请输入 domain"
            style="width: 100%"
          />
        </label>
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
      accessToken:
        "YOUR_ACCESS_TOKEN",
      url: "ezopen://open.ys7.com/BC7799091/1.hd.live",
      staticPath: '', //"./ezuikit_static" // 可选，本地静态资源路径，如果不设置默认使用线上资源,
      domain: "https://open.ys7.com",
    };
  },
  mounted() {
    if (!this.importMode) this.init();
  },
  beforeDestroy() {
    // 组件销毁前销毁播放器实例，避免内存泄漏
    if (player) {
      player.destroy();
      player = null;
    }
  },
  methods: {
    init() {
      if (player) {
        this.destroy();
      }

      // fetch("https://open.ys7.com/jssdk/ezopen/demo/token")
      //   .then((response) => response.json())
      //   .then((res) => {
      //     var accessToken = res.data.accessToken;
      //   });
      console.warn("init player with url ", this.staticPath);
      const createPlayer = (PlayerConstructor) => {
        player = new PlayerConstructor({
          id: "video-container", // 视频容器ID
          accessToken: this.accessToken,
          url: this.url,
          // simple: 极简版; pcLive: pc直播; pcRec: pc回放; mobileLive: 移动端直播; mobileRec: 移动端回放;security: 安防版; voice: 语音版;
          template: "pcLive",
          height: 400,
          handleError: (error) => {
            console.error("handleError", error);
          },
          // quality: 6, //
          // dpr: 2,
          language: "en", // zh | en
          decoderType: "v3",
          scaleMode: 1, // 默认 0 完全填充窗口，会有拉伸 1: 等比适配 2: 等比完全填充窗口, 超出隐藏 @sine 8.2.0
          env: {
            // https://open.ys7.com/help/1772?h=domain
            // domain默认是 https://open.ys7.com, 如果是私有化部署或海外的环境，请配置对应的domain
            // The default domain is https://open.ys7.com If it is a private deployment or overseas (outside of China) environment, please configure the corresponding domain
            domain: this.domain || "https://open.ys7.com",
          },
          // staticPath:"https://openstatic.ys7.com/ezuikit_js/v8.1.9/ezuikit_static",
          staticPath: this.staticPath || undefined, // "./ezuikit_static", // 如果想使用本地静态资源，请复制根目录下ezuikit_static 到当前目录下， 然后设置该值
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

        console.warn("init player", player);

        // 8.1.x 事件监听
        // player.eventEmitter.on(EZUIKitPlayer.EVENTS.videoInfo, (info) => {
        //   console.warn("eventEmitter videoInfo", info);
        // });
        // 8.2.x 事件监听
        player.on(EZUIKitPlayer.EVENTS.videoInfo, (info) => {
          console.warn("videoInfo", info);
        });

        // 8.1.x 事件监听
        // player.eventEmitter.on(EZUIKitPlayer.EVENTS.audioInfo, (info) => {
        //   console.warn("eventEmitter audioInfo", info);
        // });
        // 8.2.x 事件监听
        player.on(EZUIKitPlayer.EVENTS.audioInfo, (info) => {
          console.warn("audioInfo", info);
        });

        // 首帧渲染成功
        // first frame display
        // 8.1.x 事件监听
        // player.eventEmitter.on(EZUIKitPlayer.EVENTS.firstFrameDisplay, () => {
        //     console.warn("eventEmitter firstFrameDisplay ");
        // });
        // 8.2.x 事件监听
        player.on(EZUIKitPlayer.EVENTS.firstFrameDisplay, () => {
          console.warn("firstFrameDisplay ");
        });

        // 8.1.x 事件监听
        // player.eventEmitter.on(EZUIKitPlayer.EVENTS.streamInfoCB, (info) => {
        //   console.warn("eventEmitter streamInfoCB ", info);
        // });
        // 8.2.x 事件监听
        player.on(EZUIKitPlayer.EVENTS.streamInfoCB, (info) => {
          console.warn("streamInfoCB ", info);
        });

        window.player = player;
      };

      if (this.importMode) {
        import("ezuikit-js/ezuikit.js")
          .then((bundle) => createPlayer(bundle.default.EZUIKitPlayer))
          .catch((error) =>
            console.error("Failed to load ezuikit.js bundle", error)
          );
      } else {
        createPlayer(EZUIKitPlayer);
      }
    },
    play() {
      if(player)
        player.play().then((data) => {
          console.log("play 获取 数据", data);
        });
    },
    stop() {
      if(player)
        player.stop().then((data) => {
          console.log("stop 获取 数据", data);
        });
    },
    getOSDTime() {
      if(player)
      player.getOSDTime().then((data) => {
        console.log("getOSDTime 获取 数据", data);
      });
    },
    capturePicture() {
      if(player)
      player.capturePicture(
        `${new Date().getTime()}`
      ).then((data) => {
        console.log("capturePicture 获取 数据", data);
      });
    },
    openSound() {
      if(player) player.openSound()
    },
    closeSound() {
      if(player) player.closeSound()
    },
    startSave() {
      if(player)
        player.startSave(`${new Date().getTime()}`).then((data) => {
          console.log("startSave 获取 数据", data);
        });
    },
    stopSave() {
      if(player)
        player.stopSave().then((data) => {
          console.log("promise 获取 数据", data);
        });
    },
    startTalk() {
      if(player) player.startTalk();
    },
    stopTalk() {
      if(player) player.stopTalk();
    },
    fullscreen() {
      if(player) player.fullscreen(); // 8.2.0 新增, 老版本使用 fullScreen()
    },
    destroy() {
      if(player) {
        player.destroy().then((data) => {
          console.log("promise 获取 数据", data);
        });
        player = null;
      }
    },
  },
};
</script>