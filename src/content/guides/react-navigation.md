---
title: 与 React Navigation 集成
description: 用 Paper 的 Appbar 替换 Stack 默认头部，加入返回按钮与菜单。
section: 导航
order: 1
minutes: 8
---

## 前置条件

- `react-native-paper`
- `react-navigation`

以下内容假设两者都已安装，否则请先阅读 [快速开始](/guides/getting-started)与 [React Navigation 入门](https://reactnavigation.org/docs/getting-started/)。

## Stack Navigator

从一个基本的导航栈开始。Stack Navigator 负责页面之间的转场与历史记录；在只有单个栈的应用里，它的行为类似浏览器的导航状态。用户进入新页面或返回时，页面会入栈与出栈。

先创建两个页面：主页 `Home` 与详情页 `Details`。

```js
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

此时导航栈会根据状态渲染 `HomeScreen` 或 `DetailsScreen`。先实现这两个组件：

```js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function HomeScreen() {
  return (
    <View style={style.container}>
      <Text>Home Screen</Text>
    </View>
  );
}

function DetailsScreen() {
  return (
    <View style={style.container}>
      <Text>Details Screen</Text>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
```

要从 `HomeScreen` 跳到 `DetailsScreen`，可以使用 `Stack.Screen` 提供给页面组件的 `navigation` 对象：

```js
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';

function HomeScreen({ navigation }) {
  return (
    <View style={style.container}>
      <Text>Home Screen</Text>
      <Button mode="filled" onPress={() => navigation.navigate('Details')}>
        Go to details
      </Button>
    </View>
  );
}
```

### 加入 AppBar

可以通过 `screenOptions.header` 替换 Stack 的默认头部：

```js
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          header: (props) => <CustomNavigationBar {...props} />,
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

用 `Appbar` 实现 `CustomNavigationBar`：

```js
import { Appbar } from 'react-native-paper';

export default function CustomNavigationBar() {
  return (
    <Appbar.Header>
      <Appbar.Content title="My awesome app" />
    </Appbar.Header>
  );
}
```

标题目前是硬编码的。可以通过 `@react-navigation/elements` 的 `getHeaderTitle` 自动取得当前页面的标题：

```js
import { Appbar } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';

export default function CustomNavigationBar({ route, options }) {
  const title = getHeaderTitle(options, route.name);

  return (
    <Appbar.Header>
      <Appbar.Content title={title} />
    </Appbar.Header>
  );
}
```

此时头部还没有返回按钮。检查导航栏是否收到 `back` 属性：如果有，说明当前页面之下还有页面，应该渲染返回按钮。

```js
import { Appbar } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';

export default function CustomNavigationBar({
  navigation,
  route,
  options,
  back,
}) {
  const title = getHeaderTitle(options, route.name);

  return (
    <Appbar.Header>
      {back ? <Appbar.BackAction onPress={navigation.goBack} /> : null}
      <Appbar.Content title={title} />
    </Appbar.Header>
  );
}
```

### 在 Appbar 中加入更多操作

另一个常见模式是“菜单”按钮：借助 `Menu` 组件，可以在 Appbar 中加入一个精致的弹出菜单。需要做三件事：

- 渲染 `Menu` 组件；
- 把 `Appbar.Action` 传给它的 `anchor` 属性；
- 用状态控制菜单的显示与隐藏。

> **注意** — 要让 `Menu` 正常工作，记得用 `PaperProvider` 包裹根组件。

```js
import { PaperProvider } from 'react-native-paper';

<PaperProvider>
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        header: (props) => <CustomNavigationBar {...props} />,
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  </NavigationContainer>
</PaperProvider>;
```

如果只想在 `HomeScreen` 显示菜单，可以继续用 `back` 判断：

```js
import React from 'react';
import { Appbar, Menu } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';

export default function CustomNavigationBar({
  navigation,
  route,
  options,
  back,
}) {
  const [visible, setVisible] = React.useState(false);
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const title = getHeaderTitle(options, route.name);

  return (
    <Appbar.Header>
      {back ? <Appbar.BackAction onPress={navigation.goBack} /> : null}
      <Appbar.Content title={title} />
      {!back ? (
        <Menu
          visible={visible}
          onDismiss={closeMenu}
          anchor={<Appbar.Action icon="dots-vertical" onPress={openMenu} />}
        >
          <Menu.Item
            onPress={() => console.log('Option 1 was pressed')}
            title="Option 1"
          />
          <Menu.Item
            onPress={() => console.log('Option 2 was pressed')}
            title="Option 2"
          />
          <Menu.Item
            onPress={() => console.log('Option 3 was pressed')}
            title="Option 3"
            disabled
          />
        </Menu>
      ) : null}
    </Appbar.Header>
  );
}
```

至此，头部已经包含页面切换所需的一切，并且能在主页访问额外的菜单。Paper 的 Material Appbar 与 React Navigation 组合，可以很轻松地做出既好看又好用的应用。