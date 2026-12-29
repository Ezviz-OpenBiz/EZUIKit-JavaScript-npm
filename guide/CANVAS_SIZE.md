


# canvas 尺寸设置说明：步骤与限制

- 适用范围：>=9.3.2

## 一、配置项

```ts
new EZopenPlayer({
  // canvas 最大边 [width, height]，默认 [2000, 2000]
  canvasMaxSize: [2000, 2000],
});
```

- 单位：canvas 像素尺寸（已经乘过 `dpr`）。
- 未配置时使用默认值 `[2000, 2000]`（替代原 `__EZOPEN__CANVAS_MAX_SIZE__ = 2500` / `__EZOPEN__CANVAS_MAX_SIZE_DPR1__ = 1920`，不再按 `dpr` 区分上限）。
- 某一项缺省或不是正数时，该项回退为默认值 `2000`。

## 二、设置步骤

1. **计算目标尺寸**
   - 默认模式（`closeResolutionRender: false`）：`目标宽 = 视频宽 × dpr`，`目标高 = 视频高 × dpr`（视频宽高取自 `__videoInfo`，由 `streamInfo` 回调更新）。
   - `closeResolutionRender: true`：`目标宽 = 容器宽 × dpr`，`目标高 = 容器高 × dpr`（取传入的 `width/height`，未传时取播放器容器 `clientWidth/clientHeight`）。
2. **最小尺寸校验**：任一边 `< 16` 时直接返回，不设置尺寸。
3. **最大边等比限制**：取 `ratio = Math.min(maxWidth / 目标宽, maxHeight / 目标高, 1)`，仅当 `ratio < 1` 时等比缩放，然后向下取整得到最终宽高。
4. **写入 canvas**：与 canvas 当前 `width` / `height` 属性比较，有变化才调用 `内部设置canvas尺寸(宽, 高)`。

## 三、限制与注意事项

- 上限判断是**宽、高分别限制**，任一边超出对应最大值就触发缩放，且缩放保持原始宽高比（不会只裁一边）。
- `dpr` 在缩放前参与计算，因此 `dpr` 越大越容易触达最大边；最终尺寸不超过 `canvasMaxSize`。
- 缩放后任一边 `<= 16` 则不设置（保持原尺寸），避免极小 canvas。
- 尺寸小于 16 时不做任何设置。
- `canvasMaxSize` 通过 `deepmerge` 合并配置（数组默认拼接），内部读取数组最后两个值作为最新的 `[width, height]`；建议只传 `[number, number]`。
- 该限制只作用于 `resize` 流程（按视频分辨率与 `closeResolutionRender` 两条分支），`_render()` 创建 canvas 时的初始属性不在此限制内，后续 `resize` 会覆盖。



## canvas size (9.0.25 >=)(<9.0.29)

- 根据视频宽高 * dpr 设置 canvas 尺寸，最大边超过上限时（dpr > 1 为 2500，dpr <= 1 为 1920）以最大边为准等比缩放，如果在范围内默认使用视频本身的宽高设置，宽高不得小于16

- 高清视频出现锯齿问题是由于视频清晰度太高，可以调整 dpr 小于 1 来设置

## canvas size (<9.0.25)

- 根据视频宽高 * dpr 设置 canvas 尺寸