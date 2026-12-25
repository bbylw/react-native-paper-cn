---
title: 与 React Navigation 搭配主题
description: 合并 Paper 与 React Navigation 的主题对象，用同一个 Provider 控制导航与组件的配色，并支持动态切换深色模式。
section: 导航
order: 2
minutes: 8
---

本指南介绍如何让 React Native Paper 与 React Navigation 共享一套主题。

提供不同的主题选项，尤其是深色与浅色，已经是现代应用的常见需求。两个库都内置了可配置的主题，关键是把它们组合起来。

## 主题适配

### Material Design 3

Paper 遵循 Material Design 3（Material You）的颜色体系，与 React Navigation 的默认主题结构不同。

为了简化适配，可以使用 `adaptNavigationTheme`：它接收两种模式的导航主题，返回按 Material Design 3 调整后的等价主题。

```ts
import {
  DarkTheme as ReactNavigationDarkTheme,
  DefaultTheme as ReactNavigationDefaultTheme,
} from '@react-navigation/native';
import { adaptNavigationTheme } from 'react-native-paper';

const { LightTheme: NavigationLightTheme, DarkTheme: NavigationDarkTheme } =
  adaptNavigationTheme({
    reactNavigationLight: ReactNavigationDefaultTheme,
    reactNavigationDark: ReactNavigationDarkTheme,
  });
```

`adaptNavigationTheme` 会把 React Navigation 的 `card` 颜色映射到 `surfaceContainer`。5.x 中使用的是 `elevation.level2`：在 `LightTheme` 与 `DarkTheme` 下颜色相同，但如果自定义主题曾通过修改 `elevation.level2` 来改变导航卡片，现在需要修改 `surfaceContainer`。

Paper 也导出两种模式的 Material Design 3 主题：

```js
import { LightTheme, DarkTheme } from 'react-native-paper';
```

## 合并主题对象

两个库都需要在应用入口使用各自的 Provider。React Navigation 使用 `NavigationContainer`，它的 `theme` 属性可选；Paper 使用 `PaperProvider`。

```js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Card, Text, List, PaperProvider } from 'react-native-paper';

const Stack = createNativeStackNavigator();

const title = 'Card title';
const content = 'Card content';

const HomeScreen = ({ navigation }) => (
  <Card
    accessibilityLabel={`Open ${title}`}
    onPress={() =>
      navigation?.push('Details', {
        title,
        content,
      })
    }
    title={title}
    content={
      <Card.Content>
        <Text variant="bodyMedium">{content}</Text>
      </Card.Content>
    }
  />
);

const DetailsScreen = (props) => {
  const { title, content } = props?.route?.params;
  return (
    <List.Section>
      <List.Subheader>{title}</List.Subheader>
      <List.Item title={content} />
    </List.Section>
  );
};

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Details" component={DetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
```

目标是把两个主题合并，从而在一个地方控制整个应用的主题。

### 合并对象

用对象展开合并即可。React Navigation 7 的主题也有 `fonts`，键名是 Paper 不使用的 `regular`、`medium`、`bold` 与 `heavy`，因此 `fonts` 也要像 `colors` 一样合并；否则 React Navigation 的 `fonts` 会覆盖 Paper 的字体配置。

```js
import {
  NavigationContainer,
  DarkTheme as ReactNavigationDarkTheme,
  DefaultTheme as ReactNavigationDefaultTheme,
} from '@react-navigation/native';
import {
  DarkTheme as PaperDarkTheme,
  LightTheme as PaperLightTheme,
  adaptNavigationTheme,
} from 'react-native-paper';

const { LightTheme: NavigationLightTheme, DarkTheme: NavigationDarkTheme } =
  adaptNavigationTheme({
    reactNavigationLight: ReactNavigationDefaultTheme,
    reactNavigationDark: ReactNavigationDarkTheme,
  });

const CombinedDefaultTheme = {
  ...PaperLightTheme,
  ...NavigationLightTheme,
  colors: {
    ...PaperLightTheme.colors,
    ...NavigationLightTheme.colors,
  },
  fonts: {
    ...PaperLightTheme.fonts,
    ...NavigationLightTheme.fonts,
  },
};

const CombinedDarkTheme = {
  ...PaperDarkTheme,
  ...NavigationDarkTheme,
  colors: {
    ...PaperDarkTheme.colors,
    ...NavigationDarkTheme.colors,
  },
  fonts: {
    ...PaperDarkTheme.fonts,
    ...NavigationDarkTheme.fonts,
  },
};
```

## 把主题传给 Provider

合并之后，两个库就能从同一个来源读取主题。把合并结果分别传给两个 Provider：

```js
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider theme={CombinedDarkTheme}>
      <NavigationContainer theme={CombinedDarkTheme}>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Details" component={DetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
```

## 自定义主题

不必局限于两个库的默认主题，它们都支持自定义：

- [React Navigation 主题](https://reactnavigation.org/docs/themes/)
- [React Native Paper 主题](/guides/theming)

## 用 React Context 动态切换主题

实际应用不会永远停留在深色模式，需要能动态切换。用一个 Context 保存偏好，并在 Provider 外层管理状态：

```js
import React from 'react';

export const PreferencesContext = React.createContext({
  toggleTheme: () => {},
  isThemeDark: false,
});
```

在应用入口维护状态，并把对应的合并主题传给两个 Provider：

```js
import React from 'react';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { PreferencesContext } from './PreferencesContext';

export default function App() {
  const [isThemeDark, setIsThemeDark] = React.useState(false);
  const theme = isThemeDark ? CombinedDarkTheme : CombinedDefaultTheme;

  const preferences = React.useMemo(
    () => ({
      toggleTheme: () => setIsThemeDark((dark) => !dark),
      isThemeDark,
    }),
    [isThemeDark]
  );

  return (
    <PreferencesContext.Provider value={preferences}>
      <PaperProvider theme={theme}>
        <NavigationContainer theme={theme}>
          {/* 导航栈 */}
        </NavigationContainer>
      </PaperProvider>
    </PreferencesContext.Provider>
  );
}
```

在需要切换的界面里读取 Context：

```js
import React from 'react';
import { Switch } from 'react-native-paper';
import { PreferencesContext } from './PreferencesContext';

export function ThemeToggle() {
  const { toggleTheme, isThemeDark } = React.useContext(PreferencesContext);

  return <Switch value={isThemeDark} onValueChange={toggleTheme} />;
}
```

这样 Paper 组件与 React Navigation 的界面元素会同时切换，不会出现一边深色、一边浅色。