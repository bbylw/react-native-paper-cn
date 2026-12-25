---
title: 导航栏
description: 用 NavigationBar 与 React Navigation 组合出 Material 3 底部标签栏，包括 Expo Router（SDK 58）的接法。
section: 导航
order: 3
minutes: 7
---

Material 3 底部标签栏由两部分组成：

- `@react-navigation/bottom-tabs` 负责路由、状态与页面配置。
- `NavigationBar` 负责渲染 Material 3 导航栏，包括状态层、徽标与横向或纵向的图标布局。

> **提示** — 先安装 [`@react-navigation/native`](https://reactnavigation.org/docs/getting-started) 与 [`@react-navigation/bottom-tabs`](https://reactnavigation.org/docs/bottom-tab-navigator)。

## 快速示例

下面的写法适用于 React Navigation 应用，以及 Expo SDK 56、57 的 Expo Router 应用（它们从 `expo-router` 导出的 `Tabs` 会传入相同的 `tabBar` 属性）。Expo Router 58 请使用后面的 Expo Router 版本。

把 `NavigationBar` 传给导航器的 `tabBar` 属性。导航栏会读取导航状态，并把 `tabPress` 事件派发回去。示例基于 React Navigation 7；在 React Navigation 8 中，`tabPress` 事件需要 `data`，`tabBarIcon` 也可以直接传图标对象而不是函数，具体见[示例应用的实现](https://github.com/callstack/react-native-paper/blob/main/example/src/Examples/NavigationBarReactNavigationExample.tsx)。

```tsx
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CommonActions } from '@react-navigation/native';
import { NavigationBar } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

function MyTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      tabBar={({ navigation, state, descriptors }) => (
        <NavigationBar
          navigationState={state}
          safeAreaInsets={insets}
          onTabPress={({ route }) => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!event.defaultPrevented) {
              navigation.dispatch({
                ...CommonActions.navigate(route.name, route.params),
                target: state.key,
              });
            }
          }}
          renderIcon={({ route, focused, color }) =>
            descriptors[route.key].options.tabBarIcon?.({
              focused,
              color: color as string,
              size: 24,
            }) ?? null
          }
          getLabelText={({ route }) => {
            const { options } = descriptors[route.key];
            return typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : typeof options.title === 'string'
                ? options.title
                : route.name;
          }}
        />
      )}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="home" color={color} size={26} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="cog" color={color} size={26} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
```

## Expo Router

这一版本需要 Expo Router 58（Expo SDK 58）及以上。在 Expo SDK 56、57 中，Expo Router 没有 `expo-router/js-tabs` 入口，`Tabs` 的 `tabBar` 收到的是 React Navigation 7 的属性（`state`、`descriptors`、`navigation` 与 `insets`），直接使用上面的快速示例即可。

在 Expo Router 58 中，把导航栏传给 `expo-router/js-tabs` 的 `Tabs` 的 `tabBar`。它的 `tabBar` 会收到 `state`、`descriptors`、`emitter`、`navigateToTab` 与 `insets`，没有 `navigation`。因此导航栏通过 `emitter` 发出 `tabPress`，在没有监听器阻止时调用 `navigateToTab`：

```tsx
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { Tabs } from 'expo-router/js-tabs';
import { NavigationBar, PaperProvider } from 'react-native-paper';

export default function TabLayout() {
  return (
    <PaperProvider>
      <Tabs
        tabBar={({ state, descriptors, emitter, navigateToTab, insets }) => (
          <NavigationBar
            navigationState={state}
            safeAreaInsets={insets}
            onTabPress={({ route }) => {
              const event = emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!event.defaultPrevented) {
                navigateToTab(route.key);
              }
            }}
            renderIcon={({ route, focused, color }) =>
              descriptors[route.key].options.tabBarIcon?.({
                focused,
                color: color as string,
                size: 24,
              }) ?? null
            }
            getLabelText={({ route }) => {
              const { options } = descriptors[route.key];
              return typeof options.tabBarLabel === 'string'
                ? options.tabBarLabel
                : typeof options.title === 'string'
                  ? options.title
                  : route.name;
            }}
          />
        )}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="home" color={color} size={26} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="cog" color={color} size={26} />
            ),
          }}
        />
      </Tabs>
    </PaperProvider>
  );
}
```