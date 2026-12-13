import React, { useCallback, useEffect, useRef, useState } from "react";
import { EZUIKitPlayer } from "ezuikit-js";
import PlayerInputs from "./PlayerInputs";
import createPlayerOptions from "./playerOptions";

const Player = ({ importMode = false }) => {
  const player = useRef();
  const [form, setForm] = useState({
    url: "ezopen://open.ys7.com/BC7799091/1.hd.live",
    accessToken: "YOUR_ACCESS_TOKEN",
    staticPath: "",
    domain: "https://open.ys7.com",
  });
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState("");

  const updateForm = useCallback((name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
  }, []);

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

  const initPlayer = useCallback(async () => {
    if (document.getElementById("player-container")) {
      if (!form.url.trim() || !form.accessToken.trim()) {
        setError("请填写播放地址和 Access Token");
        return;
      }

      if (player.current) {
        player.current.destroy();
        player.current = null;
      }

      // https://github.com/Ezviz-OpenBiz/EZUIKit-JavaScript-npm?tab=readme-ov-file#%E9%99%84%E5%BD%95-%E5%88%9D%E5%A7%8B%E5%8C%96%E5%8F%82%E6%95%B0%E8%AF%B4%E6%98%8E
      try {
        const PlayerConstructor = importMode
          ? (await import("ezuikit-js/ezuikit.js")).default.EZUIKitPlayer
          : EZUIKitPlayer;
        player.current = new PlayerConstructor(
          createPlayerOptions({ id: "player-container", form })
        );

        window.player = player.current;
        setIsInitialized(true);
        setError("");
      } catch (initError) {
        console.error("播放器初始化失败", initError);
        setError("播放器初始化失败，请检查配置和资源加载");
      }
    }
  }, [form, importMode]);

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
      window.player = null;
    }
    setIsInitialized(false);
  };

  return (
    <section className="player-demo">
      <div className="player-layout">
        <div className="player-stage">
          <div className="player-stage-header">
            <span>设备预览</span>
            <span className={`player-status${isInitialized ? " is-active" : ""}`}>
              {isInitialized ? "已初始化" : "未初始化"}
            </span>
          </div>
          <div id="player-container" className="player-screen" />
        </div>

        <aside className="player-panel">
          <div className="player-panel-heading">
            <h2>{importMode ? "Import 播放器" : "播放器配置"}</h2>
            <p>
              {importMode
                ? "通过 ES Module 直接导入 UMD bundle"
                : "填写播放信息后初始化播放器"}
            </p>
            {importMode && (
              <code className="player-import-code">
                import("ezuikit-js/ezuikit.js")
              </code>
            )}
          </div>
          <PlayerInputs values={form} onChange={updateForm} />
          {error && <p className="player-error" role="alert">{error}</p>}

          <div className="player-actions">
            <button className="player-button is-primary" onClick={initPlayer}>
              初始化播放器
            </button>
            <div className="player-action-row">
              <button
                className="player-button"
                disabled={!isInitialized}
                onClick={handlePlay}
              >
                播放
              </button>
              <button
                className="player-button"
                disabled={!isInitialized}
                onClick={handleStop}
              >
                停止
              </button>
              <button
                className="player-button is-danger"
                disabled={!isInitialized}
                onClick={handleDestroy}
              >
                销毁
              </button>
            </div>
            <details className="player-advanced">
              <summary>更多操作</summary>
              <div className="player-action-grid">
                <button className="player-button" disabled={!isInitialized} onClick={handleOpenSound}>开启声音</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleCloseSound}>关闭声音</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleStartSave}>开始录制</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleStopSave}>停止录制</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleCapturePicture}>截图</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleFullscreen}>全屏</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleGetOSDTime}>获取 OSD 时间</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleStartTalk}>开始对讲</button>
                <button className="player-button" disabled={!isInitialized} onClick={handleStopTalk}>结束对讲</button>
              </div>
            </details>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Player;
