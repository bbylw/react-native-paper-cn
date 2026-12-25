import React from "react";
import { Link } from "react-router-dom";

const COLUMNS = [
  {
    title: "文档",
    links: [
      { label: "快速开始", to: "/guides/getting-started" },
      { label: "主题", to: "/guides/theming" },
      { label: "字体", to: "/guides/fonts" },
      { label: "图标", to: "/guides/icons" },
      { label: "迁移到 6.0", to: "/guides/migration" },
    ],
  },
  {
    title: "组件",
    links: [
      { label: "操作", to: "/components?group=actions" },
      { label: "输入", to: "/components?group=inputs" },
      { label: "内容", to: "/components?group=content" },
      { label: "导航", to: "/components?group=navigation" },
      { label: "反馈", to: "/components?group=feedback" },
    ],
  },
  {
    title: "资源",
    links: [
      { label: "GitHub", href: "https://github.com/callstack/react-native-paper" },
      { label: "npm", href: "https://www.npmjs.com/package/react-native-paper" },
      { label: "示例工程", href: "https://github.com/callstack/react-native-paper/tree/main/example" },
      { label: "参与贡献", to: "/guides/contributing" },
    ],
  },
];

export const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand" aria-label="React Native Paper 首页">
            <span className="brand-mark" aria-hidden="true">P</span>
            <span className="brand-text">
              <span className="brand-name">Paper</span>
              <span className="brand-sub">React Native</span>
            </span>
          </Link>
          <p className="footer-tagline">
            Material 的形状，<br />
            React Native 的手感。
          </p>
          <p className="footer-note">
            遵循 Material Design 3 的开源组件库。颜色从一颗种子色生长，
            组件在 iOS、Android 与 Web 上保持同一种语气。
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div className="footer-col" key={column.title}>
            <h3>{column.title}</h3>
            <ul className="footer-links">
              {column.links.map((link) =>
                "to" in link && link.to ? (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ) : (
                  <li key={link.label}>
                    <a href={(link as { href: string }).href} target="_blank" rel="noreferrer noopener">
                      {link.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-eco">
        <a href="https://www.callstack.com/open-source" target="_blank" rel="noreferrer noopener">
          Callstack
        </a>
        <span className="dot" aria-hidden="true" />
        <a href="https://m3.material.io/" target="_blank" rel="noreferrer noopener">
          Material Design 3
        </a>
        <span className="dot" aria-hidden="true" />
        <a href="https://reactnavigation.org/" target="_blank" rel="noreferrer noopener">
          React Navigation
        </a>
        <span className="dot" aria-hidden="true" />
        <span>React Native 0.81+</span>
        <span className="dot" aria-hidden="true" />
        <span>MIT License</span>
      </div>

      <div className="footer-bottom">
        <span>© 2026 REACT NATIVE PAPER</span>
        <span>内容跟随 6.x · 组件与文档一同维护</span>
        <span className="footer-locale">
          <span className="dot" aria-hidden="true" /> 简体中文
        </span>
      </div>
    </div>
  </footer>
);
