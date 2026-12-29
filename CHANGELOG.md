### v9.0.29 (2026-12-29)

#### Feat

- 新增 `canvasMaxSize` 参数，设置限制画布的最大渲染边

#### Fixed

- 修复销毁导致控件报错的bug

### v9.0.28 (2026-12-14)

#### Fixed

- 修复兼容私有化部署的倍速重置

- 修复录制中切换地址报错的问题

- 销毁时移除 `audioleft` `audioright` 节点

### v9.0.27 (2026-12-10)

#### Feat

- 画布渲染新增按窗口大小设置(`closeResolutionRender: true`)

- 移除清晰度列表中的 `type: compatible`

#### Fixed

- 修复流头没有音频标识，流中有音频不能播放问题

- 修复 `muted: true` 时 hls 没有静音

- 修复调用 `changePlayUrl` 设置 videoLevel 时失效（回放切换直播时）


### v9.0.26 (2026-11-07)

#### Fixed

- 修复 Ptz 导致内存泄漏

### v9.0.25 (2026-11-04)

#### Feat 

- 子码流不支持情况（6106 / 5451）下强制切换到主码流取流， 保障取流和播放， 如果不需要可以设置 `forceStreamSwitch` 为false

#### Fixed

- 修复初始化第一次取流失败， 重试成功后画面黑的bug

- 修复部分 win11 系统下新版 chrome(156) 本地带水印录制失败的bug

- 更新[画面尺寸渲染逻辑](./CANVAS_SIZE.md)，修复画面模糊问题,  [issues #460](https://github.com/Ezviz-OpenBiz/EZUIKit-JavaScript-npm/issues/460)

### v9.0.24

#### Feat

- 更新请求超时合网络错误时进行重试取流

#### Fixed

- 修复操作云台按下后鼠标移除区域没有调用 stop 的问题 [issues #463](https://github.com/Ezviz-OpenBiz/EZUIKit-JavaScript-npm/issues/463)

- 修复本地回放没有获取到片段不能取流的问题

### v9.0.23 (2026-09-28)

#### Feat

- 支持 `webtransport` 取流 （ezopen 协议）

- 日历切换月份，获取当前月的回放时间列表，并在日历上展示点

- `changePlayUrl` 支持切换预览时同时切换清晰度 `changePlayUrl({url: "...", videoLevel: 1})`

#### Fixed

- 修复回放的片段列表面板中没有渲染列表的问题

- 修复加密的错误回调丢失的问题

- 修复多语言匹配未知值的问题

- 修复对讲事件（talkError）缺失的问题

### v9.0.22 (2026-09-03)

#### Feat

- 支持直播无缝清晰度切换

- 播放区间日期/时间选择越界统一使用 toast 提醒

#### Fixed

- 修复小权限 token 场景下 `voice/query` 返回 10031

- 修复 `segment-progress` 控件进度条样式缺失

### v9.0.12 (2026-08-31)

#### Feat

- 支持萤石 HLS 流本地录制

#### Fix

- 修复 `segment-progress` 控件进度条样式缺失

### v9.0.19 (2026-08-24)

#### Feat

- 新增播放区间功能 `playbackRange`（视频分享片段播放）

- 新增片段进度条控件 `segmentProgress`

- 新增 `playbackEnd` 事件（播放区间播放结束回调）

- 新增视频分享 iframe 示例 `demos/base-demo/share-iframe.html`

- 新增支持 `LL-HLS` 的倍速播放

#### Fixed

- 修复回放定位失效检测阈值过小导致偶现播放头弹到区间末端的问题

- 修复清晰度切换问题

### v9.0.17 (2026-08-10)

#### Feat

- 支持海康 `LL-HLS` 流播放（直播/萤石回放）， 回放需要 `accessToken`

#### FIxed

- 修复样式类名缺少前缀

- 修复一些一致问题

### v9.0.15 (2026-07-15)

#### Feat

- 支持自定义是否录制水印 `recordOptions.enabledWatermarkRecord`

#### Fixed

- 修复录制问题

### v9.0.12（2026-06-29）

#### Feat

- 插件体验优化

### v9.0.10（2026-06-26）

#### Feat

- 云录制2.0支持使用小权限token

### v9.0.9（2026-06-15）

#### Feat

- 新增云抓拍接口

- 新增创建云抓拍计划接口

### v9.0.8（2026-06-03）

#### Feat

- AI云存储优化

### v9.0.6（2026-05-19）

#### Feat

- 轻应用支持展示告警消息列表

#### Fixed

- 修复了一些问题

### v9.0.5（2026-05-06）

#### Feat

- 轻应用插件优化

#### Fixed

- 修复了一些问题

### v9.0.4（2026-4-23）

#### Feat

- 支持加密设备在初始化后设置密钥

- 抗锯齿接口新增梯度平滑模式

### v9.0.3（2026-04-10）

#### Feat

- 硬解模式支持带水印录制

- 电子放大后截图展示放大区域

- 支持鼠标滚动缩放时间轴

#### Fixed

- 部分设备录制文件声音异常修复

### v9.0.2（2026-03-30）

#### Feat

- 支持 hls 直播流播放

#### Fix

- 取消广播初始化获取麦克风权限

### v9.0.1（2026-03-25）

#### Feat

- 支持取流超时取流链路异常断开重试

#### Fix

- 优化了取流失败返回的错误码

### v9.0.0（2026-03-18）

#### Feat

- 轻应用AI云存储重磅发布！

#### Fix

- 优化了H5端主题展示效果

### v8.2.7(2026-01-28)

#### Feat

- 支持云广播语音下发

- 支持录制语音下发至设备

#### Fix

- 小屏幕尺寸下底部按钮折叠异常问题

### v8.2.6(2026-01-15)

#### Feat

- 轻应用本地插件EZUIKitNative重磅发布！(实验特性)

#### Fix

- 修复部分设备回放模式下录制没有声音的问题

### v8.2.5 (2026-01-14)

#### Feat

- 画面内容区增加 `ResizeObserver` 避免内容区域展示不全

#### Fix

- 修复Safari@13浏览器中日期兼容问题

- 修复 `More` 控件展示导致死循

### v8.2.4 (2025-12-30)

#### Feat

- 云存储和云录制支持8倍和16倍播放速度

#### Fix

- 兼容UI上一些小问题

- 修复Safari浏览器中日历显示问题

### v8.2.3 (2025-12-20)

#### Fix

- 修复对讲小权限问题

### v8.2.2 (2025-12-16)

#### Fix

- 更新依赖，修复安装问题

### v8.2.1 (2025-12-15)

#### Feat

- 国标设备支持seek

- 国标设备时间轴同步交互优化

- 备用机房地址缓存优化

- 重构日历组件，支持展示当前月份的日期是否有录像（仅播放所在月， 后续会支持展示月）

- 移动端时间轴支持图片懒加载和配置是否展示卡片 `timeLineOptions.showCoverFold`

- 支持canvas截图

#### Fix

- 修复一些已知问题

### v8.2.0 (2025-11-24)

#### Feat

- 新的 UI 交互优化

- 初始化 `width` 支持 style 的[width](https://developer.mozilla.org/zh-CN/docs/Web/CSS/width)属性值和 `height` 支持 style 的 [height](https://developer.mozilla.org/zh-CN/docs/Web/CSS/height)属性值

- 更新 `resize` 逻辑，宽高支持 style 相同属性值

- 移除 `browserFullscreen` 和 `exitBrowserFullscreen` api, 统一使用`fullscreen` 和 `exitFullscreen`

- 支持移动端（手机浏览器，pad 浏览器）全屏后旋转后保持全屏状态

- 支持双击全屏，可以初始化时使用`dblClickFullscreen: false` 禁用双击全屏

- 支持自定义回放倍速

- 更新监听方式, `player.eventEmitter.on` -> `player.on`

- 新增主题控件的交互变化事件

- 更新 `changePlayUrl` api, 不再提供切换主题参数, 切换主题请使用 `player.changeTheme("themeId")`

- 移除 `Theme` 实例, 切换主题请使用 `player.changeTheme`

- 移除 `Zoom` 实例

- 更新消息提示 UI 交互

- 移动端时间轴支持展示片段封面和支持调节时间宽度

- 默认支持云录制播放

- 支持三种画面填充模式

#### Fixed

- 修复移动端浏览器调用 api 全屏样式问题。

### v8.1.16(2025-09-22)

#### Feat

- 支持显示码流信息
  - 分辨率
  - 丢包率
  - 码率
  - 帧率
  - 编码信息
  - 码流封装
  - 卡顿比

- 发起对讲回调结果优化

### v8.1.15(2025-09-10)

- 部分设备支持“自动”清晰度

- 修复了一些小 bug

### v8.1.14(2025-08-22)

#### Feat

- 支持初始化前单独获取必要参数，提高初始化速度

#### Fixed

- 修复 NVR 设备指定通道对讲没声音的问题

### v8.1.13(2025-07-29)

#### Feat

- 支持私有云环境使用

#### Fixed

- 修复云台在某些情况下一直转动的问题

- 优化部分场景下 UI 换行的问题

### v8.1.12 (2025-07-02)

#### Feat

- 优化对讲模块逻辑

- 修复了一些取流问题

### v8.1.10 (2025-04-27)

#### Feat

- 优化取流逻辑，

- 弃用 `host`, `host` 默认从播放地址中获取

- 新增初始化 `videoLevelList` 参数进行自定义清晰度列表

#### Fixed

- 修复 `autoplay` 为 false 时， 不能播放问题

- 修复多窗口下对讲回调只会触发最后初始化的播放器

### v8.1.9 (2025-04-16)

#### Feat

@ -263,9 +36,9 @@

#### Fixed

- 修复调用录制 api, ui 没有同步问题
- 修复调用对讲 api, ui 没有同步问题
- 修复了一些小 bug [issues #178](https://github.com/Ezviz-OpenBiz/EZUIKit-JavaScript-npm/issues/178), [issues #199](https://github.com/Ezviz-OpenBiz/EZUIKit-JavaScript-npm/issues/199), [issues #206](https://github.com/Ezviz-OpenBiz/EZUIKit-JavaScript-npm/issues/206),

## v8.1.8（2025-03-19）

@ -277,7 +50,7 @@

#### Fixed

- 修复部分 AR 设备获取标签信息报错

## v8.1.7（2025-03-05）

@ -297,9 +70,9 @@

#### Fixed

- 修复了 token 为空时本地缓存地址依然可以播放的问题

- 修复了一些小 bug

## v8.1.5（2025-01-15）

@ -313,15 +86,15 @@

- 修复了多实例场景下，画面之间声音状态互相干扰的问题

- 修复了一些其他小 bug

## v8.1.4（2025-01-07）

#### Feat

- 支持获取 AR 设备私有标签信息

- 修复了一些回放时间轴的小 bug

## v8.1.3 (2024-12-31)

@ -332,8 +105,8 @@

#### Fixed

- 修复 destroy 销毁实例后，部分 dom、样式残留的问题
- 修复了一些小 bug

## v8.1.2 (2024-12-13)
