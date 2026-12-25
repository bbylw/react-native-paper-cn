import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAdjacentGuides, getGuide } from "../data/guides";
import { GuideNav } from "../components/GuideNav";
import { Markdown } from "../components/Markdown";
import { NotFound } from "./NotFound";
import { useDocumentMeta } from "../lib/useDocumentMeta";

const SOURCE_EXT: Record<string, string> = {
  "getting-started": "mdx",
  theming: "mdx",
  icons: "mdx",
  migration: "md",
};

export const Guide: React.FC = () => {
  const { slug } = useParams();
  const guide = getGuide(slug);
  const [activeId, setActiveId] = useState("");

  useDocumentMeta(
    guide ? `${guide.title} · React Native Paper 中文` : "未找到指南",
    guide?.description
  );

  useEffect(() => {
    if (!guide) return;
    const update = () => {
      let current = guide.headings[0]?.id ?? "";
      for (const heading of guide.headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= 132) {
          current = heading.id;
        }
      }
      setActiveId(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [guide]);

  if (!guide) return <NotFound />;

  const { previous, next } = getAdjacentGuides(guide.slug);
  const extension = SOURCE_EXT[guide.slug] ?? "md";
  const sourceUrl = `https://github.com/callstack/react-native-paper/blob/main/docs/6.x/docs/guides/${guide.slug}.${extension}`;

  return (
    <div className="container">
      <header className="guide-head">
        <div className="breadcrumb">
          <Link to="/guides">指南</Link>
          <span aria-hidden="true">/</span>
          <span>{guide.section}</span>
        </div>
        <h1>{guide.title}</h1>
        <p>{guide.description}</p>
        <div className="guide-meta">
          <span>{guide.minutes} 分钟</span>
          <span>6.x</span>
          <span>简体中文</span>
        </div>
      </header>

      <div className="docs-layout">
        <aside className="docs-side">
          <GuideNav activeSlug={guide.slug} />
        </aside>
        <article className="docs-body">
          <div className="guide-body prose">
            <Markdown content={guide.body} />
          </div>
          <footer className="guide-foot">
            <div className="guide-foot-links">
              <span>发现错误？欢迎提交 issue 或直接修改上游文档。</span>
              <a href={sourceUrl} target="_blank" rel="noreferrer noopener">
                在 GitHub 查看原文
              </a>
            </div>
            <div className="guide-pager">
              {previous ? (
                <Link className="pager-card" to={`/guides/${previous.slug}`}>
                  <span>上一篇</span>
                  <b>{previous.title}</b>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link className="pager-card is-next" to={`/guides/${next.slug}`}>
                  <span>下一篇</span>
                  <b>{next.title}</b>
                </Link>
              ) : (
                <span />
              )}
            </div>
          </footer>
        </article>
        <aside className="docs-toc">
          <h3>本页目录</h3>
          {guide.headings.map((heading) => (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              className={`${heading.level === 3 ? "toc-l3" : ""}${activeId === heading.id ? " is-active" : ""}`.trim() || undefined}
            >
              {heading.text}
            </a>
          ))}
        </aside>
      </div>
    </div>
  );
};
