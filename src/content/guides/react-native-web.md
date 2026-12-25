---
title: 在 Web 上使用
description: 通过 React Native for Web 在浏览器中运行 Paper，完成 Expo 或自定义打包器的配置。
section: 入门
order: 2
minutes: 5
---

React Native Paper 通过 [React Native for Web](https://necolas.github.io/react-native-web/) 支持 Web：借助 React DOM，在浏览器中运行 React Native 组件。

开始前，请确认已按[快速开始](/guides/getting-started)完成安装与配置。

## 使用 Expo

在 Web 上运行 Paper 的推荐方式是 Expo，它内置了 React Native for Web 支持。安装所需依赖：

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
```

启动 Web 开发服务器：

```bash
npx expo start --web
```

无需额外的打包器配置。Expo 如何在底层配置 React Native for Web，见 [Expo Web 文档](https://docs.expo.dev/workflow/web/)。

## 不使用 Expo

如果没有使用 Expo，请按 [React Native for Web 配置指南](https://necolas.github.io/react-native-web/docs/setup/) 配置打包器。该指南涵盖在 webpack、Babel 与 Jest 中把 `react-native` 别名到 `react-native-web`。

此外，还需要手动加载 Paper 使用的 Material Design 图标字体。在 HTML 外壳中加入以下内容，或在应用根部注入：

```css
@font-face {
  font-family: 'MaterialDesignIcons';
  src: url('~@react-native-vector-icons/material-design-icons/fonts/MaterialDesignIcons.ttf')
    format('truetype');
}
```

Paper 的图标来自 `@react-native-vector-icons/material-design-icons`。该包的 ES 模块文件用 `require()` 加载字体，但包又把这些文件标记为 ES 模块，而 webpack 在 ES 模块中不会提供 `require`，结果是所有图标都显示为占位图。请在 `webpack.config.js` 中把它们按 `javascript/auto` 解析：

```js
module.exports = {
  module: {
    rules: [
      {
        test: /\.js$/,
        include: /@react-native-vector-icons/,
        type: 'javascript/auto',
      },
    ],
  },
};
```

webpack 之后可能提示无法解析 `expo-font`、`@react-native-vector-icons/get-image` 等模块。图标包只有在这些模块安装后才会加载它们，因此这些警告没有影响。

使用图标包 12 版与 React Native 0.87 及以上时，还需要在 `resolve.alias` 中把 `@react-native/assets-registry/registry` 别名到 `react-native-web/dist/modules/AssetRegistry`。否则构建会报 `Can't resolve '@react-native/assets-registry/registry'`；如果该包已经安装，图标则会渲染为占位图。

## 加载 Roboto 字体（可选）

Paper 默认主题使用 Roboto 字体。Expo 项目可以使用 [`@expo-google-fonts/roboto`](https://github.com/expo/google-fonts/tree/master/font-packages/roboto)；其他配置请参考 [Roboto 字体页面](https://fonts.google.com/specimen/Roboto)。