---
title: 从 5.x 迁移到 6.0
description: 6.0 的前置要求、破坏性变更与逐组件迁移清单，覆盖 Button、Card、Dialog、TextInput 等核心 API。
section: 迁移
order: 1
minutes: 16
---

6.0 是一次大版本升级：要求 React 19 与 New Architecture，动画迁移到 Reanimated，多个组件的 API 也重新设计。本文按主题整理迁移要点；完整逐条说明见[官方迁移指南](https://github.com/callstack/react-native-paper/blob/main/docs/6.x/docs/guides/migration.md)。

## 前置要求

- **React 19**：组件把 `ref` 当作普通属性，依赖 React 19 对函数组件的支持。
- **New Architecture**：Reanimated 4 只支持新架构。旧架构项目需要先完成迁移，否则继续使用 5.x。
- **Reanimated 与 Worklets**：按[快速开始](/guides/getting-started)安装匹配版本；Expo 项目需要 SDK 56 及以上。
- **React Native ≥ 0.81**。

Paper 的 peer dependencies 仍然接受任意版本的 `react` 与 `react-native`，npm 不会因为 React 18 或旧架构而警告，升级前请自行确认。

## 安装与动画

```bash
npm install react-native-paper@beta
```

6.x 发布在 npm 的 `beta` 标签下。安装后确认 `react-native-reanimated`、`react-native-worklets` 与安全区上下文均已配置。

组件 `style` 中不再接受 React Native `Animated.Value`。需要动画时，使用 Reanimated 的 `useSharedValue` 与 `useAnimatedStyle`：

```tsx
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { Card, Text } from 'react-native-paper';

const MyComponent = () => {
  const opacity = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return <Card content={<Text>Animated Card</Text>} style={animatedStyle} />;
};
```

## 包格式

6.0 只发布 ES 模块，CommonJS 构建已移除。`main` 指向 `lib/module/index.js`，类型位于 `lib/typescript/src/index.d.ts`。Metro 与 Expo 无需修改；Jest 默认不转译 `node_modules`，需要把 Paper 加入 `transformIgnorePatterns`，见[使用 Jest 测试](/guides/testing)。

不要使用 `react-native-paper/lib/commonjs/...` 这类深层导入，只有包入口导出的内容属于公开 API。升级后建议清理 Metro 缓存：

```bash
npx expo start --clear
# 或
npx react-native start --reset-cache
```

## PaperProvider 是必需的

5.x 中大多数组件不包 `PaperProvider` 也能使用默认主题。6.x 中 `Text`、`Button`、`IconButton`、`TextInput`、`Icon`、`ProgressBar` 等组件在外部会抛出 `useLocale must be used within a LocaleProvider`。请在应用根部包一层 `PaperProvider`：

```tsx
import { PaperProvider } from 'react-native-paper';

export default function App() {
  return (
    <PaperProvider>
      {/* 应用 */}
    </PaperProvider>
  );
}
```

`PaperProvider` 同时提供安全区上下文；没有它时，`Appbar.Header` 会先抛出 `No safe area value available`。测试中也需要用 `wrapper: PaperProvider` 包裹。

## 图标

6.0 只通过 `@react-native-vector-icons/material-design-icons` 渲染按名称传入的图标。5.x 还会回退到 `@expo/vector-icons` 与旧版 `react-native-vector-icons`；依赖这些回退的应用升级后图标会变成 `□` 并输出警告。安装新的图标包即可，组件或渲染函数传入的图标不受影响。

## 减少动效

`theme.animation.scale` 已移除，改用 `PaperProvider` 的 `reduceMotion` 属性：

- `'auto'`（默认）：跟随系统的减少动态效果设置。
- `'on'`：关闭 Paper 的动画。
- `'off'`：即使系统开启减少动效，也保持动画。

```diff
-<PaperProvider>
-  <ThemeProvider theme={{ ...LightTheme, animation: { scale: 0 } }}>
-    <App />
-  </ThemeProvider>
-</PaperProvider>
+<PaperProvider reduceMotion="on">
+  <App />
+</PaperProvider>
```

`scale` 的其他取值（用于调整动画速度）在 6.0 没有替代。自有动画可以用 `useReduceMotion()` 读取同一偏好。

## 海拔与样式

- `elevation` 不再接受 `Animated.Value`，改为 `0` 到 `5` 的层级，变化会自动播放动画。
- `Appbar`、`Appbar.Header`、`Avatar.*`、`Banner`、`Button`、`Card`、`Chip`、`Dialog`、`IconButton`、`Searchbar`、`Snackbar` 与 `Menu` 的 `contentStyle` 不能再通过 `style` 覆盖背景色与圆角。请使用组件的颜色属性（如 `backgroundColor`、`buttonColor`）或覆盖主题颜色与圆角 token。
- `Appbar` 的 `style.elevation` 不再生效，请使用 `elevated`。

## 主题

- `roundness` 移除，改用 `theme.shapes.corner`，从 `extraSmall` 到 `extraExtraLarge`。
- 颜色角色补齐 Material 3：`primaryContainer`、`surfaceContainer*`、`inverseSurface` 等；具体见[主题](/guides/theming)。
- `configureFonts` 只支持 Material Design 3 的 variant 结构，MD2 的按平台配置已移除。
- `ThemeProvider` 的主题会与上层深度合并，支持局部换肤。

## 组件变更

### Button

- `mode="contained"` 改为 `mode="filled"`，`mode="contained-tonal"` 改为 `mode="tonal"`。
- 默认模式从 `text` 改为 `filled`。
- 新增 `size`（`extra-small` 至 `extra-large`，高度 32 / 40 / 56 / 96 / 136dp）与 `shape`。
- `compact` 改用 `size="extra-small"`；`uppercase` 改用 `labelStyle`；`color` 改用 `buttonColor` 或 `textColor`。
- 图标放在文字后面时，用 `iconPosition="trailing"`，不再需要 `contentStyle={{ flexDirection: 'row-reverse' }}`。

```diff
-<Button mode="contained" compact>保存</Button>
+<Button mode="filled" size="extra-small">保存</Button>
```

### Card

- `mode` 改为 `variant`：`contained` 对应 `filled`，`elevated` 与 `outlined` 保留。默认值从 `elevated` 改为 `filled`。
- 任意子元素组合被移除，改用明确的插槽：`title`、`subtitle`、`leading`、`trailing`、`content`、`actions`。
- 圆角改用 `borderRadius` 等属性，不再通过 `style` 设置。
- `Card.Actions` 不再自动给按钮加 `mode`，需要显式写 `mode="text"` 或 `mode="filled"`。

```diff
-<Card mode="elevated" onPress={open}>
-  <Card.Title title="标题" />
-  <Card.Content><Text>正文</Text></Card.Content>
-</Card>
+<Card
+  variant="elevated"
+  onPress={open}
+  title="标题"
+  content={<Card.Content><Text>正文</Text></Card.Content>}
+/>
```

### Dialog

- 改为属性式 API：`icon`、`title`、`content`、`actions`、`scrollable`。`Dialog.Title`、`Dialog.Content`、`Dialog.Actions` 等子组件已移除。
- `Dialog` 内部自动使用 `Portal`，不要再手动包 `Portal`。
- 默认海拔从 1 改为 3；`actions` 中的按钮不再自动注入 `compact` 与 `uppercase`。

```diff
-<Portal>
-  <Dialog visible={visible} onDismiss={hide}>
-    <Dialog.Title>提示</Dialog.Title>
-    <Dialog.Content><Text>内容</Text></Dialog.Content>
-    <Dialog.Actions><Button onPress={hide}>好的</Button></Dialog.Actions>
-  </Dialog>
-</Portal>
+<Dialog
+  visible={visible}
+  onDismiss={hide}
+  title="提示"
+  content="内容"
+  actions={[<Button key="ok" mode="text" onPress={hide}>好的</Button>]}
+/>
```

### Snackbar

- 消息改用 `message` 属性，不再接受任意子节点；最多显示两行。
- 默认海拔从 2 改为 3。
- 自动渲染在 `Portal` 中，并固定在 Portal host 底部；需要留在父容器内时传 `portal={false}`。
- `contentStyle` 更名为 `messageStyle`。

```diff
-<Snackbar visible={visible} onDismiss={hide}>已保存</Snackbar>
+<Snackbar visible={visible} onDismiss={hide} message="已保存" />
```

### Searchbar

- `mode="bar"` 改为 `mode="contained"`，`mode="view"` 改为 `mode="divided"`。
- 拼写错误的 `traileringIcon*` 系列属性更名为 `trailingIcon*`。
- 输入文字与占位符颜色互换，符合 Material 3；`iconColor` 现在只影响前导图标。
- `contained` 默认带 24dp 横向外边距，聚焦时收窄到 12dp。

### TextInput

6.0 完全重写：

- `mode="flat"` 改为 `variant="filled"`，`mode="outlined"` 改为 `variant="outlined"`。
- `left` / `right` 改为 `startAccessory` / `endAccessory`，并按书写方向排列。
- `HelperText` 移除，用 `supportingText`；`error` 同时负责错误描边与播报。
- `TextInput.Affix` 改用 `prefix` / `suffix` 或插槽。
- `TextInput.Icon` 的 `size` 更名为 `iconSize`；无点击处理的图标会被辅助技术忽略。

### Divider

- `leftInset` 改为 `startInset`，跟随书写方向。
- `bold` 移除，所有分割线固定 1dp 厚；需要发丝线时自行设置 `style.height`。
- 新增 `orientation="vertical"`。

### Chip

- 默认 `mode` 从 `flat` 改为 `outlined`，保留旧外观请显式传 `mode="flat"`。
- `compact` 与 `showSelectedOverlay` 移除；尺寸通过 `textStyle` 调整。
- 新增 `backgroundColor` 与 `borderRadius` 属性，`style` 不再接受这两个键。
- 选中时显示勾选图标，关闭按钮扩大为 32dp 圆形。

### Appbar

- `Appbar.Content` 移除 `subtitle` 与 `subtitleStyle`。
- `Appbar` 与 `Appbar.Header` 的 `style` 不再设置背景色与圆角；改用 `backgroundColor` 与 `borderRadius` 等属性。
- 新增 `medium-flexible` 与 `large-flexible` 布局，高度随标题换行增长；新增 `isScrolled`，滚动后切换到 `surfaceContainer` 颜色。
- 子组件从上下文读取 `theme` 与 `mode`，可以包在 `Tooltip` 或 `View` 中；但 `Appbar.Content` 需要直接渲染在 `Appbar` 里。
- `Appbar.Action` 新增 `variant`（`filled` / `tonal`）与 `width`。

### Avatar 与 Badge

- `Avatar.*` 的背景色改用 `backgroundColor` 属性，默认颜色改为 `primaryContainer`；自定义背景色时记得同时设置 `color`。
- `Badge` 移除了 `size`：无内容时是 6dp 圆点，有内容时是 16dp 胶囊。

### BottomNavigation 与 NavigationBar

`BottomNavigation` 与 `BottomNavigation.Bar` 已移除。Material 3 的底部导航是独立的 `NavigationBar`，只负责渲染导航栏，页面内容由你自己的导航器（React Navigation 或自定义状态）负责：

```diff
-<BottomNavigation
-  navigationState={{ index, routes }}
-  onIndexChange={setIndex}
-  renderScene={BottomNavigation.SceneMap(scenes)}
-/>
+<NavigationBar
+  navigationState={{ index, routes }}
+  onTabPress={({ route }) => setIndex(routes.indexOf(route))}
+/>
```

完整接法见[导航栏](/guides/navigation-bar)。

## 迁移检查清单

1. 升级到 React 19 并启用 New Architecture。
2. 安装 `react-native-paper@beta`、Reanimated、Worklets 与 Material Design 图标包。
3. 在根部使用 `PaperProvider`，并配置 `reduceMotion`。
4. 全局搜索 `mode="contained"`、`Card` 子元素、`Dialog.Title`、`Snackbar` 子节点、`TextInput` 的 `left/right`、`trailingIcon` 拼写与 `Divider` 的 `bold/leftInset`。
5. 更新为 `variant`、插槽属性、`message`、`startAccessory/endAccessory`、`startInset` 等新写法。
6. 运行 `typecheck` 与测试，补充 `PaperProvider` wrapper 与 Jest 配置。