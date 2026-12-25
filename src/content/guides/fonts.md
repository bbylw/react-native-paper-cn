---
title: 字体
description: 在 React Native 项目中安装自定义字体，并用 configureFonts 定制 Material Design 3 的排版层级。
section: 外观
order: 2
minutes: 9
---

## 安装自定义字体

给 React Native 项目添加自定义字体，最直接的方式是：

1. 在项目配置中声明字体资源目录：

```js
module.exports = {
  ...
  assets: [
    './assets/fonts'
  ],
};
```

其中 `fonts` 是存放 `.ttf` 文件的目录。

2. 把字体文件放进该目录。

3. 在终端中链接字体：

- React Native `>= 0.69`：

```sh
npx react-native-asset
```

- React Native `< 0.69`：

```sh
npx react-native link
```

4. 重启项目以刷新变更。

完成后就可以通过字体文件名对应的 `fontFamily` 使用它。

## 在主题中配置字体

> **注意** — 旧版 Material Design 2 的按平台字体配置（在 `configureFonts` 中分别传 `ios` / `android` / `web`）已不再支持。请使用下面的 Material Design 3 排版层级与 `configureFonts`。

### 排版层级

主题中的字体按 `variant` 组织，例如 `displayLarge` 或 `bodyMedium`，整个库的 `Text` 组件都使用这些层级。

不同平台的默认 `fontFamily` 不同：

```js
Platform.select({
  web: 'Roboto, "Helvetica Neue", Helvetica, Arial, sans-serif',
  ios: 'System',
  default: 'sans-serif', // 当 fontWeight 为 "500" 时使用 'sans-serif-medium'
}),
```

Material Design 3 的排版体系使用两个字族：

- **Brand**：Display、Headline 与 Title Large
- **Plain**：Title Medium/Small、Label 与 Body

默认主题对两个字族都使用平台默认字体。各层级的默认值如下：

| 变体 | 字号 | 字重 | 字距 | 行高 |
| --- | --- | --- | --- | --- |
| `displayLarge` | 57 | 400 | 0 | 64 |
| `displayMedium` | 45 | 400 | 0 | 52 |
| `displaySmall` | 36 | 400 | 0 | 44 |
| `headlineLarge` | 32 | 400 | 0 | 40 |
| `headlineMedium` | 28 | 400 | 0 | 36 |
| `headlineSmall` | 24 | 400 | 0 | 32 |
| `titleLarge` | 22 | 400 | 0 | 28 |
| `titleMedium` | 16 | 500 | 0.15 | 24 |
| `titleSmall` | 14 | 500 | 0.1 | 20 |
| `labelLarge` | 14 | 500 | 0.1 | 20 |
| `labelMedium` | 12 | 500 | 0.5 | 16 |
| `labelSmall` | 11 | 500 | 0.5 | 16 |
| `bodyLarge` | 16 | 400 | 0.5 | 24 |
| `bodyMedium` | 14 | 400 | 0.25 | 20 |
| `bodySmall` | 12 | 400 | 0.4 | 16 |
| `bodyMediumEmphasized` | 14 | 500 | 0.25 | 20 |

每个层级都可以单独覆盖任意字体属性，包括 `fontFamily`、`fontWeight`、`letterSpacing`、`lineHeight` 与 `fontSize`。

### 使用 configureFonts

**新增自定义层级**：准备包含全部字体属性的配置对象，把它作为 `config` 传进去，键名就是新的层级名：

```tsx
import * as React from 'react';
import { Platform } from 'react-native';
import { configureFonts, LightTheme, PaperProvider } from 'react-native-paper';
import App from './App';

const fontConfig = {
  customVariant: {
    fontFamily: Platform.select({
      web: 'Roboto, "Helvetica Neue", Helvetica, Arial, sans-serif',
      ios: 'System',
      default: 'sans-serif',
    }),
    fontWeight: '400',
    letterSpacing: 0.5,
    lineHeight: 22,
    fontSize: 20,
  },
} as const;

const theme = {
  ...LightTheme,
  fonts: configureFonts({ config: fontConfig }),
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

使用 TypeScript 时，需要创建一个接受自定义层级的 `Text` 组件：

```typescript
import { customText } from 'react-native-paper';

// 用它替代从 react-native-paper 导入的 Text
export const Text = customText<'customVariant'>();
```

**覆盖已有层级的部分属性**：把修改后的配置放在对应层级名下：

```js
import * as React from 'react';
import { configureFonts, LightTheme, PaperProvider } from 'react-native-paper';
import App from './App';

const fontConfig = {
  bodyLarge: {
    letterSpacing: 0.5,
    lineHeight: 22,
    fontSize: 20,
  },
};

const theme = {
  ...LightTheme,
  fonts: configureFonts({ config: fontConfig }),
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

**为所有层级统一覆盖某个属性**（例如 `fontFamily` 或 `letterSpacing`）：直接传入属性，不指定层级名：

```js
import * as React from 'react';
import { configureFonts, LightTheme, PaperProvider } from 'react-native-paper';
import App from './App';

const fontConfig = {
  fontFamily: 'NotoSans',
};

const theme = {
  ...LightTheme,
  fonts: configureFonts({ config: fontConfig }),
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

## 可变字体

React Native 虽然支持 `fontWeight` 与 `fontStyle`，但自定义字体在它上面有不少限制。使用[可变字体](https://fonts.google.com/knowledge/introducing_type/introducing_variable_fonts)尤其容易出问题，某些平台甚至无法渲染不同字重。

为了确保排版正确，建议把每个字重、字形的字体作为独立文件安装。如果仍然要使用可变字体，请在你的应用支持的所有平台上逐一验证渲染效果。