import { guides } from "./guides";
import { components, getGroup } from "./components";

export interface SearchItem {
  kind: "指南" | "组件";
  title: string;
  subtitle: string;
  to: string;
  haystack: string;
}

export const searchIndex: SearchItem[] = [
  ...guides.map((guide) => ({
    kind: "指南" as const,
    title: guide.title,
    subtitle: `${guide.section} · ${guide.minutes} 分钟`,
    to: `/guides/${guide.slug}`,
    haystack: `${guide.title} ${guide.description} ${guide.body}`.toLowerCase(),
  })),
  ...components.map((component) => ({
    kind: "组件" as const,
    title: component.name,
    subtitle: `${component.cn} · ${getGroup(component.group).label}`,
    to: `/components/${component.slug}`,
    haystack: `${component.name} ${component.cn} ${component.blurb}`.toLowerCase(),
  })),
];

export const featuredSearch: SearchItem[] = [
  searchIndex.find((item) => item.to === "/guides/getting-started")!,
  searchIndex.find((item) => item.to === "/guides/theming")!,
  searchIndex.find((item) => item.to === "/guides/migration")!,
  searchIndex.find((item) => item.to === "/components/button")!,
];
