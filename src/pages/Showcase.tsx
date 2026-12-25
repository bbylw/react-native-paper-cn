import React, { useMemo, useState } from "react";
import { showcaseApps } from "../data/showcase";
import { useDocumentMeta } from "../lib/useDocumentMeta";

type Platform = "all" | "ios" | "android" | "github";

const isLight = (hex: string) => {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map((char) => char + char).join("") : value;
  const [r, g, b] = [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.62;
};

const FILTERS: { id: Platform; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "ios", label: "App Store" },
  { id: "android", label: "Google Play" },
  { id: "github", label: "开源" },
];

export const Showcase: React.FC = () => {
  const [platform, setPlatform] = useState<Platform>("all");

  useDocumentMeta(
    "展示 · React Native Paper 中文",
    "使用 React Native Paper 构建的真实应用。"
  );

  const apps = useMemo(
    () =>
      platform === "all"
        ? showcaseApps
        : showcaseApps.filter((app) => Boolean(app[platform])),
    [platform]
  );

  return (
    <>
      <section className="container docs-hero">
        <div className="eyebrow">Showcase · Built with Paper</div>
        <h1>
          真实的应用，<span className="showcase-h1-break"><br /></span>同一套 Material。
        </h1>
        <p>
          从习惯追踪到地震速报，这些产品把 Paper 用在生产环境里。
          这里不截屏，只用一块取自应用的色，记住它们的名字。
        </p>
        <div className="docs-hero-meta">
          <span>{showcaseApps.length} 款应用</span>
          <span>{showcaseApps.filter((app) => app.github).length} 个开源</span>
          <span>持续收录</span>
        </div>
      </section>

      <div className="container">
        <div className="comp-tools">
          <div className="comp-filters" role="group" aria-label="按平台筛选">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-btn${platform === filter.id ? " is-active" : ""}`}
                onClick={() => setPlatform(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <span className="showcase-count">
            {String(apps.length).padStart(2, "0")} / {String(showcaseApps.length).padStart(2, "0")}
          </span>
        </div>

        <div className="showcase-grid">
          {apps.map((app, index) => (
            <article
              className="showcase-card"
              key={app.name}
              style={{ "--app-color": app.color } as React.CSSProperties}
            >
              <div className="showcase-card-top">
                <span
                  className="showcase-swatch"
                  style={{
                    background: app.color,
                    color: isLight(app.color) ? "#17130d" : "#faf6ec",
                  }}
                  aria-hidden="true"
                >
                  {app.name.slice(0, 1)}
                </span>
                <span className="index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h2>{app.name}</h2>
              <div className="showcase-links">
                {app.ios && (
                  <a href={app.ios} target="_blank" rel="noreferrer noopener">
                    App Store
                  </a>
                )}
                {app.android && (
                  <a href={app.android} target="_blank" rel="noreferrer noopener">
                    Google Play
                  </a>
                )}
                {app.github && (
                  <a href={app.github} target="_blank" rel="noreferrer noopener">
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="showcase-note">
          你的应用也在使用 Paper？在 GitHub Discussions 的 Show and tell
          里分享，下一版会收录。
        </p>
      </div>
    </>
  );
};
