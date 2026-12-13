<template>
  <section class="player-demo">
    <div class="player-layout">
      <div class="player-stage">
        <div class="player-stage-header">
          <span>设备预览</span>
          <span class="player-status" :class="{ 'is-active': isInitialized }">
            {{ isInitialized ? "已初始化" : "未初始化" }}
          </span>
        </div>
        <div id="video-container" class="player-screen"></div>
      </div>
      <aside class="player-panel">
        <div class="player-panel-heading">
          <div class="player-title-row">
            <h2>{{ importMode ? "Import 播放器" : "播放器配置" }}</h2>
            <span class="player-mode-badge">{{ importMode ? "ES Module" : "NPM" }}</span>
          </div>
          <p>填写播放信息后初始化播放器</p>
          <code v-if="importMode" class="player-import-code">
            import("ezuikit-js/ezuikit.js")
          </code>
        </div>
        <div class="player-form">
          <label class="player-field" for="player-url">
            <span class="player-field-label">播放地址</span>
            <input id="player-url" v-model="url" class="player-input" placeholder="请输入 EZOPEN 或 HLS 地址" />
          </label>
          <label class="player-field" for="player-token">
            <span class="player-field-label">Access Token</span>
            <input id="player-token" v-model="accessToken" class="player-input" placeholder="请输入 accessToken" />
          </label>
          <label class="player-field" for="player-template">
            <span class="player-field-label">播放器模板</span>
            <input id="player-template" v-model="template" class="player-input" placeholder="例如 pcLive" />
          </label>
          <div class="player-field-row">
            <label class="player-field" for="player-width">
              <span class="player-field-label">宽度</span>
              <input id="player-width" v-model="width" class="player-input" placeholder="100%" />
            </label>
            <label class="player-field" for="player-height">
              <span class="player-field-label">高度</span>
              <input id="player-height" v-model.number="height" class="player-input" type="number" min="1" />
            </label>
          </div>
          <label class="player-field" for="player-static-path">
            <span class="player-field-label">静态资源路径</span>
            <input id="player-static-path" v-model="staticPath" class="player-input" placeholder="留空时使用默认 CDN 资源" />
          </label>
          <label class="player-field" for="player-domain">
            <span class="player-field-label">服务域名</span>
            <input id="player-domain" v-model="domain" class="player-input" placeholder="https://open.ys7.com" />
          </label>
        </div>
        <div class="player-actions">
          <button class="player-button is-primary" type="button" @click="init">初始化播放器</button>
          <div class="player-action-row">
            <button class="player-button" type="button" :disabled="!isInitialized" @click="play">播放</button>
            <button class="player-button" type="button" :disabled="!isInitialized" @click="stop">停止</button>
            <button class="player-button is-danger" type="button" :disabled="!isInitialized" @click="destroy">销毁</button>
          </div>
          <details class="player-advanced">
            <summary>更多操作</summary>
            <div class="player-action-grid">
              <button class="player-button" type="button" :disabled="!isInitialized" @click="openSound">开启声音</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="closeSound">关闭声音</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="startSave">开始录制</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="stopSave">停止录制</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="capturePicture">截图</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="fullscreen">全屏</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="getOSDTime">获取 OSD 时间</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="startTalk">开始对讲</button>
              <button class="player-button" type="button" :disabled="!isInitialized" @click="stopTalk">结束对讲</button>
            </div>
          </details>
        </div>
      </aside>
    </div>
  </section>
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
      url: "ezopen://open.ys7.com/BC7799091/1.live",
      accessToken: "YOUR_ACCESS_TOKEN",
      template: "pcLive",
      width: "100%",
      height: 400,
      staticPath: "",
      domain: "https://open.ys7.com",
      isInitialized: false,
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
    this.isInitialized = false;
  },
  methods: {
    async init() {
      if (player) {
        this.destroy();
      }

      // fetch("https://open.ys7.com/jssdk/ezopen/demo/token")
      //   .then((response) => response.json())
      //   .then((res) => {
      //     var accessToken = res.data.accessToken;
      //   });
      let PlayerConstructor = EZUIKitPlayer;
      if (this.importMode) {
        const bundle = await import("ezuikit-js/ezuikit.js");
        PlayerConstructor = bundle.default.EZUIKitPlayer;
      }

      player = new PlayerConstructor({
        id: "video-container", // 视频容器ID
        accessToken: this.accessToken,
        url: this.url,
        // simple: 极简版; pcLive: pc直播; pcRec: pc回放; mobileLive: 移动端直播; mobileRec: 移动端回放; security: 安防版; voice: 语音版;
        template: this.template, // 视频模板
        width: this.width,
        height: this.height,
        handleError: (error) => {
          console.error("handleError", error);
        },
        dpr: 2,
        // quality: 1, // 
        // language: "en", // zh | en
        staticPath: this.staticPath, // 如果想使用本地静态资源，请复制根目录下ezuikit_static 到当前目录下， 然后设置该值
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
      this.isInitialized = true;
    },
    play() {
      if (player) {
        player.play().then((data) => {
          console.log("play 获取 数据", data);
        });
      }
    },
    stop() {
      if (player) {
        player.stop().then((data) => {
          console.log("stop 获取 数据", data);
        });
      }
    },
    getOSDTime() {
      if (player) 
       player.getOSDTime().then((data) => {
        console.log("getOSDTime 获取 数据", data);
      });
    },
    capturePicture() {
      if (player) {
        player.capturePicture(`${new Date().getTime()}`).then((data) => {
          console.log("capturePicture 获取 数据", data);
        });
      }
    },
    openSound() {
      if (player) {
        player.openSound().then((data) => {
          console.log("openSound 获取 数据", data);
        });
      }
    },
    closeSound() {
      if (player) {
        player.closeSound().then((data) => {
          console.log("closeSound 获取 数据", data);
        });
      }
    },
    startSave() {
      if (player) {
        player.startSave(`${new Date().getTime()}`).then((data) => {
          console.log("startSave 获取 数据", data);
        });
      }
    },
    stopSave() {
      if (player) {
        player.stopSave().then((data) => {
          console.log("promise 获取 数据", data);
        });
      }
    },
    startTalk() {
      // 一个页面中只可以有一个对讲
      if (player) {
        player.startTalk();
      }
    },
    stopTalk() {
      if (player) {
        player.stopTalk();
      }
    },
    fullscreen() {
      if (player) player.fullscreen();
    },
    destroy() {
      if (player)  {
        player.destroy().then((data) => {
          console.log("promise 获取 数据", data);
        });
        player = null;
      }
    },
  },
};
</script>
