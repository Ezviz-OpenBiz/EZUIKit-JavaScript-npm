import { isMobile } from "./utils";

const createPlayerOptions = ({ id, form }) => ({
  id,
  url: form.url.trim(),
  accessToken: form.accessToken.trim(),
  height: isMobile() ? (document.documentElement.clientWidth * 9) / 16 : 400,
  template: "pcLive",
  language: "zh",
  dpr: 2,
  // quality: 1,
  // isCloudRecord: true, // Required for cloud recording in 8.1.x; supported by default from 8.2.0.
  scaleMode: 1,
  env: {
    // The default domain is https://open.ys7.com. Configure this for private or overseas deployments.
    domain: form.domain.trim() || "https://open.ys7.com",
  },
  loggerOptions: {
    level: "INFO",
    name: "ezuikit",
    showTime: true,
  },
  streamInfoCBType: 1,
  staticPath: form.staticPath.trim() || undefined,
  // Custom quality list examples are documented in the SDK initialization guide.
  // videoLevelList: [
  //   { level: 1, name: "标清", streamTypeIn: 2 },
  //   { level: 2, name: "高清", streamTypeIn: 1 },
  // ],
  // recListOptions: null,
  // timeOptions: null,
  recordOptions: {
    enabledWatermarkRecord: false,
  },
});

export default createPlayerOptions;
