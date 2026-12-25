import React from "react";
import { Link } from "react-router-dom";
import { guideSections, guides, totalMinutes } from "../data/guides";
import { GuideNav } from "../components/GuideNav";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export const Guides: React.FC = () => {
  useDocumentMeta(
    "指南 · React Native Paper 中文",
    "从安装、主题、字体到导航、测试与迁移，React Native Paper 6.x 的中文指南。"
  );

  return (
    <>
      <section className="container docs-hero">
        <div className="eyebrow">Handbook · 6.x</div>
        <h1>把 Material 用在真实项目里。</h1>
        <p>
          这些指南按项目实际发生的顺序编排：先让依赖跑起来，再处理主题、字体与图标；
          接上 React Navigation，最后是测试与 5.x 迁移。
        </p>
        <div className="docs-hero-meta">
          <span>{guides.length} 篇指南</span>
          <span>约 {totalMinutes} 分钟</span>
          <span>跟随 6.0 beta</span>
          <a href="https://github.com/callstack/react-native-paper/tree/main/docs/6.x/docs/guides" target="_blank" rel="noreferrer noopener">
            上游原文
          </a>
        </div>
      </section>

      <div className="container docs-layout docs-layout--wide">
        <aside className="docs-side">
          <GuideNav />
        </aside>
        <div className="docs-body docs-body--wide">
          {guideSections.map((group, groupIndex) => (
            <section className="index-section" key={group.section}>
              <div className="index-section-head">
                <h2>{group.section}</h2>
                <span>{String(groupIndex + 1).padStart(2, "0")} / {String(guideSections.length).padStart(2, "0")}</span>
              </div>
              <div>
                {group.items.map((guide, index) => (
                  <Link className="index-row" key={guide.slug} to={`/guides/${guide.slug}`}>
                    <span className="num">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{guide.title}</h3>
                      <p>{guide.description}</p>
                    </div>
                    <span className="meta">{guide.minutes} 分钟</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
};
