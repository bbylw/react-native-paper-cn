import gettingStarted from "../content/guides/getting-started.md";
import theming from "../content/guides/theming.md";
import fonts from "../content/guides/fonts.md";
import icons from "../content/guides/icons.md";
import reactNavigation from "../content/guides/react-navigation.md";
import themingWithReactNavigation from "../content/guides/theming-with-react-navigation.md";
import navigationBar from "../content/guides/navigation-bar.md";
import testing from "../content/guides/testing.md";
import rtl from "../content/guides/rtl.md";
import rippleEffect from "../content/guides/ripple-effect.md";
import reactNativeWeb from "../content/guides/react-native-web.md";
import recommendedLibraries from "../content/guides/recommended-libraries.md";
import contributing from "../content/guides/contributing.md";
import migration from "../content/guides/migration.md";
import { extractHeadings, parseFrontmatter, type Heading } from "../lib/markdown";

export interface Guide {
  slug: string;
  title: string;
  description: string;
  section: string;
  order: number;
  minutes: number;
  body: string;
  headings: Heading[];
}

const sources: { slug: string; raw: string }[] = [
  { slug: "getting-started", raw: gettingStarted },
  { slug: "react-native-web", raw: reactNativeWeb },
  { slug: "theming", raw: theming },
  { slug: "fonts", raw: fonts },
  { slug: "icons", raw: icons },
  { slug: "ripple-effect", raw: rippleEffect },
  { slug: "rtl", raw: rtl },
  { slug: "react-navigation", raw: reactNavigation },
  { slug: "theming-with-react-navigation", raw: themingWithReactNavigation },
  { slug: "navigation-bar", raw: navigationBar },
  { slug: "testing", raw: testing },
  { slug: "recommended-libraries", raw: recommendedLibraries },
  { slug: "contributing", raw: contributing },
  { slug: "migration", raw: migration },
];

export const sectionOrder = ["入门", "外观", "导航", "工程", "迁移"] as const;

export const guides: Guide[] = sources.map(({ slug, raw }) => {
  const { data, body } = parseFrontmatter(raw);
  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    section: data.section ?? "入门",
    order: Number(data.order ?? 0),
    minutes: Number(data.minutes ?? 5),
    body,
    headings: extractHeadings(body),
  };
});

export const guideSections = sectionOrder
  .map((section) => ({
    section,
    items: guides
      .filter((guide) => guide.section === section)
      .sort((a, b) => a.order - b.order),
  }))
  .filter((group) => group.items.length > 0);

export const getGuide = (slug?: string) =>
  guides.find((guide) => guide.slug === slug);

export const getAdjacentGuides = (slug: string) => {
  const ordered = guideSections.flatMap((group) => group.items);
  const index = ordered.findIndex((guide) => guide.slug === slug);
  return {
    previous: index > 0 ? ordered[index - 1] : undefined,
    next: index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : undefined,
  };
};

export const totalMinutes = guides.reduce((sum, guide) => sum + guide.minutes, 0);
