import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  components,
  getGroup,
  groups,
  groupCount,
  type GroupId,
} from "../data/components";
import { SearchIcon } from "../components/Icons";
import { useDocumentMeta } from "../lib/useDocumentMeta";

type Filter = "all" | GroupId;

export const Components: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initial = params.get("group");
  const [filter, setFilter] = useState<Filter>(
    groups.some((group) => group.id === initial) ? (initial as GroupId) : "all"
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    const next = params.get("group");
    setFilter(groups.some((group) => group.id === next) ? (next as GroupId) : "all");
  }, [params]);

  useDocumentMeta(
    "组件 · React Native Paper 中文",
    "React Native Paper 6.x 全部组件的索引、用法与常用属性。"
  );

  const changeFilter = (next: Filter) => {
    setFilter(next);
    const nextParams = new URLSearchParams(params);
    if (next === "all") nextParams.delete("group");
    else nextParams.set("group", next);
    setParams(nextParams, { replace: true });
  };

  const visibleGroups = filter === "all" ? groups : groups.filter((group) => group.id === filter);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleGroups
      .map((group) => ({
        group,
        items: components.filter(
          (component) =>
            component.group === group.id &&
            (!q ||
              `${component.name} ${component.cn} ${component.blurb}`
                .toLowerCase()
                .includes(q))
        ),
      }))
      .filter((entry) => entry.items.length > 0);
  }, [visibleGroups, query]);

  const total = results.reduce((sum, entry) => sum + entry.items.length, 0);

  return (
    <>
      <section className="container docs-hero">
        <div className="eyebrow">Catalog · 6.x</div>
        <h1>{components.length} 个组件，六种意图。</h1>
        <p>
          从一次点击到一整页导航。每个条目都对应 6.0 beta 的 API，
          详情页标出必须掌握的属性与官方源码位置。
        </p>
        <div className="docs-hero-meta">
          <span>{components.length} 个条目</span>
          <span>{groups.length} 个分组</span>
          <span>API · 6.0 beta</span>
        </div>
      </section>

      <div className="container">
        <div className="comp-tools comp-tools--sticky">
          <label className="comp-search">
            <SearchIcon size={15} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索组件，例如 Button、Card、输入框…"
              aria-label="搜索组件"
            />
            {query && (
              <button type="button" className="comp-clear" onClick={() => setQuery("")}>
                清除
              </button>
            )}
          </label>
          <div className="comp-filters" role="group" aria-label="按分组筛选">
            <button
              type="button"
              className={`filter-btn${filter === "all" ? " is-active" : ""}`}
              onClick={() => changeFilter("all")}
            >
              全部 <span>{components.length}</span>
            </button>
            {groups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`filter-btn${filter === group.id ? " is-active" : ""}`}
                onClick={() => changeFilter(group.id)}
              >
                {group.label} <span>{groupCount(group.id)}</span>
              </button>
            ))}
          </div>
        </div>

        {results.length === 0 ? (
          <div className="comp-empty">
            没有找到「{query}」。
            <button
              type="button"
              className="text-link"
              style={{ marginLeft: 8 }}
              onClick={() => {
                setQuery("");
                changeFilter("all");
              }}
            >
              查看全部组件
            </button>
          </div>
        ) : (
          <>
            {query && <p className="comp-result-note">找到 {total} 个组件</p>}
            {results.map(({ group, items }) => (
              <section className="comp-group" key={group.id}>
                <div className="comp-group-head">
                  <div>
                    <h2>{group.label}</h2>
                    <p>{group.desc}</p>
                  </div>
                  <span>{String(items.length).padStart(2, "0")} · {group.en}</span>
                </div>
                <div className="comp-cards">
                  {items.map((component) => (
                    <Link className="comp-card" key={component.slug} to={`/components/${component.slug}`}>
                      <div className="comp-card-top">
                        <span className="comp-glyph" aria-hidden="true">
                          {component.name.slice(0, 1)}
                        </span>
                        <span className="cn">
                          {component.badge && <b>{component.badge}</b>}
                          {component.cn}
                        </span>
                      </div>
                      <h3>{component.name}</h3>
                      <p>{component.blurb}</p>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
      </div>
    </>
  );
};
