---
title: 主题
description: 用 PaperProvider、主题对象与 Material You 动态配色控制颜色、形状、字体和动效；6.0 新增 shapes、reduceMotion 与 ThemeProvider。
section: 外观
order: 1
minutes: 14
---

> **说明** — 如果要在 Android 上观察浅色与深色切换的效果，请确认开发者选项中的“强制深色”（Override force-dark）没有被开启。

## 为整个应用设置主题

Paper 导出 `PaperProvider` 来支持自定义主题。用包裹根组件的方式，让所有组件都能读到主题：

```js
import * as React from 'react';
import { PaperProvider } from 'react-native-paper';
import App from './src/App';

export default function Main() {
  return (
    <PaperProvider>
      <App />
    </PaperProvider>
  );
}
```

不传 `theme` 时，Paper 会使用 [Material You（MD3）默认主题](https://github.com/callstack/react-native-paper/blob/main/src/theme/schemes/LightTheme.tsx)。

## 读取主题

用内置的 `useTheme()` Hook 读取主题变量：

```js
import * as React from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';

export default function PaymentScreen() {
  const theme = useTheme();

  return <View style={{ backgroundColor: theme.colors.primary }} />;
}
```

也可以使用库导出的 `withTheme()` 高阶组件。包裹后的组件会通过 `theme` 属性收到主题：

```js
import * as React from 'react';
import { View } from 'react-native';
import { withTheme } from 'react-native-paper';

function PaymentScreen({ theme }) {
  return <View style={{ backgroundColor: theme.colors.primary }} />;
}

export default withTheme(PaymentScreen);
```

## 主题里有什么

主题可以动态修改，所有组件会立即响应新主题。一个主题通常包含：

- `dark`（`boolean`）：当前是深色还是浅色主题。
- `shapes`（`object`）：组件的角半径，位于 `corner` 下，从 `extraSmall`（4）到 `extraExtraLarge`（48）。每个组件使用其中一个，例如 `Card` 使用 `medium`。`Button` 默认是全圆角；传入 `shape="square"` 后，它会使用与尺寸对应的角半径，默认的 `small` 尺寸对应 `medium`。
- `colors`（`object`）：界面各处使用的颜色。
- `fonts`（`object`）：各组件的字体样式，按文本层级（如 `labelMedium`）组织，包含 `fontFamily`、`letterSpacing`、`fontWeight`、`lineHeight` 与 `fontSize`。

### 颜色角色

Material 3 的颜色不是一组孤立色值，而是围绕主色、辅助色、三级色与中性色推导出的角色。常用的角色包括：

- 主色：`primary`、`onPrimary`、`primaryContainer`、`onPrimaryContainer`。主色用于 FAB、强调按钮、激活态，以及抬升表面的着色。
- 辅助色：`secondary`、`onSecondary`、`secondaryContainer`、`onSecondaryContainer`。用于筛选纸片等不那么突出的组件。
- 三级色：`tertiary`、`onTertiary`、`tertiaryContainer`、`onTertiaryContainer`。用于形成对比的强调元素，由团队自行决定使用方式。
- 中性色：`background`、`onBackground`、`surface`、`onSurface`。用于背景、表面与高强调文字。
- 中性变体：`surfaceVariant`、`onSurfaceVariant`、`outline`。用于中等强调文字、表面变体与描边。
- 错误语义色：`error`、`onError`、`errorContainer`、`onErrorContainer`。
- 表面色阶：`elevation` 下的 `level0` 至 `level5`。浅色主题依次是 `neutral96`、`neutral94`、`neutral92`、`neutral92`、`neutral90`，深色主题依次是 `neutral10`、`neutral12`、`neutral17`、`neutral17`、`neutral22`。
- 禁用态：`surfaceDisabled`、`onSurfaceDisabled`。
- 其他角色：`shadow`、`inverseOnSurface`、`inverseSurface`、`inversePrimary`、`backdrop`。

创建自定义主题时只需要提供想改的属性。`PaperProvider` 会把你的主题与默认主题深度合并，因此像 `shapes` 或 `motion` 这样的嵌套对象会保留未写出的键。

当主题设置 `dark: true` 时，Paper 会把它合并到 `DarkTheme` 上；否则合并到 `LightTheme`。本文示例仍然展开 `LightTheme` 或 `DarkTheme`：这会同时设置 `dark`，并在 TypeScript 中让主题对象获得完整的 `Theme` 形状。没有使用 TypeScript 时，嵌套展开（如 `...LightTheme.colors`）是可选的。

## 减少动效

`PaperProvider` 接受 `reduceMotion` 属性，类型为 `ReduceMotionPreference`，用于统一开关 Paper 的动画：

- `'auto'`（默认）：跟随设备的“减少动态效果”设置，通过 React Native 的 [AccessibilityInfo API](https://reactnative.dev/docs/accessibilityinfo) 读取。
- `'on'`：关闭 Paper 的动画。
- `'off'`：保持动画开启，即使设备设置已打开减少动效。

无论是否传入自定义主题，行为都一致。使用 `'auto'` 时，Paper 从应用启动时的设备设置开始，并持续跟随之后的变化。

减少动效开启后，组件会跳过动画。少数元素仍会移动：`ActivityIndicator` 的旋转、不确定态 `ProgressBar`，以及 Web 上的 `TouchableRipple` 涟漪。

在测试和截图里，可以始终传入 `reduceMotion="on"`，不受设备设置影响：

```js
import * as React from 'react';
import { PaperProvider } from 'react-native-paper';
import App from './src/App';

export default function Main() {
  return (
    <PaperProvider reduceMotion="on">
      <App />
    </PaperProvider>
  );
}
```

如果自己的组件也想遵循同一偏好，使用 `useReduceMotion()` Hook。它在减少动效开启时返回 `true`。Reanimated 的动画也会自行跟随设备设置，因此需要给它 `ReduceMotion.Never`，把选择权交给 Hook：

```js
import * as React from 'react';
import { useReduceMotion } from 'react-native-paper';
import Animated, { ReduceMotion, SlideInDown } from 'react-native-reanimated';

const slideIn = SlideInDown.reduceMotion(ReduceMotion.Never);

export default function Toast({ children }) {
  const reduceMotion = useReduceMotion();

  return (
    <Animated.View entering={reduceMotion ? undefined : slideIn}>
      {children}
    </Animated.View>
  );
}
```

## 扩展主题

在主题里保留自己的属性完全受支持：

```js
import * as React from 'react';
import { LightTheme, PaperProvider } from 'react-native-paper';
import App from './src/App';

const theme = {
  ...LightTheme,
  myOwnProperty: true,
  colors: {
    ...LightTheme.colors,
    myOwnColor: '#BADA55',
  },
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

## 生成动态配色

动态配色可以基于一个源色生成 `lightScheme` 与 `darkScheme` 两套方案，遵循 Material Design 3 的颜色体系，并覆盖 Paper 主题所需的颜色结构。源色会被转换成一组色调，再映射到各个颜色角色。

生成配色后，把方案传给 `theme.colors`：

```jsx
import * as React from 'react';
import { LightTheme, PaperProvider } from 'react-native-paper';
import App from './src/App';

const theme = {
  ...LightTheme,
  colors: yourGeneratedLightOrDarkScheme.colors,
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

### 跟随系统动态配色

Paper 通过 `DynamicLightTheme` 与 `DynamicDarkTheme` 内置支持 Android 动态配色。它们使用 React Native 的 `PlatformColor` API，把 Material Design 3 的颜色角色映射到 Android 系统颜色，用户修改系统调色板后应用会自动跟随。

在 Android 12 与 13（API 31 至 33）上，部分角色没有系统颜色，会保留 `LightTheme` 与 `DarkTheme` 的值：`error`、`onError`、`errorContainer`、`onErrorContainer`、`background`、`surface`、`surfaceBright`、`surfaceDim`、`surfaceContainer` 与 `surfaceContainerHigh`，浅色主题下还包括 `surfaceContainerLow`，深色主题下还包括 `surfaceContainerLowest` 与 `surfaceContainerHighest`。从 Android 14（API 34）开始，这些角色也会跟随系统。

动态主题在所有 Android 版本上都会保留 `LightTheme` 与 `DarkTheme` 的 `elevation` 色阶，因为它们没有对应的系统颜色。因此没有 `backgroundColor` 的 `Surface`、抬升的 `Card`，以及读取 `colors.elevation.level1` 到 `level5` 的自定义样式不会跟随系统调色板。若想让表面跟随系统颜色，请改用 `surfaceContainer` 系列角色，例如 `level1` 对应 `surfaceContainerLow`，`level2` 对应 `surfaceContainer`。

> **提示** — 动态配色需要 Android 12（API 31）及以上。更旧的 Android 版本与其他平台会回退到默认的 `LightTheme` / `DarkTheme`。

```tsx
import { useColorScheme } from 'react-native';
import {
  DynamicDarkTheme,
  DynamicLightTheme,
  PaperProvider,
} from 'react-native-paper';
import App from './src/App';

export default function Main() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <PaperProvider theme={isDarkMode ? DynamicDarkTheme : DynamicLightTheme}>
      <App />
    </PaperProvider>
  );
}
```

如果要在不支持动态配色的平台上保留自己的主题，可以检查 `isDynamicColorSupported`。它是 Paper 导出的布尔值：Android 12（API 31）及以上为 `true`，更旧的 Android 与其他平台为 `false`。

```tsx
import { useColorScheme } from 'react-native';
import {
  DarkTheme,
  DynamicDarkTheme,
  DynamicLightTheme,
  isDynamicColorSupported,
  LightTheme,
  PaperProvider,
} from 'react-native-paper';
import App from './src/App';

const myLightTheme = {
  ...LightTheme,
  colors: { ...LightTheme.colors, primary: '#8E24AA' },
};

const myDarkTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, primary: '#CE93D8' },
};

const lightTheme = isDynamicColorSupported ? DynamicLightTheme : myLightTheme;
const darkTheme = isDynamicColorSupported ? DynamicDarkTheme : myDarkTheme;

export default function Main() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <PaperProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <App />
    </PaperProvider>
  );
}
```

## 适配 React Navigation 主题

`adaptNavigationTheme` 接收现有的 React Navigation 主题，返回一套使用 Material Design 3 颜色的导航主题。把它传给 `NavigationContainer`，React Navigation 的界面元素就会和 Paper 使用同一套配色。

```ts
adaptNavigationTheme(themes);
```

`themes` 支持以下键：

- `reactNavigationLight`：React Navigation 的浅色主题。
- `reactNavigationDark`：React Navigation 的深色主题。
- `materialLight`：Paper 的浅色主题。
- `materialDark`：Paper 的深色主题。

```ts
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  PaperProvider,
  LightTheme as PaperLightTheme,
  adaptNavigationTheme,
} from 'react-native-paper';

const Stack = createNativeStackNavigator();

const { LightTheme: NavigationLightTheme } = adaptNavigationTheme({
  reactNavigationLight: DefaultTheme,
});

export default function App() {
  return (
    <PaperProvider theme={PaperLightTheme}>
      <NavigationContainer theme={NavigationLightTheme}>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Details" component={DetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
```

> **React Navigation 7** — 从 `react-navigation@7.0.0` 开始，`adaptNavigationTheme` 会同时覆盖导航主题的字体：`regular` 使用 `bodyMedium`，`medium` 使用 `titleMedium`，`bold` 使用 `headlineSmall`，`heavy` 使用 `headlineLarge`。

更完整的导航主题组合方式，见[与 React Navigation 搭配使用主题](/guides/theming-with-react-navigation)。

## TypeScript

修改内置主题的属性值时，TypeScript 默认就能工作。扩展属性或修改类型时会复杂一些，有两种受支持的方式：

1. **简单的内置主题覆盖**：只改值，整体结构不变。
2. **高级主题覆盖**：新增属性，或改变内置结构。

### 简单的内置主题覆盖

传入与默认主题结构相同的主题对象即可：

```js
import * as React from 'react';
import { LightTheme, PaperProvider } from 'react-native-paper';
import App from './src/App';

const theme = {
  ...LightTheme,
  shapes: {
    corner: {
      largeIncreased: 10,
    },
  },
  colors: {
    primary: '#3498db',
    secondary: '#f1c40f',
    tertiary: '#a1b2c3',
  },
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

`Theme` 类型要求所有键都存在，不适合直接标注部分主题变量。请把变量标注为 `ProviderProps['theme']`，也就是 `PaperProvider`、`ThemeProvider` 与 Paper 组件 `theme` 属性使用的类型：

```tsx
import * as React from 'react';
import { PaperProvider, type ProviderProps } from 'react-native-paper';
import App from './src/App';

const theme: ProviderProps['theme'] = {
  colors: {
    primary: 'tomato',
  },
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

该类型包含 `undefined`。如果变量必须始终持有主题，请使用 `NonNullable<ProviderProps['theme']>`。

### 高级主题覆盖

需要新增属性或改变内置结构时：

1. 把主题覆盖传给 `PaperProvider`。

```ts
import * as React from 'react';
import { LightTheme, PaperProvider } from 'react-native-paper';
import App from './src/App';

const theme = {
  ...LightTheme,
  custom: 'property',
  colors: {
    ...LightTheme.colors,
    brandPrimary: '#fefefe',
    brandSecondary: 'red',
  },
};

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

2. 在项目里创建一个带类型的 `useAppTheme()` Hook。

```ts
import * as React from 'react';
import { LightTheme, PaperProvider, useTheme } from 'react-native-paper';
import App from './src/App';

const theme = {
  ...LightTheme,
  custom: 'property',
  colors: {
    ...LightTheme.colors,
    brandPrimary: '#fefefe',
    brandSecondary: 'red',
  },
};

export type AppTheme = typeof theme;

export const useAppTheme = () => useTheme<AppTheme>();

export default function Main() {
  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

3. 在组件中使用 `useAppTheme()`。

```ts
import * as React from 'react';
import { View } from 'react-native';
import { useAppTheme } from './App';

export default function HomeScreen() {
  const {
    colors: { brandPrimary },
  } = useAppTheme();

  return <View style={{ backgroundColor: brandPrimary }}>...</View>;
}
```

## Material Design 3

React Native Paper 只提供 Material Design 3（Material You）。通过扩展 `LightTheme` 或 `DarkTheme` 定制默认体验即可。

## 为应用的一部分设置主题

要改变应用中某个区域内所有组件的主题，用 `ThemeProvider` 包裹该区域。与组件的 `theme` 属性一样，它的主题会深度合并到上层主题，只需传入想改的键：

```js
import * as React from 'react';
import { Button, ThemeProvider } from 'react-native-paper';

export default function CheckoutActions() {
  return (
    <ThemeProvider theme={{ colors: { primary: 'tomato' } }}>
      <Button>Pay</Button>
      <Button mode="outlined">Cancel</Button>
    </ThemeProvider>
  );
}
```

与 `PaperProvider` 不同，`ThemeProvider` 不会根据 `dark` 在 `LightTheme` 与 `DarkTheme` 之间选择。若要让局部显示深色主题，请直接传入 `DarkTheme`。

## 为单个组件应用主题

想改变某个组件的主题时，可以直接给组件传 `theme` 属性。它会与 `PaperProvider` 的主题合并：

```js
import * as React from 'react';
import { Button } from 'react-native-paper';

export default function ButtonExample() {
  return (
    <Button shape="square" theme={{ shapes: { corner: { medium: 15 } } }}>
      Press me
    </Button>
  );
}
```

## 统一改造某个组件的所有实例

有时你希望某个组件在所有地方都换一种样式，但不想修改 `theme`，以免影响其他组件。例如，只想改所有按钮的字体，而不改 `theme.fonts.labelLarge`。

Paper 没有单独的 API，因为用组件封装就能做到：

```js
import * as React from 'react';
import { Button } from 'react-native-paper';

export default function FancyButton(props) {
  return (
    <Button
      theme={{ fonts: { labelLarge: { letterSpacing: 1 } } }}
      {...props}
    />
  );
}
```

之后在所有地方用 `FancyButton` 替代 Paper 的 `Button` 即可。

## 深色主题

从 3.0 开始，深色主题遵循 [Material Design 指南](https://material.io/design/color/dark-theme.html)。与浅色主题不同，`Appbar`、`NavigationBar` 等大组件默认使用 `surface` 而不是 `primary`。深色主题会按表面的海拔叠加不同透明度的白色，以便在深色背景上表达层次；只靠阴影在深色表面上几乎不可见。

不传自定义主题时，Paper 会根据设备设置自动切换默认主题与默认深色主题。

`PaperProvider` 只有**没有收到 `theme`** 时才跟随设备设置。传入 `theme` 后，只有当主题设置 `dark: true` 时才使用 `DarkTheme`。因此像 `theme={{ colors: { primary: '#8E24AA' } }}` 这样只改颜色的主题，在深色模式下仍然是浅色。嵌套的 `PaperProvider` 也不会读取上层主题，它在深色应用里仍然保持浅色。

如果希望自定义主题跟随设备设置，请用 React Native 的 [`useColorScheme()`](https://reactnative.dev/docs/usecolorscheme) 选择 `LightTheme` 或 `DarkTheme`，再展开你的颜色：

```tsx
import * as React from 'react';
import { useColorScheme } from 'react-native';
import { DarkTheme, LightTheme, PaperProvider } from 'react-native-paper';
import App from './src/App';

export default function Main() {
  const base = useColorScheme() === 'dark' ? DarkTheme : LightTheme;
  const theme = { ...base, colors: { ...base.colors, primary: '#8E24AA' } };

  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}
```

## 注意事项

`PaperProvider` 通过 React 的 Context API 提供主题，因此组件必须位于同一个组件树中。部分 React Native 组件（例如 `Modal`）会渲染到另一棵树，里面的组件读不到主题。解决方式是用 `withTheme` 取得主题后作为属性传入，或用 `ThemeProvider` 重新提供。

Paper 自己的 `Modal` 组件已经处理了这种情况，无需额外操作。