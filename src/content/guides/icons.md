---
title: 图标
description: 配置 Material Design 图标、使用图片与渲染函数，以及为 RTL 场景翻转图标。
section: 外观
order: 3
minutes: 6
---

## 配置图标

许多组件会用 [`@react-native-vector-icons/material-design-icons`](https://github.com/oblador/react-native-vector-icons/tree/master/packages/material-design-icons) 渲染图标名。Expo 项目通常无需额外配置；原生 React Native 项目需要安装该包，并按[快速开始](/guides/getting-started)完成平台配置。

> **注意** — 如果没有安装 `@react-native-vector-icons/material-design-icons`，`icon` 属性就不能使用图标名：组件会显示占位图标并输出警告。部分组件在缺少图标库时外观也会不完整，可能需要额外配置。

## 使用 icon 属性

`Button` 等许多组件接受 `icon` 属性，它支持以下取值。

### 1. 图标名

传入 [`MaterialDesignIcons`](https://pictogrammers.com/library/mdi/) 中的图标名，Paper 会通过 `@react-native-vector-icons/material-design-icons` 渲染：

```js
<Button icon="camera">Press me</Button>
```

如果仍在使用旧的单包 `react-native-vector-icons@10.x`，请查阅它的图标列表；使用 `@expo/vector-icons` 时，可在 [icons.expo.fyi](https://icons.expo.fyi/) 搜索可用图标。

### 2. 图片资源

可以传图片对象，例如 `{ uri: 'https://path.to' }`，也可以传本地图片 `require('../path/to/image.png')`。部分组件会给图片着色；如果不希望这样，请使用下一节的渲染函数直接返回 `Image`。

远程图片：

```js
<Button
  icon={{ uri: 'https://avatars0.githubusercontent.com/u/17571969?v=3&s=400' }}
>
  Press me
</Button>
```

本地图片：

```js
<Button icon={require('../assets/chameleon.jpg')}>Press me</Button>
```

### 3. 渲染函数

传入一个返回 React 元素的函数，它会在调用时收到 `size` 与 `color`：

```js
<Button
  icon={({ size, color }) => (
    <Image
      source={require('../assets/chameleon.jpg')}
      style={{ width: size, height: size, tintColor: color }}
    />
  )}
>
  Press me
</Button>
```

元素会按原样使用，Paper 不会修改它。如果返回的元素尺寸大于组件预留的空间，可能会被裁剪，因此需要自行控制尺寸。

### 4. 使用自定义图标

如果想使用 `MaterialDesignIcons` 之外的图标，把图标渲染器传给 `PaperProvider` 的 `settings`：

```js
import AwesomeIcon from '@react-native-vector-icons/fontawesome';

<PaperProvider
  settings={{
    icon: (props) => <AwesomeIcon {...props} />,
  }}
  theme={theme}
>
  {/* ... */}
</PaperProvider>;
```

Paper 自己的组件（例如 `Appbar.BackAction`）会给这个渲染器传入 `arrow-left` 这类 Material Design 图标名，因此请选择包含这些名称的图标集，或自行做名称映射。

## RTL 支持

如果图标需要在从右到左（RTL）环境中正确显示，可以给 `icon` 传一个对象：`{ source, direction }`。`source` 可以是图标名或图片资源；`direction` 支持：

1. `auto`：根据设备语言判断是否翻转，使用 `I18nManager` 读取信息。
2. `rtl`：始终按 RTL 翻转，不受设备语言影响。
3. `ltr`：始终按 LTR 显示，即使当前是 RTL 环境。

使用图片资源：

```js
<Button
  icon={{
    source: {
      uri: 'https://avatars0.githubusercontent.com/u/17571969?v=3&s=400',
    },
    direction: 'rtl',
  }}
>
  Press me
</Button>
```

使用图标名：

```js
<Button icon={{ source: 'add-a-photo', direction: 'rtl' }}>Press me</Button>
```

渲染函数同样支持 RTL：除了 `size` 与 `color`，还会收到 `direction`，值为 `'rtl'` 或 `'ltr'`。

```js
<Button
  icon={({ size, color, direction }) => (
    <Image
      source={require('../assets/chameleon.jpg')}
      style={[
        { transform: [{ scaleX: direction === 'rtl' ? -1 : 1 }] },
        { width: size, height: size, tintColor: color },
      ]}
    />
  )}
>
  Press me
</Button>
```