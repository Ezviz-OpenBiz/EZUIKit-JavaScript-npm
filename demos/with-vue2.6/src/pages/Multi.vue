<template>
  <div class="page">
    <div class="player-settings">
      <label v-for="(item, index) in list" :key="item.id">
        URL {{ index + 1 }}
        <input v-model="item.url" @click.stop />
      </label>
      <label>accessToken <input v-model="accessToken" @click.stop /></label>
      <label>staticPath <input v-model="staticPath" @click.stop /></label>
      <label>domain <input v-model="domain" @click.stop /></label>
      <button @click="initPlayers">初始化</button>
    </div>
    <div class="multi-container">
      <div class="main-container">
        <div id="main"></div>
      </div>
      <div class="right-container">
        <div
          :class="['sub-container', { selected: selectedIndex === 0 }]"
          @click="subClick(0)"
        >
          <div id="right1"></div>
          <img v-if="selectedIndex === 0 && cover" :src="cover" />
        </div>
        <div
          :class="['sub-container', { selected: selectedIndex === 1 }]"
          @click="subClick(1)"
        >
          <div id="right2"></div>
          <img v-if="selectedIndex === 1 && cover" :src="cover" />
        </div>
        <div
          :class="['sub-container', { selected: selectedIndex === 2 }]"
          @click="subClick(2)"
        >
          <div id="right3"></div>
          <img v-if="selectedIndex === 2 && cover" :src="cover" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { EZUIKitPlayer } from "ezuikit-js";

export default {
  name: "Multi",
  data() {
    return {
      players: [],
      mainPlayer: null,
      list: [
        {
          url: "ezopen://open.ys7.com/BC7799090/1.live",
          id: "right1",
          accessToken:
            "YOUR_ACCESS_TOKEN",
        },
        {
          url: "ezopen://open.ys7.com/BF6985117/1.live",
          id: "right2",
          accessToken:
            "YOUR_ACCESS_TOKEN",
        },
        {
          url: "ezopen://open.ys7.com/C69625500/1.live",
          id: "right3",
          accessToken:
            "YOUR_ACCESS_TOKEN",
        },
      ],
      selectedIndex: 0,
      cover: "",
      accessToken: "YOUR_ACCESS_TOKEN",
      staticPath: "",
      domain: "https://open.ys7.com",
    };
  },
  mounted() {
    this.initPlayers();
  },
  methods: {
    initPlayers() {
      this.players.forEach((player) => player && player.destroy());
      if (this.mainPlayer) this.mainPlayer.destroy();
      this.players = [];
      this.mainPlayer = null;
      this.cover = "";
      this.selectedIndex = 0;
      this.list.forEach((item, index) => {
        item.accessToken = this.accessToken;
        if (index === this.selectedIndex) {
          this.players.push(null);
        } else {
          this.players.push(this.createPlayer(item));
        }
      });
      this.createMainPlayer(this.selectedIndex);
    },
    createPlayer(options) {
      return new EZUIKitPlayer({
        ...options,
        // simple: 极简版; pcLive: pc直播; pcRec: pc回放; mobileLive: 移动端直播; mobileRec: 移动端回放;security: 安防版; voice: 语音版;
        template: "simple",
        scaleMode: 1, // 默认 0 完全填充窗口，会有拉伸 1: 等比适配 2: 等比完全填充窗口, 超出隐藏 @sine 8.2.0
        handleError: (error) => {
          console.error("handleError", error);
        },
        // language: "en", // zh | en
        staticPath: this.staticPath || undefined,
        env: {
          // https://open.ys7.com/help/1772?h=domain
          // domain默认是 https://open.ys7.com, 如果是私有化部署或海外的环境，请配置对应的domain
          // The default domain is https://open.ys7.com If it is a private deployment or overseas (outside of China) environment, please configure the corresponding domain
          domain: this.domain || "https://open.ys7.com",
        },
        dpr: 2,
        // staticPath:"https://openstatic.ys7.com/ezuikit_js/v8.1.9/ezuikit_static",
        // 日志打印设置
        loggerOptions: {
          // player.setLoggerOptions(options)
          level: "ERROR", // INFO LOG  WARN  ERROR
          name: "ezuikit",
          showTime: true,
        },
        download: false,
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
      });
    },

    createMainPlayer(index) {
      if (this.mainPlayer) {
        this.mainPlayer.destroy();
        this.mainPlayer = null;
      }
      this.mainPlayer = this.createPlayer({
        ...this.list[index],
        id: "main",
      });

      this.mainPlayer.on(
        EZUIKitPlayer.EVENTS.firstFrameDisplay,
        () => {
          setTimeout(() => {
            this.mainPlayer.capturePicture().then((res) => {
              this.cover = res.data.base64;
            });
          }, 10);
        }
      );
    },

    subClick(index) {
      console.log("subClick", index);
      this.cover = "";
      // 其实这里平移窗口，然后 resize 窗口应该更合理, 不用每次都销毁重新创建
      this.players[index].destroy();
      this.players[index] = null;
      this.players[this.selectedIndex] = this.createPlayer(
        this.list[this.selectedIndex]
      );
      this.selectedIndex = index;
      this.createMainPlayer(index);
    },
  },
  beforeDestroy() {
    // 销毁所有播放器
    for (let i = 0; i < this.list.length; i++) {
      if (this.players[i]) {
        this.players[i].destroy();
      }
    }
    this.players = [];

    if (this.mainPlayer) {
      this.mainPlayer.destroy();
      this.mainPlayer = null;
    }
  },
};
</script>
<style scoped>
.multi-container {
  display: flex;
}
.main-container {
  width: 600px;
  height: 606px;
  background-color: #000;
}

#main {
  width: 600px;
  height: 606px;
}

.right-container {
  display: flex;
  flex-direction: column;
}
.right-container > div {
  background-color: #000;
  border: 1px solid transparent;
  position: relative;
}

.sub-container img {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  font-size: 0;
  outline: none;
  display: none;
}

#right1,
#right2,
#right3 {
  width: 300px;
  height: 200px;
}

.selected {
  border-color: red !important;
}

.selected img {
  display: flex;
}
</style>
