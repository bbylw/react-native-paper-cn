---
title: RTL 支持
description: 在阿拉伯语、希伯来语等从右到左的语言中，正确设置 Paper 的文字方向与逻辑间距。
section: 外观
order: 5
minutes: 6
---

React Native Paper 支持阿拉伯语、希伯来语等语言的从右到左（RTL）布局。

## 工作方式

在原生平台上，Paper 默认从 `I18nManager.getConstants().isRTL` 读取书写方向，因此首次渲染就会沿用项目现有的 RTL 配置。配置方法见 [I18nManager 文档](http://reactnative.dev/docs/i18nmanager)与 [Expo 的 RTL 支持说明](https://docs.expo.dev/guides/localization/#enabling-rtl-support)。

Web 与原生平台不同，RTL 不是全局设置的。`I18nManager.getConstants().isRTL` 在 [React Native Web](https://necolas.github.io/react-native-web/) 中不生效。要全局启用 RTL，可以在 `html` 元素上设置 `dir`：

```html
<html dir="rtl">
  <!-- 应用内容 -->
</html>
```

然后通过 `PaperProvider` 的 `direction` 属性或 `LocaleProvider` 告诉 Paper 当前书写方向。

> **注意** — `PaperProvider` 的 `direction` 只是告知 Paper 应用中的文字方向，它本身不会改变文字方向。如果要支持 RTL 语言，请务必把它设置为应用中实际配置的方向；方向不匹配时，布局可能出错。

在 Web 上，`Text` 会对齐到书写方向的起始侧，因此 `direction` 为 `rtl` 时文本右对齐。Android 与 iOS 上，React Native 已经会在 RTL 布局中把 `left` 文本对齐到右侧；`style` 中的 `textAlign` 仍然优先。

> **注意** — Paper 的组件使用逻辑间距（`marginStart`、`paddingStart`、`paddingEnd`），因此会在 RTL 下自动镜像。React Native Web 从自己的 locale 上下文解析这些属性，而该上下文来自 `dir` 属性或 `LocaleProvider`，不是 `html` 上的 `dir`。在 Web 上，请用 `LocaleProvider` 包裹应用（或需要 RTL 的部分），间距才会镜像。
>
> 在 Android 与 iOS 上，Yoga 中 `paddingStart`/`marginStart` 的优先级高于 `paddingLeft`/`marginLeft`。覆盖 Paper 组件的间距时，请使用逻辑属性（例如 `contentStyle={{ paddingStart: 80 }}`），不要使用物理属性。

## 为整个应用设置方向

给 `PaperProvider` 传 `direction`。默认值取决于 `I18nManager.getConstants().isRTL`：为 `true` 时是 `'rtl'`，否则是 `'ltr'`。

支持的值：

- `'ltr'`：从左到右，适用于英语、法语等。
- `'rtl'`：从右到左，适用于阿拉伯语、希伯来语等。

```js
import * as React from 'react';
import { PaperProvider } from 'react-native-paper';
import App from './App';

export default function Main() {
  return (
    <PaperProvider direction="rtl">
      <App />
    </PaperProvider>
  );
}
```

嵌套的 `PaperProvider` 不会继承上层的方向。没有自己的 `direction` 时，它会回退到 `I18nManager`，而 Web 上该值始终是从左到右，因此其中的 Paper 组件会按 LTR 渲染。请给嵌套的 `PaperProvider` 也传入 `direction`；如果那部分只需要不同主题，可以改用 [`ThemeProvider`](/guides/theming#为应用的一部分应用主题)。

## 为子树覆盖方向

用 `LocaleProvider` 可以只改变组件树中某个部分的方向，而不影响其他区域：

```js
import * as React from 'react';
import { LocaleProvider } from 'react-native-paper';

export default function ArabicSection({ children }) {
  return (
    <LocaleProvider direction="rtl">
      {/* 这里的 Paper 组件使用 RTL 方向 */}
      {children}
    </LocaleProvider>
  );
}
```

在 Web 上，`LocaleProvider` 还会把它所在的子树按该方向布局，包括菜单、对话框等通过 `Portal` 打开的内容。它会渲染一个不参与布局的 `dir` 包装元素，因此无需自行设置 `dir`。

在 Android 与 iOS 上，`I18nManager` 决定整个应用的布局方向，`LocaleProvider` 不会改变它，只改变 Paper 组件读取的方向。子树中的行与 `start`/`end` 样式仍保持应用方向。要让子树也按相同方向布局，请再用一个设置了 [`direction`](https://reactnative.dev/docs/layout-props#direction) 样式的 `View` 包裹：

```js
import * as React from 'react';
import { View } from 'react-native';
import { LocaleProvider } from 'react-native-paper';

export default function ArabicSection({ children }) {
  return (
    <LocaleProvider direction="rtl">
      <View style={{ direction: 'rtl' }}>
        {/* 这里的 Paper 组件使用 RTL 方向与布局 */}
        {children}
      </View>
    </LocaleProvider>
  );
}
```

反过来也成立：在 RTL 应用中，`direction: 'ltr'` 可以布局一个从左到右的子树。

这个 `View` 影响不到 Paper 通过 `Portal` 打开的内容，因为它们渲染在包装元素之外的 portal host 中。子树中打开的 `Dialog` 仍然读取子树的方向，但布局方向仍然是应用的。需要让标题、内容与操作也按该方向排列时，把同样的 `direction` 样式传给 `Dialog`：

```js
import * as React from 'react';
import { Button, Dialog, Text } from 'react-native-paper';

export default function ArabicDialog({ visible, onDismiss }) {
  return (
    <Dialog
      visible={visible}
      onDismiss={onDismiss}
      title="Alert"
      content={<Text>This is a right-to-left dialog</Text>}
      actions={[
        <Button key="ok" onPress={onDismiss}>
          OK
        </Button>,
      ]}
      style={{ direction: 'rtl' }}
    />
  );
}
```

## 读取当前方向

自己的组件可以通过 `useLocale` Hook 读取方向：

```js
import * as React from 'react';
import { useLocale } from 'react-native-paper';

function MyComponent() {
  const { direction } = useLocale();

  // 根据 direction 处理
}
```