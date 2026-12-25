export type GroupId =
  | "actions"
  | "inputs"
  | "content"
  | "navigation"
  | "feedback"
  | "surfaces";

export interface ComponentProp {
  name: string;
  type: string;
  default?: string;
  desc: string;
}

export interface ComponentEntry {
  slug: string;
  name: string;
  cn: string;
  group: GroupId;
  blurb: string;
  parent?: string;
  source?: string;
  badge?: string;
  usage?: string;
  props?: ComponentProp[];
}

export interface ComponentGroup {
  id: GroupId;
  label: string;
  en: string;
  desc: string;
}

export const groups: ComponentGroup[] = [
  {
    id: "actions",
    label: "操作",
    en: "Actions",
    desc: "按钮、纸片与分段控件，把意图变成一次明确的触摸。",
  },
  {
    id: "inputs",
    label: "输入",
    en: "Inputs",
    desc: "文本、搜索、选择与开关，覆盖表单里的每一种决定。",
  },
  {
    id: "content",
    label: "内容",
    en: "Content",
    desc: "卡片、列表、表格与头像，组织需要被阅读的信息。",
  },
  {
    id: "navigation",
    label: "导航",
    en: "Navigation",
    desc: "应用栏、抽屉、菜单与底部导航，建立页面的层次。",
  },
  {
    id: "feedback",
    label: "反馈",
    en: "Feedback",
    desc: "对话框、消息条与进度，让系统状态被看见。",
  },
  {
    id: "surfaces",
    label: "容器",
    en: "Surfaces",
    desc: "表面、分割线与传送门，构成界面的底层语法。",
  },
];

const p = (
  name: string,
  type: string,
  desc: string,
  def?: string
): ComponentProp => ({ name, type, desc, ...(def ? { default: def } : {}) });

export const components: ComponentEntry[] = [
  /* ------------------------------ Actions ------------------------------ */
  {
    slug: "button",
    name: "Button",
    cn: "按钮",
    group: "actions",
    source: "Button/Button",
    blurb:
      "Material 3 Expressive 按钮：五种视觉层级、五档尺寸与可形变的圆角，默认使用填充样式。",
    usage: `import { Button } from 'react-native-paper';

export function Actions() {
  return (
    <>
      <Button mode="filled" icon="send" onPress={() => {}}>
        发送
      </Button>
      <Button mode="outlined" onPress={() => {}}>
        取消
      </Button>
      <Button mode="tonal" size="small">
        稍后
      </Button>
    </>
  );
}`,
    props: [
      p("mode", "'text' | 'outlined' | 'filled' | 'elevated' | 'tonal'", "按钮的视觉层级。", "'filled'"),
      p("size", "'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'", "按钮尺寸，对应 32 / 40 / 56 / 96 / 136dp 的高度。", "'small'"),
      p("shape", "'round' | 'square'", "圆形或方形圆角；按下时圆角会形变。"),
      p("onPress", "() => void", "点击时触发；不传时按钮渲染为禁用态。"),
      p("icon / iconPosition", "IconSource / 'leading' | 'trailing'", "图标及其位置。"),
      p("selected", "boolean", "把按钮变成开关型按钮；text 模式不支持。"),
    ],
  },
  {
    slug: "icon-button",
    name: "IconButton",
    cn: "图标按钮",
    group: "actions",
    source: "IconButton/IconButton",
    blurb: "紧凑的图标操作，可切换填充、描边与选中态，适合工具栏和列表尾部。",
    usage: `import { IconButton } from 'react-native-paper';

<IconButton
  icon="heart"
  mode="contained-tonal"
  size={22}
  onPress={() => {}}
/>`,
    props: [
      p("icon", "IconSource", "按钮显示的图标。"),
      p("mode", "'standard' | 'contained' | 'contained-tonal' | 'outlined'", "容器样式。", "'standard'"),
      p("size", "number", "图标尺寸。", "24"),
      p("selected", "boolean", "显示选中态，可用于收藏、静音等开关。", "false"),
      p("onPress", "() => void", "点击回调。"),
    ],
  },
  {
    slug: "fab",
    name: "FAB",
    cn: "浮动操作按钮",
    group: "actions",
    source: "FAB/FAB",
    blurb: "悬浮在内容之上的主操作，支持主色、次级、三级与表面四种色调。",
    usage: `import { FAB } from 'react-native-paper';

<FAB
  icon="plus"
  label="新建"
  onPress={() => {}}
  style={{ position: 'absolute', right: 16, bottom: 16 }}
/>`,
    props: [
      p("icon", "IconSource", "按钮图标。"),
      p("label", "string", "可选文字，传入后渲染为扩展样式。"),
      p("variant", "'primary' | 'secondary' | 'tertiary' | 'surface'", "Material 3 色调变体。", "'primary'"),
      p("size", "'small' | 'medium' | 'large'", "按钮尺寸。", "'medium'"),
      p("onPress", "() => void", "点击回调。"),
    ],
  },
  {
    slug: "fab-extended",
    name: "FABExtended",
    cn: "扩展浮动按钮",
    group: "actions",
    parent: "fab",
    source: "FAB/Extended",
    blurb: "带文字的 FAB，用一整句话说明主要动作，适合内容型首页。",
    usage: `import { FAB } from 'react-native-paper';

<FAB icon="plus" label="写一篇" onPress={() => {}} />`,
  },
  {
    slug: "fab-menu",
    name: "FABMenu",
    cn: "浮动菜单",
    group: "actions",
    parent: "fab",
    source: "FAB/Menu",
    badge: "6.0",
    blurb: "展开一组相关动作的浮动菜单，取代 5.x 的 FAB.Group。",
    usage: `import { FAB } from 'react-native-paper';

<FAB.Menu
  icon="plus"
  open={open}
  onStateChange={setOpen}
  actions={[
    { icon: 'pencil', label: '新建文档', onPress: () => {} },
    { icon: 'camera', label: '拍照', onPress: () => {} },
  ]}
/>`,
  },
  {
    slug: "chip",
    name: "Chip",
    cn: "纸片",
    group: "actions",
    source: "Chip/Chip",
    blurb: "用于筛选、输入标签或轻量操作的小型元素，可带图标、头像与关闭按钮；6.0 默认使用描边样式。",
    usage: `import { Chip } from 'react-native-paper';

<Chip icon="music" selected onPress={() => {}}>
  独立音乐
</Chip>`,
    props: [
      p("mode", "'flat' | 'outlined'", "纸片的描边样式；6.0 默认改为 outlined。", "'outlined'"),
      p("selected", "boolean", "显示选中状态。", "false"),
      p("icon", "IconSource", "前置图标。"),
      p("onClose", "() => void", "传入后显示关闭按钮。"),
      p("avatar", "ReactNode", "前置头像，优先于图标。"),
    ],
  },
  {
    slug: "segmented-buttons",
    name: "SegmentedButtons",
    cn: "分段按钮",
    group: "actions",
    source: "SegmentedButtons/SegmentedButtons",
    blurb: "在少量互斥选项之间切换，支持图标、选中勾与多选模式。",
    usage: `import { SegmentedButtons } from 'react-native-paper';

<SegmentedButtons
  value={view}
  onValueChange={setView}
  buttons={[
    { value: 'day', label: '日' },
    { value: 'week', label: '周' },
    { value: 'month', label: '月' },
  ]}
/>`,
    props: [
      p("buttons", "SegmentButton[]", "选项数组，包含 value、label、icon、disabled。"),
      p("value", "string", "当前选中的值。"),
      p("onValueChange", "(value: string) => void", "选择变化时回调。"),
      p("multiSelect", "boolean", "允许同时选中多项。", "false"),
      p("density", "'regular' | 'small' | 'medium' | 'large'", "控件密度。", "'regular'"),
    ],
  },
  {
    slug: "touchable-ripple",
    name: "TouchableRipple",
    cn: "涟漪触控",
    group: "actions",
    source: "TouchableRipple/TouchableRipple",
    blurb: "给任意自定义视图加上 Material 涟漪反馈，是构建自有控件的底层积木。",
    usage: `import { TouchableRipple, Text } from 'react-native-paper';

<TouchableRipple onPress={() => {}} borderless>
  <Text>自定义可点击区域</Text>
</TouchableRipple>`,
  },

  /* ------------------------------ Inputs ------------------------------ */
  {
    slug: "text-input",
    name: "TextInput",
    cn: "文本输入",
    group: "inputs",
    source: "TextInput/TextInput",
    blurb:
      "6.0 重写的输入框：variant 形态、startAccessory / endAccessory 插槽与 supportingText 辅助文案。",
    usage: `import { TextInput } from 'react-native-paper';

<TextInput
  label="邮箱"
  variant="outlined"
  value={email}
  onChangeText={setEmail}
  supportingText={!isValid ? '请输入有效的邮箱地址' : undefined}
  error={!isValid}
  startAccessory={(props) => <TextInput.Icon {...props} icon="email" />}
/>`,
    props: [
      p("variant", "'filled' | 'outlined'", "输入框形态。", "'filled'"),
      p("label", "string", "浮动标签。"),
      p("value / onChangeText", "string / (text: string) => void", "受控值与输入回调。"),
      p("startAccessory / endAccessory", "(props) => ReactNode", "按书写方向排列的前后插槽。"),
      p("supportingText", "string", "输入框下方的辅助或错误文案。"),
      p("error", "boolean", "显示错误态、错误描边并播报辅助文案。", "false"),
    ],
  },
  {
    slug: "text-input-icon",
    name: "TextInputIcon",
    cn: "输入框图标",
    group: "inputs",
    parent: "text-input",
    source: "TextInput/TextInputIcon",
    blurb: "输入框的前后置图标，可点击、带加载态或自定义颜色；6.0 使用 endAccessory 插槽。",
    usage: `import { TextInput } from 'react-native-paper';

<TextInput
  label="密码"
  secureTextEntry={hidden}
  endAccessory={(props) => (
    <TextInput.Icon
      {...props}
      icon={hidden ? 'eye' : 'eye-off'}
      aria-label={hidden ? '显示密码' : '隐藏密码'}
      onPress={() => setHidden(!hidden)}
    />
  )}
/>`,
  },
  {
    slug: "searchbar",
    name: "Searchbar",
    cn: "搜索栏",
    group: "inputs",
    source: "Searchbar/Searchbar",
    blurb: "Material 3 搜索栏，支持 contained 与 divided 两种形态，以及配套的结果容器。",
    usage: `import { Searchbar } from 'react-native-paper';

<Searchbar
  placeholder="搜索组件"
  value={query}
  onChangeText={setQuery}
  mode="contained"
/>`,
    props: [
      p("value", "string", "搜索关键字。"),
      p("onChangeText", "(text: string) => void", "输入变化回调。"),
      p("placeholder", "string", "占位文案。"),
      p("mode", "'contained' | 'divided'", "搜索栏形态；旧版的 bar / view 已重命名。", "'contained'"),
      p("trailingIcon / onTrailingIconPress", "IconSource / () => void", "尾部图标及其点击回调。"),
    ],
  },
  {
    slug: "searchbar-results",
    name: "SearchbarResults",
    cn: "搜索结果容器",
    group: "inputs",
    parent: "searchbar",
    source: "Searchbar/SearchbarResults",
    badge: "6.0",
    blurb: "承载搜索建议与结果的表面，让搜索栏和列表共享同一套圆角与色阶。",
    usage: `import { Searchbar } from 'react-native-paper';

<>
  <Searchbar value={query} onChangeText={setQuery} />
  <Searchbar.Results>
    {results.map((item) => (
      <List.Item key={item.id} title={item.title} />
    ))}
  </Searchbar.Results>
</>`,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    cn: "复选框",
    group: "inputs",
    source: "Checkbox/Checkbox",
    blurb: "在选中、未选中与不确定三种状态之间切换，适配 iOS 与 Android。",
    usage: `import { Checkbox } from 'react-native-paper';

<Checkbox
  status={checked ? 'checked' : 'unchecked'}
  onPress={() => setChecked(!checked)}
/>`,
    props: [
      p("status", "'checked' | 'unchecked' | 'indeterminate'", "当前选中状态。"),
      p("onPress", "() => void", "点击回调。"),
      p("disabled", "boolean", "禁用交互。", "false"),
      p("color", "string", "选中时的颜色。"),
    ],
  },
  {
    slug: "checkbox-item",
    name: "CheckboxItem",
    cn: "复选行",
    group: "inputs",
    parent: "checkbox",
    source: "Checkbox/CheckboxItem",
    badge: "6.0",
    blurb: "带标签、说明与整行点击区域的复选框，适合设置页。",
    usage: `import { Checkbox } from 'react-native-paper';

<Checkbox.Item
  label="接收推送通知"
  status={enabled ? 'checked' : 'unchecked'}
  onPress={() => setEnabled(!enabled)}
/>`,
  },
  {
    slug: "radio-button",
    name: "RadioButton",
    cn: "单选按钮",
    group: "inputs",
    source: "RadioButton/RadioButton",
    blurb: "在一组互斥选项中选择一个，支持 Android 与 iOS 两种视觉。",
    usage: `import { RadioButton } from 'react-native-paper';

<RadioButton
  value="weekly"
  status={period === 'weekly' ? 'checked' : 'unchecked'}
  onPress={() => setPeriod('weekly')}
/>`,
    props: [
      p("value", "string", "此选项的值。"),
      p("status", "'checked' | 'unchecked'", "当前状态，由所在组控制。"),
      p("onPress", "() => void", "点击回调。"),
      p("disabled", "boolean", "禁用交互。", "false"),
    ],
  },
  {
    slug: "radio-button-group",
    name: "RadioButtonGroup",
    cn: "单选组",
    group: "inputs",
    parent: "radio-button",
    source: "RadioButton/RadioButtonGroup",
    blurb: "管理一组单选按钮的取值，并把状态分发给子项。",
    usage: `import { RadioButton } from 'react-native-paper';

<RadioButton.Group value={size} onValueChange={setSize}>
  <RadioButton.Item label="小杯" value="small" />
  <RadioButton.Item label="中杯" value="medium" />
</RadioButton.Group>`,
  },
  {
    slug: "radio-button-item",
    name: "RadioButtonItem",
    cn: "单选行",
    group: "inputs",
    parent: "radio-button",
    source: "RadioButton/RadioButtonItem",
    blurb: "带标签与整行点击区域的单选项，可自定义位置与样式。",
    usage: `import { RadioButton } from 'react-native-paper';

<RadioButton.Item
  label="标准配送"
  value="standard"
  status={shipping === 'standard' ? 'checked' : 'unchecked'}
  onPress={() => setShipping('standard')}
/>`,
  },
  {
    slug: "switch",
    name: "Switch",
    cn: "开关",
    group: "inputs",
    source: "Switch/Switch",
    blurb: "用于即时生效的二元设置，带 Material 3 的轨道与滑块动效。",
    usage: `import { Switch } from 'react-native-paper';

<Switch value={enabled} onValueChange={setEnabled} />`,
    props: [
      p("value", "boolean", "开关状态。"),
      p("onValueChange", "(value: boolean) => void", "状态变化回调。"),
      p("disabled", "boolean", "禁用交互。", "false"),
      p("color", "string", "打开状态的颜色。"),
    ],
  },

  /* ------------------------------ Content ------------------------------ */
  {
    slug: "card",
    name: "Card",
    cn: "卡片",
    group: "content",
    source: "Card/Card",
    blurb:
      "承载一组相关内容的表面。6.0 用 variant 取代 mode，并用明确的插槽组合封面、标题、正文与操作。",
    usage: `import { Card, Text, Button } from 'react-native-paper';

<Card
  variant="elevated"
  title="周末徒步"
  subtitle="香山 · 12 公里"
  content={
    <Card.Content>
      <Text variant="bodyMedium">集合时间 08:30，记得带水。</Text>
    </Card.Content>
  }
  actions={
    <Card.Actions>
      <Button mode="text" onPress={() => {}}>取消</Button>
      <Button mode="filled" onPress={() => {}}>报名</Button>
    </Card.Actions>
  }
/>`,
    props: [
      p("variant", "'filled' | 'elevated' | 'outlined'", "卡片形态；filled 是新的默认值。", "'filled'"),
      p("title / subtitle", "ReactNode", "标题区域的标题与副标题。"),
      p("content", "ReactNode", "正文插槽，通常放 Card.Content。"),
      p("actions", "ReactNode", "操作插槽，通常放 Card.Actions。"),
      p("onPress", "() => void", "整卡点击回调，会加上按钮语义与涟漪。"),
      p("borderRadius", "number", "统一设置卡片圆角，同时影响阴影、描边与裁剪。"),
    ],
  },
  {
    slug: "card-content",
    name: "CardContent",
    cn: "卡片内容",
    group: "content",
    parent: "card",
    source: "Card/CardContent",
    blurb: "卡片的主体区域，负责内边距与文本排版。",
    usage: `import { Card, Text } from 'react-native-paper';

<Card
  content={
    <Card.Content>
      <Text variant="titleMedium">今天的计划</Text>
    </Card.Content>
  }
/>`,
  },
  {
    slug: "card-cover",
    name: "CardCover",
    cn: "卡片封面",
    group: "content",
    parent: "card",
    source: "Card/CardCover",
    blurb: "卡片顶部的图片区域，可叠加渐变遮罩与自定义高度。",
    usage: `import { Card } from 'react-native-paper';

<Card
  media={<Card.Cover source={{ uri: 'https://picsum.photos/700' }} />}
  title="城市漫步"
/>`,
  },
  {
    slug: "card-title",
    name: "CardTitle",
    cn: "卡片标题",
    group: "content",
    parent: "card",
    source: "Card/CardTitle",
    blurb: "卡片的标题行，可带副标题与左右插槽；6.0 也可以直接用 Card 的 title / leading 属性。",
    usage: `import { Card, Avatar } from 'react-native-paper';

<Card
  title="城市漫步"
  subtitle="周六 14:00"
  leading={(props) => <Avatar.Icon {...props} icon="map" />}
/>`,
  },
  {
    slug: "card-actions",
    name: "CardActions",
    cn: "卡片操作区",
    group: "content",
    parent: "card",
    source: "Card/CardActions",
    blurb: "放置卡片底部动作的区域；6.0 起不再自动为按钮加样式，也不会注入 mode。",
    usage: `import { Card, Button } from 'react-native-paper';

<Card
  actions={
    <Card.Actions>
      <Button mode="text" onPress={() => {}}>取消</Button>
      <Button mode="filled" onPress={() => {}}>确定</Button>
    </Card.Actions>
  }
/>`,
  },
  {
    slug: "list-accordion",
    name: "ListAccordion",
    cn: "折叠列表",
    group: "content",
    parent: "list",
    source: "List/ListAccordion",
    blurb: "可展开收起的列表分组，适合把次要信息折叠起来。",
    usage: `import { List } from 'react-native-paper';

<List.Accordion title="配送信息" id="shipping">
  <List.Item title="预计 3 天送达" />
</List.Accordion>`,
  },
  {
    slug: "list-accordion-group",
    name: "ListAccordionGroup",
    cn: "折叠列表组",
    group: "content",
    parent: "list",
    source: "List/ListAccordionGroup",
    blurb: "协调多个折叠项，支持手风琴模式（同时只展开一个）。",
    usage: `import { List } from 'react-native-paper';

<List.AccordionGroup>
  <List.Accordion title="账户" id="1">
    <List.Item title="修改密码" />
  </List.Accordion>
  <List.Accordion title="通知" id="2">
    <List.Item title="推送设置" />
  </List.Accordion>
</List.AccordionGroup>`,
  },
  {
    slug: "list-icon",
    name: "ListIcon",
    cn: "列表图标",
    group: "content",
    parent: "list",
    source: "List/ListIcon",
    blurb: "列表项左右两侧的图标容器，保持统一的触控尺寸。",
    usage: `import { List } from 'react-native-paper';

<List.Item
  title="离线地图"
  left={(props) => <List.Icon {...props} icon="map" />}
/>`,
  },
  {
    slug: "list-item",
    name: "ListItem",
    cn: "列表项",
    group: "content",
    parent: "list",
    source: "List/ListItem",
    blurb: "最常用的信息行：标题、说明、左右插槽与点击反馈。",
    usage: `import { List } from 'react-native-paper';

<List.Item
  title="深色模式"
  description="跟随系统外观"
  left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
  onPress={() => {}}
/>`,
    props: [
      p("title", "string", "主标题。"),
      p("description", "string", "次要说明，可多行。"),
      p("left / right", "(props) => ReactNode", "左右插槽，常用 List.Icon。"),
      p("onPress", "() => void", "整行点击回调。"),
    ],
  },
  {
    slug: "list-section",
    name: "ListSection",
    cn: "列表分组",
    group: "content",
    parent: "list",
    source: "List/ListSection",
    blurb: "为一组列表项提供统一的缩进与小标题。",
    usage: `import { List } from 'react-native-paper';

<List.Section title="外观">
  <List.Item title="浅色" />
  <List.Item title="深色" />
</List.Section>`,
  },
  {
    slug: "list-subheader",
    name: "ListSubheader",
    cn: "列表小标题",
    group: "content",
    parent: "list",
    source: "List/ListSubheader",
    blurb: "列表分组上方的说明文字，字重与间距遵循 Material 规范。",
    usage: `import { List } from 'react-native-paper';

<List.Subheader>本周更新</List.Subheader>`,
  },
  {
    slug: "data-table",
    name: "DataTable",
    cn: "数据表格",
    group: "content",
    source: "DataTable/DataTable",
    blurb: "展示结构化数据，支持排序、行选择、分页与横向滚动。",
    usage: `import { DataTable } from 'react-native-paper';

<DataTable>
  <DataTable.Header>
    <DataTable.Title>城市</DataTable.Title>
    <DataTable.Title numeric>温度</DataTable.Title>
  </DataTable.Header>
  <DataTable.Row>
    <DataTable.Cell>杭州</DataTable.Cell>
    <DataTable.Cell numeric>21°</DataTable.Cell>
  </DataTable.Row>
</DataTable>`,
  },
  {
    slug: "data-table-cell",
    name: "DataTableCell",
    cn: "表格单元格",
    group: "content",
    parent: "data-table",
    source: "DataTable/DataTableCell",
    blurb: "表格中的单个数据格，可右对齐数字或放入自定义节点。",
    usage: `import { DataTable } from 'react-native-paper';

<DataTable.Row>
  <DataTable.Cell>香山线</DataTable.Cell>
  <DataTable.Cell numeric>12.4</DataTable.Cell>
</DataTable.Row>`,
  },
  {
    slug: "data-table-header",
    name: "DataTableHeader",
    cn: "表格表头",
    group: "content",
    parent: "data-table",
    source: "DataTable/DataTableHeader",
    blurb: "表头容器，承载一组 DataTable.Title。",
    usage: `import { DataTable } from 'react-native-paper';

<DataTable.Header>
  <DataTable.Title>路线</DataTable.Title>
  <DataTable.Title numeric>距离</DataTable.Title>
</DataTable.Header>`,
  },
  {
    slug: "data-table-pagination",
    name: "DataTablePagination",
    cn: "表格分页",
    group: "content",
    parent: "data-table",
    source: "DataTable/DataTablePagination",
    blurb: "表格底部的分页控件，显示范围并切换页码。",
    usage: `import { DataTable } from 'react-native-paper';

<DataTable.Pagination
  page={page}
  numberOfPages={3}
  onPageChange={setPage}
  label="1-10 / 30"
/>`,
  },
  {
    slug: "data-table-title",
    name: "DataTableTitle",
    cn: "列标题",
    group: "content",
    parent: "data-table",
    source: "DataTable/DataTableTitle",
    blurb: "可排序的列标题，箭头提示当前排序方向。",
    usage: `import { DataTable } from 'react-native-paper';

<DataTable.Title numeric sortDirection="ascending">
  距离
</DataTable.Title>`,
  },
  {
    slug: "data-table-row",
    name: "DataTableRow",
    cn: "表格行",
    group: "content",
    parent: "data-table",
    source: "DataTable/DataTableRow",
    blurb: "一行数据，可被选中并显示勾选状态。",
    usage: `import { DataTable } from 'react-native-paper';

<DataTable.Row selected={selected} onPress={() => setSelected(!selected)}>
  <DataTable.Cell>香山线</DataTable.Cell>
  <DataTable.Cell numeric>12.4</DataTable.Cell>
</DataTable.Row>`,
  },
  {
    slug: "avatar-icon",
    name: "AvatarIcon",
    cn: "图标头像",
    group: "content",
    parent: "avatar",
    source: "Avatar/AvatarIcon",
    blurb: "用图标代替人像的圆形头像，适合频道、机器人与占位。",
    usage: `import { Avatar } from 'react-native-paper';

<Avatar.Icon size={40} icon="account" />`,
  },
  {
    slug: "avatar-image",
    name: "AvatarImage",
    cn: "图片头像",
    group: "content",
    parent: "avatar",
    source: "Avatar/AvatarImage",
    blurb: "加载网络或本地图片的圆形头像，带占位与失败回退。",
    usage: `import { Avatar } from 'react-native-paper';

<Avatar.Image size={40} source={{ uri: avatarUrl }} />`,
  },
  {
    slug: "avatar-text",
    name: "AvatarText",
    cn: "文字头像",
    group: "content",
    parent: "avatar",
    source: "Avatar/AvatarText",
    blurb: "用姓名首字母生成的头像，无需图片资源。",
    usage: `import { Avatar } from 'react-native-paper';

<Avatar.Text size={40} label="林" />`,
  },
  {
    slug: "badge",
    name: "Badge",
    cn: "徽标",
    group: "content",
    source: "Badge",
    blurb: "出现在图标或头像角上的小标记，用于未读计数或状态提示。",
    usage: `import { Badge } from 'react-native-paper';

<Badge visible={unread > 0}>{unread}</Badge>`,
    props: [
      p("visible", "boolean", "是否显示徽标。", "true"),
      p("size", "number", "徽标直径。"),
      p("children", "string | number", "徽标内容，通常为未读数量。"),
    ],
  },
  {
    slug: "text",
    name: "Text",
    cn: "文本",
    group: "content",
    source: "Typography/Text",
    blurb: "遵循 Material 3 字体层级的文本组件，支持 15 种排版变体。",
    usage: `import { Text } from 'react-native-paper';

<Text variant="headlineSmall">今天的天气</Text>
<Text variant="bodyMedium">多云转晴，21°C。</Text>`,
    props: [
      p("variant", "TextVariant", "排版层级，如 displayLarge、titleMedium、bodySmall。", "'bodyMedium'"),
      p("style", "TextStyle", "追加样式，会覆盖变体默认值。"),
    ],
  },
  {
    slug: "icon",
    name: "Icon",
    cn: "图标",
    group: "content",
    source: "Icon",
    blurb: "统一的图标渲染入口，支持图标库名称、图片与自定义渲染函数。",
    usage: `import { Icon } from 'react-native-paper';

<Icon source="camera" size={24} color="#4a36cf" />`,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    cn: "工具提示",
    group: "content",
    source: "Tooltip/Tooltip",
    blurb: "长按或悬停时出现的简短说明，适合没有文字的图标按钮。",
    usage: `import { Tooltip, IconButton } from 'react-native-paper';

<Tooltip title="收藏">
  <IconButton icon="heart" onPress={() => {}} />
</Tooltip>`,
  },
  {
    slug: "tooltip-rich",
    name: "TooltipRich",
    cn: "富工具提示",
    group: "content",
    parent: "tooltip",
    source: "Tooltip/RichTooltip",
    badge: "6.0",
    blurb: "带标题、正文与操作按钮的富提示，用于解释复杂功能。",
    usage: `import { Tooltip, Button } from 'react-native-paper';

<Tooltip.Rich
  title="同步已完成"
  content="所有设备上的笔记都已更新。"
  actions={<Button onPress={() => {}}>查看详情</Button>}
>
  <Button>状态</Button>
</Tooltip.Rich>`,
  },

  /* ------------------------------ Navigation ------------------------------ */
  {
    slug: "appbar",
    name: "Appbar",
    cn: "应用栏",
    group: "navigation",
    source: "Appbar/Appbar",
    blurb: "页面顶部的应用栏，支持小、中、大与居中对齐等多种布局。",
    usage: `import { Appbar } from 'react-native-paper';

<Appbar.Header mode="small" elevated>
  <Appbar.BackAction onPress={() => navigation.goBack()} />
  <Appbar.Content title="设置" />
  <Appbar.Action icon="magnify" onPress={() => {}} />
</Appbar.Header>`,
    props: [
      p("mode", "'small' | 'medium' | 'large' | 'center-aligned' | 'medium-flexible' | 'large-flexible'", "应用栏布局与高度。", "'small'"),
      p("elevated", "boolean", "显示抬升与主色调节。", "false"),
      p("statusBarHeight", "number", "自定义状态栏留白，默认读取安全区。"),
    ],
  },
  {
    slug: "appbar-action",
    name: "AppbarAction",
    cn: "应用栏操作",
    group: "navigation",
    parent: "appbar",
    source: "Appbar/AppbarAction",
    blurb: "应用栏右侧的图标操作，带标准的触控半径与涟漪。",
    usage: `import { Appbar } from 'react-native-paper';

<Appbar.Action icon="dots-vertical" onPress={() => {}} />`,
  },
  {
    slug: "appbar-back-action",
    name: "AppbarBackAction",
    cn: "返回操作",
    group: "navigation",
    parent: "appbar",
    source: "Appbar/AppbarBackAction",
    blurb: "预置返回图标与无障碍标签的导航操作。",
    usage: `import { Appbar } from 'react-native-paper';

<Appbar.BackAction onPress={() => navigation.goBack()} />`,
  },
  {
    slug: "appbar-content",
    name: "AppbarContent",
    cn: "应用栏标题",
    group: "navigation",
    parent: "appbar",
    source: "Appbar/AppbarContent",
    blurb: "应用栏中的标题区域；6.0 移除了 subtitle，请在 content 中自行排版。",
    usage: `import { Appbar, Text } from 'react-native-paper';

<Appbar.Content
  title="收件箱"
  content={<Text variant="labelMedium">12 封未读</Text>}
/>`,
  },
  {
    slug: "appbar-header",
    name: "AppbarHeader",
    cn: "应用栏容器",
    group: "navigation",
    parent: "appbar",
    source: "Appbar/AppbarHeader",
    badge: "6.0",
    blurb: "负责安全区、背景与高度的应用栏容器，新增 flexible 布局。",
    usage: `import { Appbar } from 'react-native-paper';

<Appbar.Header mode="large-flexible">
  <Appbar.Content title="资料库" />
  <Appbar.Action icon="magnify" />
</Appbar.Header>`,
  },
  {
    slug: "drawer-item",
    name: "DrawerItem",
    cn: "抽屉项",
    group: "navigation",
    source: "Drawer/DrawerItem",
    blurb: "抽屉中的单个导航目的地，支持图标、徽标与选中态。",
    usage: `import { Drawer } from 'react-native-paper';

<Drawer.Item
  label="首页"
  icon="home"
  active={index === 0}
  onPress={() => setIndex(0)}
/>`,
  },
  {
    slug: "drawer-collapsed-item",
    name: "DrawerCollapsedItem",
    cn: "折叠抽屉项",
    group: "navigation",
    source: "Drawer/DrawerCollapsedItem",
    badge: "6.0",
    blurb: "只显示图标的窄抽屉项，展开后显示文字标签。",
    usage: `import { Drawer } from 'react-native-paper';

<Drawer.CollapsedItem
  label="首页"
  icon="home"
  active={index === 0}
  onPress={() => setIndex(0)}
/>`,
  },
  {
    slug: "drawer-section",
    name: "DrawerSection",
    cn: "抽屉分组",
    group: "navigation",
    source: "Drawer/DrawerSection",
    blurb: "给抽屉项分组，可带标题与分割线。",
    usage: `import { Drawer } from 'react-native-paper';

<Drawer.Section title="偏好设置">
  <Drawer.Item label="通知" icon="bell" />
</Drawer.Section>`,
  },
  {
    slug: "navigation-bar",
    name: "NavigationBar",
    cn: "底部导航栏",
    group: "navigation",
    source: "NavigationBar/NavigationBar",
    badge: "6.0",
    blurb: "Material 3 的独立底部导航栏，取代 5.x 的 BottomNavigation，页面内容由你自己的导航器渲染。",
    usage: `import { NavigationBar } from 'react-native-paper';

<NavigationBar
  navigationState={{ index, routes }}
  onTabPress={({ route }) => navigate(route.key)}
  renderIcon={({ route, focused, color }) => (
    <Icon source={route.icon} color={color} size={24} />
  )}
  getLabelText={({ route }) => route.title}
/>`,
    props: [
      p("navigationState", "{ index, routes }", "当前索引与路由列表，可直接来自 React Navigation。"),
      p("onTabPress", "({ route }) => void", "按下标签时回调。"),
      p("renderIcon", "({ route, focused, color }) => ReactNode", "自定义每个标签的图标。"),
      p("getLabelText", "({ route }) => string", "读取每个标签的文字。"),
      p("safeAreaInsets", "Insets", "底部安全区，通常来自 useSafeAreaInsets。"),
    ],
  },
  {
    slug: "menu",
    name: "Menu",
    cn: "菜单",
    group: "navigation",
    source: "Menu/Menu",
    blurb: "锚定在触发元素旁的浮层菜单，适合次级操作与上下文命令。",
    usage: `import { Menu, IconButton } from 'react-native-paper';

<Menu
  visible={visible}
  onDismiss={() => setVisible(false)}
  anchor={<IconButton icon="dots-vertical" onPress={() => setVisible(true)} />}
>
  <Menu.Item onPress={() => {}} title="重命名" />
  <Menu.Item onPress={() => {}} title="删除" />
</Menu>`,
  },
  {
    slug: "menu-item",
    name: "MenuItem",
    cn: "菜单项",
    group: "navigation",
    parent: "menu",
    source: "Menu/MenuItem",
    blurb: "菜单中的单条命令，可带图标、快捷键提示与禁用态。",
    usage: `import { Menu } from 'react-native-paper';

<Menu.Item icon="pencil" onPress={() => {}} title="编辑" />`,
  },

  /* ------------------------------ Feedback ------------------------------ */
  {
    slug: "snackbar",
    name: "Snackbar",
    cn: "消息条",
    group: "feedback",
    source: "Snackbar/Snackbar",
    blurb: "短暂出现的底部反馈；6.0 改用 message 属性，并自动渲染在 Portal 中。",
    usage: `import { Snackbar } from 'react-native-paper';

<Snackbar
  visible={visible}
  onDismiss={() => setVisible(false)}
  duration={4000}
  message="已移至废纸篓"
  action={{ label: '撤销', onPress: () => {} }}
/>`,
    props: [
      p("visible", "boolean", "控制显示与隐藏。"),
      p("message", "string", "消息文本，最多显示两行。"),
      p("onDismiss", "() => void", "消失时回调，通常在这里重置状态。"),
      p("duration", "number", "自动消失的毫秒数。", "4000"),
      p("action", "{ label, onPress }", "右侧的单个操作。"),
    ],
  },
  {
    slug: "dialog",
    name: "Dialog",
    cn: "对话框",
    group: "feedback",
    source: "Dialog/Dialog",
    blurb:
      "打断当前流程、请求确认的模态窗口。6.0 改为属性式 API：title、content、actions、icon 取代子组件，且自动使用 Portal。",
    usage: `import { Dialog, Button } from 'react-native-paper';

<Dialog
  visible={visible}
  onDismiss={() => setVisible(false)}
  title="删除这条记录？"
  content="删除后无法恢复。"
  actions={[
    <Button key="cancel" mode="text" onPress={() => setVisible(false)}>
      取消
    </Button>,
    <Button key="delete" mode="filled" onPress={remove}>
      删除
    </Button>,
  ]}
/>`,
    props: [
      p("visible", "boolean", "控制对话框显示。"),
      p("onDismiss", "() => void", "点击遮罩或返回键时触发。"),
      p("title / content / icon", "ReactNode", "标题、正文与顶部图标。"),
      p("actions", "ReactNode[]", "底部操作，按顺序排列。"),
      p("scrollable", "boolean", "让正文在对话框内滚动。", "false"),
      p("dismissable", "boolean", "是否允许点击遮罩关闭。", "true"),
    ],
  },
  {
    slug: "progress-bar",
    name: "ProgressBar",
    cn: "进度条",
    group: "feedback",
    source: "ProgressBar",
    blurb: "确定或不确定进度的水平条，用于上传、加载与后台任务。",
    usage: `import { ProgressBar } from 'react-native-paper';

<ProgressBar progress={0.42} />`,
    props: [
      p("progress", "number", "0 到 1 之间的完成比例。", "0"),
      p("indeterminate", "boolean", "显示循环的不确定进度。", "false"),
      p("color", "string", "自定义进度颜色。"),
      p("visible", "boolean", "是否显示。", "true"),
    ],
  },
  {
    slug: "activity-indicator",
    name: "ActivityIndicator",
    cn: "活动指示器",
    group: "feedback",
    source: "ActivityIndicator",
    blurb: "表达“正在进行”的旋转指示器，控制尺寸、颜色与停止行为。",
    usage: `import { ActivityIndicator } from 'react-native-paper';

<ActivityIndicator animating size="large" />`,
  },
  {
    slug: "banner",
    name: "Banner",
    cn: "横幅",
    group: "feedback",
    source: "Banner",
    blurb: "出现在内容顶部的持续提示，可带图标与一到两个操作。",
    usage: `import { Banner } from 'react-native-paper';

<Banner
  visible={visible}
  icon="wifi-off"
  actions={[{ label: '重试', onPress: retry }]}
>
  当前处于离线状态。
</Banner>`,
  },

  /* ------------------------------ Surfaces ------------------------------ */
  {
    slug: "surface",
    name: "Surface",
    cn: "表面",
    group: "surfaces",
    source: "Surface",
    blurb: "Material 的基础容器：背景色、圆角与 0 到 5 级的海拔。",
    usage: `import { Surface, Text } from 'react-native-paper';

<Surface elevation={2} style={{ padding: 16, borderRadius: 12 }}>
  <Text>浮起的表面</Text>
</Surface>`,
  },
  {
    slug: "divider",
    name: "Divider",
    cn: "分割线",
    group: "surfaces",
    source: "Divider",
    blurb: "分隔内容区块的细线，固定 1dp 厚，支持起始内缩与垂直方向。",
    usage: `import { Divider } from 'react-native-paper';

<Divider startInset={16} />
<Divider orientation="vertical" style={{ marginVertical: 8 }} />`,
  },
  {
    slug: "modal",
    name: "Modal",
    cn: "模态窗口",
    group: "surfaces",
    source: "Modal",
    blurb: "覆盖在页面之上的底层模态容器，负责遮罩、动画与返回键。",
    usage: `import { Modal, Text } from 'react-native-paper';

<Modal
  visible={visible}
  onDismiss={hide}
  contentContainerStyle={{ padding: 24 }}
>
  <Text variant="titleMedium">确认离开？</Text>
</Modal>`,
  },
  {
    slug: "portal",
    name: "Portal",
    cn: "传送门",
    group: "surfaces",
    source: "Portal/Portal",
    blurb: "把浮层渲染到应用根部，避免被父级裁剪；对话框与菜单都依赖它。",
    usage: `import { Portal, Surface, Text } from 'react-native-paper';

<Portal>
  <Surface style={{ padding: 16 }}>
    <Text>渲染在应用根部的浮层</Text>
  </Surface>
</Portal>`,
  },
  {
    slug: "portal-host",
    name: "PortalHost",
    cn: "传送门宿主",
    group: "surfaces",
    parent: "portal",
    source: "Portal/PortalHost",
    blurb: "Portal 的挂载点，PaperProvider 已经内置，通常无需手动使用。",
    usage: `import { Portal } from 'react-native-paper';

<Portal.Host>
  <App />
</Portal.Host>`,
  },
];

export const totalComponents = components.length;

export const getComponent = (slug?: string) =>
  components.find((item) => item.slug === slug);

export const getGroup = (id: GroupId) =>
  groups.find((group) => group.id === id)!;

export const componentsByGroup = (id: GroupId) =>
  components.filter((item) => item.group === id);

export const groupCount = (id: GroupId) => componentsByGroup(id).length;