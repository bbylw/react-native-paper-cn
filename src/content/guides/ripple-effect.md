---
title: 涟漪反馈
description: 调整 TouchableRipple 的涟漪颜色与按下层，或在全局关闭涟漪效果。
section: 外观
order: 4
minutes: 4
---

涟漪是用户按下按钮等可交互元素时出现的视觉反馈：一圈圆形水波从触点扩散开，像水滴落进水面。

涟漪是 Material Design 的重要组成部分，Paper 的可按压组件默认开启。也可以按具体场景定制。

> **注意** — iOS 平台上的涟漪会替换为高亮效果。

## 自定义组件中的涟漪颜色

`TouchableRipple` 的 `rippleColor` 属性决定涟漪颜色，默认是 `theme.colors.onSurface`。传入不透明颜色即可，例如涟漪所在内容的颜色：`TouchableRipple` 会按 Material Design 3 的按下不透明度（0.10）绘制，Web 上的悬停层使用 0.08。下面的例子会得到红色涟漪：

```typescript
<TouchableRipple
  rippleColor="#FF0000"
  onPress={() => console.log('Pressed')}>
  <Text>Press me</Text>
</TouchableRipple>
```

不透明度会与颜色自身的 alpha 相乘，因此半透明颜色会更淡。

在 Web 上，不透明度不能写进 `var(--ripple)` 这样的 CSS 变量。如果 `rippleColor` 本身就是 CSS 变量，会回退到 `theme.colors.onSurface`；如果它也是 CSS 变量，则再回退到 `LightTheme` 或 `DarkTheme` 的 `onSurface`，以保证按下层与悬停层仍然半透明。

在 React Native 0.85 及更旧的 Android 上，原生涟漪不支持 `PlatformColor` 或 `alpha`，不透明度会被写进颜色本身；无法接受这一点的颜色（例如 `DynamicLightTheme` 与 `DynamicDarkTheme` 的所有颜色）会替换为 `LightTheme` 或 `DarkTheme` 的 `onSurface`，且不会给出警告。因此在这些版本上，使用动态主题的应用无法得到系统配色的涟漪。

`rippleColor` 无法提高按下层的不透明度，因为它只是在颜色 alpha 上相乘。需要更强的按下层时，iOS 可以传 `underlayColor`（原样绘制），Android 可以传带 `alpha` 的 `background`：不透明度只会补上 `background` 未设置的 alpha。在 React Native 0.85 及更旧版本，这个 alpha 会写进颜色。`background` 会替换 `TouchableRipple` 根据属性生成的涟漪，因此需要的话请在它里面设置 `borderless` 与 `foreground`。Web 只使用 `rippleColor`，无法提高不透明度。下面示例把按下层设为 0.3：

```typescript
<TouchableRipple
  rippleColor="rgb(203, 218, 241)"
  underlayColor="rgba(203, 218, 241, 0.3)"
  background={{ color: 'rgb(203, 218, 241)', alpha: 0.3 }}
  onPress={() => console.log('Pressed')}>
  <Text>Press me</Text>
</TouchableRipple>
```

## 全局关闭涟漪

要在 Paper 的**所有**组件中关闭涟漪，把 `PaperProvider` 的 `settings.rippleEffectEnabled` 设为 `false`：

```typescript
import { PaperProvider } from 'react-native-paper';

<PaperProvider
  settings={{
    rippleEffectEnabled: false,
  }}
>
  {/* ... */}
</PaperProvider>;
```