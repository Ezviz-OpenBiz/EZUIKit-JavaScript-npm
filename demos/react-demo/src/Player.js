import React, { useCallback, useEffect, useRef } from "react";
import { EZUIKitPlayer } from "ezuikit-js";
import { isMobile } from "./utils";

const Player = () => {
  const player = useRef();

  /** @type {React.MutableRefObject<HTMLInputElement>} */
  const urlRef = useRef();
  /** @type {React.MutableRefObject<HTMLInputElement>} */
  const accessTokenRef = useRef();
  /** @type {React.MutableRefObject<HTMLInputElement>} */
  const staticPathRef = useRef();
  const domainRef = useRef();

  // 组件卸载时销毁播放器，避免内存泄漏
  useEffect(
    () => () => {
      if (player.current) {
        player.current.destroy();
        player.current = null;
      }
    },
    []
  );

  const initPlayer = useCallback(() => {
    if (document.getElementById("player-container")) {
      let height = 400;
      if (isMobile()) {
        height = (document.documentElement.clientWidth * 9) / 16;
      }

      if (player.current) {
        player.current.destroy();
        player.current = null;
      }

      // https://github.com/Ezviz-OpenBiz/EZUIKit-JavaScript-npm?tab=readme-ov-file#%E9%99%84%E5%BD%95-%E5%88%9D%E5%A7%8B%E5%8C%96%E5%8F%82%E6%95%B0%E8%AF%B4%E6%98%8E
      player.current = new EZUIKitPlayer({
        id: "player-container",
        url: urlRef.current.value, // "ezopen://open.ys7.com/BB9480953/1.hd.live",
        accessToken: accessTokenRef.current.value, // "YOUR_ACCESS_TOKEN",
        height,
        template: "pcLive",
        language: "zh", // zh | en
        dpr: 2,
        // quality: 1, // 
        // isCloudRecord: true, // 如果是云录制的播放需要这个值(8.1.x)是必须的. 8.2.0 开始默认支持云录制，不需要此参数
        scaleMode: 1, // 默认 0 完全填充窗口，会有拉伸 1: 等比适配 2: 等比完全填充窗口, 超出隐藏 @sine 8.2.0
        env: {
          // https://open.ys7.com/help/1772?h=domain
          // domain默认是 https://open.ys7.com, 如果是私有化部署或海外的环境，请配置对应的domain
          // The default domain is https://open.ys7.com If it is a private deployment or overseas (outside of China) environment, please configure the corresponding domain
          domain: domainRef.current.value.trim() || "https://open.ys7.com",
        },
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
        staticPath: staticPathRef.current?.value.trim() || undefined, // 如果想使用本地静态资源，请复制根目录下ezuikit_static 到当前目录下， 然后设置该值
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

      window.player = player.current;
    }
  }, []);

  /** 播放 */
  const handlePlay = useCallback(() => {
    if (player.current) {
      player.current.play();
    }
  }, []);

  /** 停止 */
  const handleStop = useCallback(() => {
    if (player.current) {
      player.current.stop();
    }
  }, []);

  /** 开启声音， 默认 0.8, 暂时不可调节， 如要调节请调节系统音量 */
  const handleOpenSound = useCallback(() => {
    if (player.current) {
      player.current.openSound();
    }
  }, []);

  const handleCloseSound = useCallback(() => {
    if (player.current) {
      player.current.closeSound();
    }
  }, []);
  /** 开始录制， 录制需要在播放状态下才可以 */
  const handleStartSave = useCallback(() => {
    if (player.current) {
      player.current.startSave();
    }
  }, []);

  const handleStopSave = useCallback(() => {
    if (player.current) {
      player.current.stopSave();
    }
  }, []);

  /** 抓图/截图 */
  const handleCapturePicture = useCallback(() => {
    if (player.current) {
      player.current.capturePicture();
    }
  }, []);

  /** 全屏 */
  const handleFullscreen = useCallback(() => {
    if (player.current) {
      player.current.fullscreen(); // 8.2.0 完全取代 fullScreen, 退出使用 exitFullscreen
    }
  }, []);

  /** 获取OSD时间 */
  const handleGetOSDTime = useCallback(() => {
    if (player.current) {
      player.current.getOSDTime().then((data) => {
        console.log("getOSDTime 获取 数据", data);
      });
    }
  }, []);

  /**
   * 开始对讲 （仅直播live）
   */
  const handleStartTalk = useCallback(() => {
    if (player.current) {
      // 请确保已经开启麦克风权限和已有麦克风可以使用
      player.current.startTalk();
    }
  }, []);

  /**
   * 开始对讲 （仅直播live）
   */
  const handleStopTalk = useCallback(() => {
    if (player.current) {
      player.current.stopTalk();
    }
  }, []);

  const handleDestroy = () => {
    if (player.current) {
      player.current.destroy();
      player.current = null;
    }
  };

  return (
    <div>
      <h2>视频模式使用示例：</h2>
      <div>
        <div id="player-container"></div>
      </div>
      <div>
        url:{" "}
        <input
          type="text"
          ref={urlRef}
          style={{ width: 500 }}
          defaultValue="ezopen://open.ys7.com/BC7799091/1.hd.live"
        />
      </div>
      <div>
        accessToken:
        <input
          type="text"
          ref={accessTokenRef}
          style={{ width: 500 }}
          defaultValue="YOUR_ACCESS_TOKEN"
        />
      </div>
      <div>
        staticPath:
        <input
          type="text"
          ref={staticPathRef}
          style={{ width: 500 }}
          defaultValue=""
        />
      </div>
      <div>
        domain:
        <input
          type="text"
          ref={domainRef}
          style={{ width: 500 }}
          defaultValue="https://open.ys7.com"
        />
      </div>
      <div>
        <button onClick={initPlayer}>init</button>
        <button onClick={handleStop}>stop</button>
        <button onClick={handlePlay}>play</button>
        <button onClick={handleOpenSound}>openSound</button>
        <button onClick={handleCloseSound}>closeSound</button>
        <button onClick={handleStartSave}>startSave</button>
        <button onClick={handleStopSave}>stopSave</button>
        <button onClick={handleCapturePicture}>capturePicture</button>
        <button onClick={handleFullscreen}>fullscreen</button>
        <button onClick={handleGetOSDTime}>getOSDTime</button>
        <button onClick={handleStartTalk}>startTalk</button>
        <button onClick={handleStopTalk}>stopTalk</button>
        <button onClick={handleDestroy}>destroy</button>
      </div>
    </div>
  );
};

export default Player;
