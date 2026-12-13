import React from "react";

const fields = [
  {
    name: "url",
    label: "播放地址",
    placeholder: "请输入 EZOPEN 或 HLS 地址",
  },
  {
    name: "accessToken",
    label: "Access Token",
    placeholder: "请输入 accessToken",
  },
  {
    name: "staticPath",
    label: "静态资源路径",
    placeholder:
      "默认CDN资源，可以配置本地资源(复制 ezuikit_static 到静态资源目录 再进行配置，强烈推荐这种方式)",
  },
  {
    name: "domain",
    label: "服务域名",
    placeholder: "https://open.ys7.com",
  },
];

const PlayerInputs = ({ values, onChange }) => (
  <div className="player-form">
    {fields.map(({ name, label, placeholder }) => (
      <label className="player-field" htmlFor={`player-${name}`} key={name}>
        <span className="player-field-label">{label}</span>
        <input
          className="player-input"
          id={`player-${name}`}
          name={name}
          onChange={(event) => onChange(name, event.target.value)}
          placeholder={placeholder}
          type="text"
          value={values[name]}
        />
      </label>
    ))}
  </div>
);

export default PlayerInputs;
