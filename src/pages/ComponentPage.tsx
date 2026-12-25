import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  components,
  componentsByGroup,
  getComponent,
  getGroup,
  groups,
} from "../data/components";
import { CodeBlock } from "../components/CodeBlock";
import { NotFound } from "./NotFound";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export const ComponentPage: React.FC = () => {
  const { slug } = useParams();
  const component = getComponent(slug);

  useDocumentMeta(
    component ? `${component.name} ${component.cn} · React Native Paper 中文` : "未找到组件",
    component?.blurb
  );

  if (!component) return <NotFound />;

  const group = getGroup(component.group);
  const parent = component.parent ? getComponent(component.parent) : undefined;
  const siblings = componentsByGroup(component.group).filter((item) => item.slug !== component.slug);
  const children = components.filter((item) => item.parent === component.slug);
  const source = component.source ?? component.name;
  const sourceUrl = `https://github.com/callstack/react-native-paper/blob/main/src/components/${source}.tsx`;
  const imported = component.usage?.match(/import\s*\{([^}]+)\}\s*from\s*['"]react-native-paper['"]/);
  const importName = imported ? imported[1].split(",")[0].trim() : component.name.split(".")[0];
  const importCode = `import { ${importName} } from 'react-native-paper';`;

  return (
    <>
      <section className="container comp-head">
        <div className="breadcrumb">
          <Link to="/components">组件</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/components?group=${group.id}`}>{group.label}</Link>
          <span aria-hidden="true">/</span>
          <span>{component.name}</span>
        </div>
        <div className="comp-head-top">
          <span className="chip chip--solid">{group.label}</span>
          <span className="chip">{group.en}</span>
          {component.badge && <span className="chip">{component.badge} API</span>}
          {parent && (
            <Link className="chip" to={`/components/${parent.slug}`}>
              属于 {parent.name}
            </Link>
          )}
        </div>
        <h1>
          {component.name}
          <small>{component.cn}</small>
        </h1>
        <p>{component.blurb}</p>
      </section>

      <div className="container docs-layout">
        <aside className="docs-side comp-docs-side">
          <nav className="docs-nav" aria-label="组件目录">
            {groups.map((entry) => (
              <div className="docs-nav-group" key={entry.id}>
                <div className="docs-nav-title">
                  <span>{entry.label}</span>
                  <span>{String(componentsByGroup(entry.id).length).padStart(2, "0")}</span>
                </div>
                {componentsByGroup(entry.id).map((item) => (
                  <Link
                    key={item.slug}
                    to={`/components/${item.slug}`}
                    className={item.slug === component.slug ? "is-active" : undefined}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <div className="docs-body comp-body">
          <section className="comp-section comp-import">
            <h2 id="import">引入</h2>
            <CodeBlock code={importCode} lang="tsx" />
          </section>

          <section className="comp-section">
            <h2 id="usage">用法</h2>
            <p>下面是最小可运行的例子；所有示例都按 6.0 的属性书写。</p>
            <CodeBlock code={component.usage ?? `<${component.name} />`} lang="tsx" />
          </section>

          <section className="comp-section">
            <h2 id="props">常用属性</h2>
            {component.props && component.props.length > 0 ? (
              <>
                <p>只列出最常调整的属性，完整签名以 TypeScript 定义为准。</p>
                <div style={{ overflowX: "auto", marginTop: 14 }}>
                  <table className="prop-table">
                    <thead>
                      <tr>
                        <th>属性</th>
                        <th>类型</th>
                        <th>默认值</th>
                        <th>说明</th>
                      </tr>
                    </thead>
                    <tbody>
                      {component.props.map((prop) => (
                        <tr key={prop.name}>
                          <td>{prop.name}</td>
                          <td>{prop.type}</td>
                          <td>{prop.default ?? "—"}</td>
                          <td>{prop.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <p>
                {parent
                  ? `这是 ${parent.name} 的组合子组件，多数布局由父级插槽统一编排；自身属性仍以 TypeScript 定义与官方源码为准。`
                  : "本页不展开完整属性表；完整签名以 TypeScript 定义与官方源码为准，边界情况请直接读源码。"}
              </p>
            )}
          </section>

          {children.length > 0 && (
            <section className="comp-section">
              <h2>相关组件</h2>
              <p>同一家族里更具体的形态。</p>
              <div className="comp-cards" style={{ marginTop: 14 }}>
                {children.map((child) => (
                  <Link className="comp-card" key={child.slug} to={`/components/${child.slug}`}>
                    <div className="comp-card-top">
                      <span className="comp-glyph" aria-hidden="true">
                        {child.name.slice(0, 1)}
                      </span>
                      <span className="cn">{child.cn}</span>
                    </div>
                    <h3>{child.name}</h3>
                    <p>{child.blurb}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="comp-section">
            <h2 id="resources">官方资源</h2>
            <p>
              中文页只做导读与整理，API 的最终解释权归上游。遇到边界情况，
              直接读源码或提交 issue。
            </p>
            <div className="hero-actions" style={{ marginTop: 16 }}>
              <a className="btn btn--ghost" href={sourceUrl} target="_blank" rel="noreferrer noopener">
                查看源码
              </a>
              <a
                className="btn btn--ghost"
                href="https://github.com/callstack/react-native-paper/issues"
                target="_blank"
                rel="noreferrer noopener"
              >
                提交 issue
              </a>
            </div>
          </section>
        </div>

        <aside className="comp-aside">
          <div className="aside-block">
            <h3>同组组件</h3>
            <ul>
              {siblings.map((item) => (
                <li key={item.slug}>
                  <Link to={`/components/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="aside-block">
            <h3>本页</h3>
            <ul>
              <li><a href="#import">引入</a></li>
              <li><a href="#usage">用法</a></li>
              <li><a href="#props">常用属性</a></li>
              <li><a href="#resources">官方资源</a></li>
            </ul>
          </div>
          <div className="aside-block">
            <h3>版本</h3>
            <p className="aside-note">
              对应 6.0.0-beta.0。5.x 的旧属性已在迁移指南中列出替换方式。
            </p>
            <p className="aside-note">
              <Link to="/guides/migration" style={{ color: "var(--accent)" }}>
                查看迁移指南
              </Link>
            </p>
          </div>
        </aside>
      </div>
    </>
  );
};
