---
title: 使用 Jest 测试
description: 为 Paper 6 的 ES 模块与 Reanimated 动画配置 Jest，并正确测试 NavigationBar。
section: 工程
order: 1
minutes: 6
---

React Native Paper 6 以 ES 模块发布，并使用 Reanimated 做动画，因此 Jest 在渲染 Paper 组件之前需要一点配置。先选择适合你的项目的配置，再把组件放在 `PaperProvider` 下渲染。

## Expo

使用 `jest-expo` preset 时，加入 Reanimated 的 Jest resolver：

```json
{
  "jest": {
    "preset": "jest-expo",
    "resolver": "react-native-reanimated/jest/resolver"
  }
}
```

Reanimated 从 4.7.0 开始提供这个 resolver，Expo SDK 58 安装的是 4.7。SDK 56 安装 Reanimated 4.3，SDK 57 安装 4.5，在这两个 SDK 上 Jest 会报 `Module react-native-reanimated/jest/resolver in the resolver option was not found.`。此时改用 `react-native-worklets` 的 resolver：

```json
{
  "jest": {
    "preset": "jest-expo",
    "resolver": "react-native-worklets/jest/resolver"
  }
}
```

## Community CLI

使用 React Native 的 Jest preset 时，需要加入 Reanimated 的 resolver，让 Jest 转译 Paper 及其依赖，并转译图标字体，使 `@react-native-vector-icons/material-design-icons` 可以加载：

```js
// jest.config.js
module.exports = {
  preset: '@react-native/jest-preset',
  resolver: 'react-native-reanimated/jest/resolver',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|react-native-paper|react-native-reanimated|react-native-worklets|@react-native-vector-icons)/)',
  ],
  transform: {
    '\\.ttf$': '@react-native/jest-preset/jest/assetFileTransformer.js',
  },
};
```

没有 `transformIgnorePatterns` 时，每个引入 Paper 的测试都会报 `SyntaxError: Unexpected token 'export'`；没有 `.ttf` 转译时，图标会警告未安装 `@react-native-vector-icons/material-design-icons` 并显示占位图。`babel.config.js` 里也必须包含 Worklets 的 Babel 插件，见[快速开始](/guides/getting-started#安装)。

上面的 `transformIgnorePatterns` 会替换项目原有的配置。如果原配置已经让 Jest 转译其他包（例如 `@react-navigation/native`），这些包会同样报 `SyntaxError`。请把 Paper 相关的包追加到原配置中：

```diff
 transformIgnorePatterns: [
-  'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation)/)',
+  'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-native-paper|react-native-reanimated|react-native-worklets|@react-native-vector-icons)/)',
 ],
```

Reanimated 从 4.7.0 开始提供 Jest resolver。使用更旧版本（例如 React Native 0.81 上的 4.3）时，请改用 `react-native-worklets` 的 resolver。React Native 0.81 上 preset 仍叫 `react-native`：

```js
// jest.config.js
module.exports = {
  preset: 'react-native',
  resolver: 'react-native-worklets/jest/resolver',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|react-native-paper|react-native-reanimated|react-native-worklets|@react-native-vector-icons)/)',
  ],
  transform: {
    '\\.ttf$': 'react-native/jest/assetFileTransformer.js',
  },
};
```

## Gesture Handler 3

安装 `react-native-worklets` 后，React Native Gesture Handler 3 会读取 Worklets 的 UI runtime，而 Paper 6 本身就需要 Worklets。Jest resolver 会加载 Worklets 的 Web 代码，因此任何加载 Gesture Handler 的测试都会失败：`[Worklets] getUIRuntimeHolder is not supported on web.`。其他读取 Worklets UI runtime 的库也一样。

在 `setupFiles` 中 mock Worklets：

```js
// jest.config.js
module.exports = {
  // ...
  setupFiles: ['<rootDir>/jest.setup.js'],
};
```

```js
// jest.setup.js
jest.mock('react-native-worklets', () => ({
  ...require('react-native-worklets/lib/module/mock'),
  isUIRuntime: () => false,
}));
```

Expo 项目把 `setupFiles` 加到 `package.json` 的 `jest` 字段。Worklets 0.13.0 与 0.14.1 提供了这里加载的 mock。

## 编写测试

把 Paper 组件放在 `PaperProvider` 中渲染，例如使用 React Native Testing Library 的 `wrapper` 选项。迁移指南里也说明了 [`PaperProvider` 是必需的](/guides/migration#paperprovider-是必需的)。

```tsx
import { render, screen } from '@testing-library/react-native';
import { Button, PaperProvider } from 'react-native-paper';

test('shows the button', async () => {
  await render(<Button onPress={() => {}}>Save</Button>, {
    wrapper: PaperProvider,
  });

  expect(screen.getByText('Save')).toBeOnTheScreen();
});
```

TypeScript 6 默认不再包含所有已安装的 `@types` 包，测试文件可能报 `Cannot find name 'test'`。请在覆盖测试文件的 `tsconfig.json` 的 `compilerOptions` 中加入 `"types": ["jest"]`。

### NavigationBar

`NavigationBar` 在收到第一次布局事件之前会忽略按压，而 Jest 不会自动发送布局事件。按下标签之前，先在导航栏上触发一次：

```tsx
import { fireEvent, render, screen } from '@testing-library/react-native';
import { NavigationBar, PaperProvider } from 'react-native-paper';

const routes = [
  { key: 'home', title: 'Home', focusedIcon: 'home' },
  { key: 'settings', title: 'Settings', focusedIcon: 'cog' },
];

test('switches tabs', async () => {
  const onTabPress = jest.fn();

  await render(
    <NavigationBar
      testID="navigation-bar"
      navigationState={{ index: 0, routes }}
      onTabPress={onTabPress}
    />,
    { wrapper: PaperProvider }
  );

  await fireEvent(screen.getByTestId('navigation-bar'), 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width: 393, height: 64 } },
  });
  await fireEvent.press(screen.getByText('Settings'));

  expect(onTabPress).toHaveBeenCalledTimes(1);
});
```

两个 preset 都按 iOS 渲染，标签的角色是 `button`。在 Android 与 Web 上，角色是 `tab`。