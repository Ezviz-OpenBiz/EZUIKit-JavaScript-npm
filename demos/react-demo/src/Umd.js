import React, { useEffect, useRef, useState } from "react";

const ImportPlayer = () => {
  const player = useRef(null);
  const [url, setUrl] = useState("ezopen://open.ys7.com/BC7799091/1.hd.live");
  const [accessToken, setAccessToken] = useState("");
  const [staticPath, setStaticPath] = useState("");
  const [domain, setDomain] = useState("https://open.ys7.com");
  const [error, setError] = useState("");

  const destroy = () => {
    if (player.current) {
      player.current.destroy();
      player.current = null;
    }
  };

  useEffect(() => destroy, []);

  const init = () => {
    if (!accessToken.trim()) {
      setError("请输入 accessToken");
      return;
    }

    destroy();
    setError("");
    player.current = new window.EZUIKit.EZUIKitPlayer({
      id: "import-player-container",
      url: url.trim(),
      accessToken: accessToken.trim(),
      staticPath: staticPath.trim() || undefined,
      env: { domain: domain.trim() || "https://open.ys7.com" },
    });
  };

  const control = (action) => {
    if (!player.current) {
      setError("请先初始化播放器");
      return;
    }

    setError("");
    player.current[action]();
  };

  return (
    <div>
      <h2>ezuikit.js import 示例</h2>
      <div id="import-player-container" style={{ height: 400 }} />
      <p>
        <label>
          url:
          <input value={url} onChange={(event) => setUrl(event.target.value)} />
        </label>
      </p>
      <p>
        <label>
          accessToken:
          <input value={accessToken} onChange={(event) => setAccessToken(event.target.value)} />
        </label>
      </p>
      <p>
        <label>
          staticPath:
          <input value={staticPath} onChange={(event) => setStaticPath(event.target.value)} />
        </label>
      </p>
      <p>
        <label>
          domain:
          <input value={domain} onChange={(event) => setDomain(event.target.value)} />
        </label>
      </p>
      <button onClick={init}>初始化</button>
      <button onClick={() => control("play")}>播放</button>
      <button onClick={() => control("stop")}>停止</button>
      <button onClick={destroy}>销毁</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
};

export default ImportPlayer;
