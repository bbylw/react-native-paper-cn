---
title: 快速开始
description: 安装 React Native Paper 6.x，接入 PaperProvider，并在 Expo 或 Community CLI 项目中完成依赖配置。
section: 入门
order: 1
minutes: 8
---

React Native Paper 6.x 要求 **React 19** 与 React Native 的 **New Architecture**。当前 6.x 以预发布版本发布在 npm 的 `beta` 标签下。

## 安装

在项目目录打开终端，安装组件库。使用 Community CLI 的项目需要先安装 Reanimated 与 Worklets，具体顺序见下方 Community CLI 一节。

```bash
npm install react-native-paper@beta
```

`react-native-paper@beta` 才会安装 6.x；不带标签的 `npm install react-native-paper` 仍然安装 5.x。

Paper 使用 [react-native-safe-area-context](https://github.com/th3rdwave/react-native-safe-area-context) 处理安全区，使用 [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) 与 [react-native-worklets](https://docs.swmansion.com/react-native-worklets/) 处理动画。

已经通过 `npx install-expo-modules` 接入 Expo 模块的 Community CLI 项目，仍然按 Community CLI 的方式配置：项目保留自己的 `ios`、`android` 目录和 Babel preset，Worklets 插件、Pods 与图标字体都在原生工程里设置。`npx expo install` 可以正常使用，并会安装当前 Expo SDK 对应的 Reanimated、Worklets 与安全区版本；但它为图标包添加的 config plugin 只有在执行 `npx expo prebuild` 之后才会生效。

### Expo

```bash
npx expo install react-native-safe-area-context react-native-reanimated react-native-worklets
```

最低要求：

- `react-native` **≥ 0.81**
- `react-native-reanimated` **≥ 4.3.0**
- `react-native-worklets` **≥ 0.8.1**
- `react-native-safe-area-context`：与当前 React Native 工具链兼容的版本

`npx expo install` 会安装 Expo SDK 内置的版本。SDK 56 是第一个满足上述 Reanimated 与 Worklets 最低要求的版本（SDK 55 内置 Reanimated 4.2.1 与 Worklets 0.7.4），因此使用更旧的 SDK 时需要先升级 Expo。

部分组件内部会使用 Material Design 图标，还需要安装图标包：

```bash
npx expo install @react-native-vector-icons/material-design-icons
```

如果项目已经通过 `npx expo prebuild` 生成了 `ios` 与 `android` 目录，安装图标包后需要再次执行 `npx expo prebuild`，让它的 config plugin 把图标字体写入原生工程。

然后按照 [Reanimated 安装指南](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/) 完成配置。如果项目里有 `babel.config.js` 或 `.babelrc`，确认其中包含 `babel-preset-expo`。

此时应用可以直接运行在 Expo Go 中，无需 development build：Expo Go 已内置 Reanimated、Worklets 与安全区上下文，并会在启动时加载图标字体。

### Community CLI

先从 [Reanimated 与 Worklets 版本](#reanimated-与-worklets-版本) 找到与当前 React Native 版本匹配的一对版本，使用 `~` 固定，并在 `react-native-paper` 之前安装。例如 React Native 0.81：

```bash
npm install react-native-reanimated@~4.3.0 react-native-worklets@~0.8.1
```

不使用 `~`、或先安装 Paper，npm 会选中最新的 Reanimated，而它可能不支持当前的 React Native 版本，安装会以 `ERESOLVE` 失败。

接着安装安全区上下文：

```bash
npm install react-native-safe-area-context
```

最低要求：

- `react-native` **≥ 0.81**
- `react-native-reanimated` **≥ 4.3.0** 与 `react-native-worklets` **≥ 0.8.1**，且两者是支持当前 React Native 版本的组合
- `react-native-safe-area-context`：与当前 React Native 工具链兼容的版本

按照 [Reanimated 安装指南](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/) 配置 Babel：它的 Babel 步骤会在 `babel.config.js` 末尾添加 Worklets 插件：

```js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};
```

如果项目是原生 React Native 工程，还需要安装 [@react-native-vector-icons/material-design-icons](https://github.com/oblador/react-native-vector-icons/tree/master/packages/material-design-icons)。`Searchbar`、`Snackbar` 等组件内部会用到 `MaterialDesignIcons` 图标集，即使你在 `PaperProvider` 的 `settings` 中设置了自定义 `icon`，这些图标仍然需要该包提供。

```bash
npm install @react-native-vector-icons/material-design-icons
```

> **注意** — `@react-native-vector-icons/material-design-icons` 在不同平台可能需要额外的配置步骤。为确保图标字体正确加载，请遵循[上游安装指南](https://github.com/oblador/react-native-vector-icons?tab=readme-ov-file#setup)。

在 iOS 上，添加这些依赖后安装 Pods：

```bash
cd ios && pod install
```

> **提示** — 如果不想安装图标库，可以跳过这个包。组件会显示占位图标，并为每个内置图标输出一条警告；这时请按[自定义图标](/guides/icons#4-使用自定义图标)传入你自己的图标。

### 在 Web 上

在 Web 端，`Button` 与 `IconButton` 会用弹簧曲线让圆角形变，Paper 把它写成 CSS `linear()`。Chrome 113、Firefox 112、Safari 17.2 及更高版本支持该函数；旧浏览器会忽略这条缓动，圆角仍然在相同时间内完成形变，只是使用浏览器默认的 `ease` 曲线。

### Reanimated 与 Worklets 版本

Expo 项目使用 SDK 内置的版本，因此下表适用于自行管理版本的项目，例如 Community CLI 项目。

每个 Reanimated 版本支持若干 React Native 版本，并需要匹配的 Worklets 版本。下面是各个 React Native 版本对应的最新组合：

| React Native | `react-native-reanimated` | `react-native-worklets` |
| --- | --- | --- |
| 0.81, 0.82 | 4.3.x | 0.8.x（0.8.1 或更高） |
| 0.83 至 0.85 | 4.6.x | 0.12.x |
| 0.86 | 4.7.x | 0.13.x |
| 0.87 至 0.89 | 4.8.x | 0.14.x |

其他组合请查阅 Reanimated 的[兼容性表格](https://docs.swmansion.com/react-native-reanimated/docs/guides/compatibility/)。

### 优化打包体积

如果希望剔除未使用的模块以减小打包体积，可以使用可选的 Babel 插件。插件会自动重写 `import` 语句，只引入实际用到的模块，而不是整个库。在生产环境的 `babel.config.js` 的 `plugins` 中加入 `react-native-paper/babel`：

```js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  env: {
    production: {
      plugins: ['react-native-paper/babel'],
    },
  },
};
```

使用 Expo 创建的项目写法略有不同。新版 Expo 项目默认没有 `babel.config.js`，可以先执行 `npx expo customize babel.config.js` 生成，它会同时安装 `babel-preset-expo`，然后加入 `env` 段：

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    env: {
      production: {
        plugins: ['react-native-paper/babel'],
      },
    },
  };
};
```

插件只对 ES2015 `import` 语句生效，使用 `require` 引入的模块不会被改写。

如果 `babel.config.js` 里还有 Reanimated 要求的 `react-native-worklets/plugin`（Community CLI 项目需要），请把它保留在顶层 `plugins` 中。Babel 会在它之后追加 `env.production` 的插件，这没有问题，因为 `react-native-paper/babel` 只重写 `import` 语句。

## 使用

用 `react-native-paper` 导出的 `PaperProvider` 包裹根组件。原生 React Native 项目建议放在传给 `AppRegistry.registerComponent` 的组件里，通常就是 `index.js`。使用 Expo Router 的 Expo 项目（新项目的默认结构），包裹根布局 `app/_layout.tsx`（或 `src/app/_layout.tsx`）的内容。没有 Expo Router 的 Expo 项目，则在 `App.js` 导出的组件内部包裹。

```js
import * as React from 'react';
import { AppRegistry } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { name as appName } from './app.json';
import App from './App';

export default function Main() {
  return (
    <PaperProvider>
      <App />
    </PaperProvider>
  );
}

AppRegistry.registerComponent(appName, () => Main);
```

使用 Expo Router 时，根布局可以写成：

```js
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';

export default function RootLayout() {
  return (
    <PaperProvider>
      <Stack />
    </PaperProvider>
  );
}
```

`PaperProvider` 会把主题提供给框架内的所有组件，同时充当 Portal 的宿主，让需要渲染在顶层的组件（对话框、菜单等）正常工作。

如果项目里还有别的 Provider（例如 Redux），把它包在 `PaperProvider` 外层，这样库中 `Modal` 内渲染的组件也能拿到该上下文：

```js
import * as React from 'react';
import { PaperProvider } from 'react-native-paper';
import { Provider as StoreProvider } from 'react-redux';
import App from './App';
import store from './store';

export default function Main() {
  return (
    <StoreProvider store={store}>
      <PaperProvider>
        <App />
      </PaperProvider>
    </StoreProvider>
  );
}
```

## 自定义主题

通过 `PaperProvider` 的 `theme` 属性传入自定义主题，可以修改颜色、字体层级等。支持的全部字段见 [Material Design 3 默认主题](https://github.com/callstack/react-native-paper/blob/main/src/theme/schemes/LightTheme.tsx)。

```js
import * as React from 'react';
import { AppRegistry } from 'react-native';
import { LightTheme, PaperProvider } from 'react-native-paper';
import { name as appName } from './app.json';
import App from './App';

const theme = {
  ...LightTheme,
  colors: {
    ...LightTheme.colors,
    primary: 'tomato',
    secondary: 'yellow',
  },
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}

AppRegistry.registerComponent(appName, () => Main);
```

更完整的主题能力、动态配色与 `reduceMotion` 设置，见[主题](/guides/theming)。