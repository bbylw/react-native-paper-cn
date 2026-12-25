import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  componentsByGroup,
  groupCount,
  groups,
  totalComponents,
} from "../data/components";
import { guides } from "../data/guides";
import { CheckIcon, CopyIcon } from "../components/Icons";

const MANAGERS = [
  { id: "npm", label: "npm", command: "npm install react-native-paper" },
  { id: "pnpm", label: "pnpm", command: "pnpm add react-native-paper" },
  { id: "yarn", label: "yarn", command: "yarn add react-native-paper" },
  { id: "bun", label: "bun", command: "bun add react-native-paper" },
];

const InstallBox: React.FC = () => {
  const [manager, setManager] = useState(MANAGERS[0]);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(manager.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="install">
      <div className="install-tabs" role="tablist" aria-label="包管理器">
        {MANAGERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === manager.id}
            className={`install-tab${item.id === manager.id ? " is-active" : ""}`}
            onClick={() => setManager(item)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="install-cmd">
        <code>{manager.command}</code>
        <button
          type="button"
          className={`copy-btn${copied ? " is-copied" : ""}`}
          onClick={copy}
          aria-label="复制安装命令"
        >
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
        </button>
      </div>
    </div>
  );
};

type Seed = {
  name: string;
  hex: string;
  shape: string;
  vars: Record<string, string>;
};

const SEEDS: Seed[] = [
  {
    name: "靛紫",
    hex: "#4a36cf",
    shape: "14px",
    vars: {
      "--seed-primary": "#4a36cf",
      "--seed-on-primary": "#ffffff",
      "--seed-primary-container": "#e3ddff",
      "--seed-on-primary-container": "#150066",
      "--seed-secondary-container": "#e7e0f8",
      "--seed-on-secondary-container": "#1d192b",
      "--seed-surface": "#fbf8ff",
      "--seed-on-surface": "#1b1b22",
      "--seed-on-surface-variant": "#47464f",
      "--seed-outline": "#787680",
      "--seed-container": "#e6e0f3",
      "--seed-on-container": "#1b1b22",
    },
  },
  {
    name: "苔绿",
    hex: "#4c6b4f",
    shape: "14px",
    vars: {
      "--seed-primary": "#3f6a4a",
      "--seed-on-primary": "#ffffff",
      "--seed-primary-container": "#c6ecd0",
      "--seed-on-primary-container": "#00210f",
      "--seed-secondary-container": "#d7e8d8",
      "--seed-on-secondary-container": "#122116",
      "--seed-surface": "#f8fbf4",
      "--seed-on-surface": "#191d17",
      "--seed-on-surface-variant": "#444940",
      "--seed-outline": "#74796f",
      "--seed-container": "#e0f0df",
      "--seed-on-container": "#122116",
    },
  },
  {
    name: "陶土",
    hex: "#b3552f",
    shape: "18px",
    vars: {
      "--seed-primary": "#a4492c",
      "--seed-on-primary": "#ffffff",
      "--seed-primary-container": "#ffdbcf",
      "--seed-on-primary-container": "#3a0b00",
      "--seed-secondary-container": "#f6ded5",
      "--seed-on-secondary-container": "#2a160f",
      "--seed-surface": "#fff8f5",
      "--seed-on-surface": "#221a17",
      "--seed-on-surface-variant": "#53433d",
      "--seed-outline": "#85736c",
      "--seed-container": "#f9e2d8",
      "--seed-on-container": "#2a160f",
    },
  },
  {
    name: "深海",
    hex: "#1f5f8b",
    shape: "10px",
    vars: {
      "--seed-primary": "#1c5f83",
      "--seed-on-primary": "#ffffff",
      "--seed-primary-container": "#c9e6f8",
      "--seed-on-primary-container": "#001e2e",
      "--seed-secondary-container": "#d3e5ef",
      "--seed-on-secondary-container": "#0b1e28",
      "--seed-surface": "#f7fafc",
      "--seed-on-surface": "#181c1f",
      "--seed-on-surface-variant": "#41484d",
      "--seed-outline": "#71787d",
      "--seed-container": "#dceaf2",
      "--seed-on-container": "#0b1e28",
    },
  },
  {
    name: "麦金",
    hex: "#b08b2e",
    shape: "22px",
    vars: {
      "--seed-primary": "#7a5c00",
      "--seed-on-primary": "#ffffff",
      "--seed-primary-container": "#ffe08b",
      "--seed-on-primary-container": "#251a00",
      "--seed-secondary-container": "#f0e3c4",
      "--seed-on-secondary-container": "#221b05",
      "--seed-surface": "#fffbf3",
      "--seed-on-surface": "#1f1b10",
      "--seed-on-surface-variant": "#4e4634",
      "--seed-outline": "#7f7661",
      "--seed-container": "#f4e7c9",
      "--seed-on-container": "#221b05",
    },
  },
];

const SpecimenBoard: React.FC = () => {
  const [seed, setSeed] = useState(SEEDS[0]);
  const style = useMemo(
    () => ({ ...seed.vars, "--seed-shape": seed.shape } as React.CSSProperties),
    [seed]
  );

  return (
    <div className="specimen">
      <div className="specimen-head">
        <span className="label">Live specimen · 种子色</span>
        <div className="seed-row" role="group" aria-label="选择种子色">
          {SEEDS.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`seed${item.hex === seed.hex ? " is-active" : ""}`}
              style={{ background: item.hex }}
              onClick={() => setSeed(item)}
              aria-label={`种子色 ${item.name}`}
              aria-pressed={item.hex === seed.hex}
              title={item.name}
            />
          ))}
        </div>
      </div>
      <div className="specimen-stage">
        <div className="phone">
          <div className="phone-screen" style={style}>
            <div className="phone-status">
              <span>9:41</span>
              <span className="bars" aria-hidden="true">
                <i /> <i /> <i />
              </span>
            </div>
            <div className="phone-appbar">
              <b>Paper</b>
              <span className="phone-avatar">林</span>
            </div>
            <div className="phone-body">
              <div className="phone-kicker">Monday · 09:41</div>
              <div className="phone-title">
                早上好，<em>林</em>。
              </div>
              <div className="phone-card">
                <div className="phone-card-top">
                  <span>今日进度</span>
                  <span>68%</span>
                </div>
                <h4>把表单交出去</h4>
                <p>还有 3 个组件等你查看。</p>
                <div className="phone-chips">
                  <span className="phone-chip is-filled">已发布</span>
                  <span className="phone-chip">草稿</span>
                </div>
              </div>
              <div className="phone-field">
                <span>邮箱</span>
                you@paper.dev
              </div>
              <div className="phone-row">
                <span>深色模式</span>
                <span className="phone-toggle">
                  <i />
                </span>
              </div>
              <div className="phone-cta">查看组件</div>
            </div>
            <div className="phone-fab" aria-hidden="true">
              +
            </div>
          </div>
        </div>
      </div>
      <div className="specimen-caption">
        <span>切换种子色，整套主题随之生长。形状也由它决定。</span>
        <span className="mono">M3 · TONAL_SPOT</span>
      </div>
    </div>
  );
};

const FEATURES = [
  {
    num: "01",
    title: "一颗种子色，长成整套主题",
    desc: "Material 3 的色调算法从 seed color 推导明暗两套 scheme。按钮、输入框、卡片共享同一套语义色，不必逐件对齐。",
    mono: "useTheme() · MD3LightTheme",
  },
  {
    num: "02",
    title: "为触感而写的组件",
    desc: "Ripple、elevation、state layer 都按 Material 的节奏实现。按下 Button 的一瞬间，界面会给出恰好的回应。",
    mono: "TouchableRipple · state layer",
  },
  {
    num: "03",
    title: "三端之间，不折断",
    desc: "同一份代码在 iOS、Android 与 Web 上保持结构与语气。通过 React Native Web，文档站里的示例就是线上界面。",
    mono: "iOS · Android · Web",
  },
  {
    num: "04",
    title: "无障碍与 RTL 默认在场",
    desc: "角色、标签与焦点顺序是组件的一部分，而不是补丁。6.0 起 RTL 与 reduce motion 也进入默认路径。",
    mono: "accessibilityRole · I18nManager",
  },
];

const GUIDE_PICKS = ["getting-started", "theming", "navigation-bar"];

export const Home: React.FC = () => {
  const picks = GUIDE_PICKS.map((slug) => guides.find((guide) => guide.slug === slug)!).filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="line" />
              <span className="eyebrow">React Native Paper · 6.0 beta</span>
            </div>
            <h1>
              <span className="hero-h1-latin">Material</span> 的秩序，
              <br />
              <span className="latin">native</span> 的手感。
            </h1>
            <p className="hero-lead">
              遵循 Material Design 3 的跨平台组件库。{totalComponents} 个组件共用一颗种子色，
              在 iOS、Android 与 Web 上给出同一套克制、清晰的触感。
            </p>
            <div className="hero-actions">
              <Link className="btn btn--ink" to="/guides/getting-started">
                开始使用
              </Link>
              <Link className="btn btn--ghost" to="/components">
                浏览组件
              </Link>
            </div>
            <InstallBox />
            <div className="hero-meta">
              <span>
                {totalComponents} 个组件<i />
              </span>
              <span>
                3 个平台<i />
              </span>
              <span>MIT 许可</span>
            </div>
          </div>
          <SpecimenBoard />
        </div>
      </section>

      <section className="container">
        <div className="stats">
          <div className="stat">
            <b>{totalComponents}</b>
            <span>Components</span>
          </div>
          <div className="stat">
            <b>3</b>
            <span>Platforms</span>
          </div>
          <div className="stat">
            <b>6.0</b>
            <span>Material You</span>
          </div>
          <div className="stat">
            <b>MIT</b>
            <span>Open source</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <div className="eyebrow">01 — Why Paper</div>
            <h2>不发明新的语言，<br />只把 Material 做对。</h2>
          </div>
          <p>
            6.0 是一次彻底的重写：ESM、React 19、New Architecture、Reanimated。
            表面仍是熟悉的组件，底下的每一层都被重新校准。
          </p>
        </div>
        <div className="features">
          {FEATURES.map((feature) => (
            <article className="feature" key={feature.num}>
              <span className="feature-num">{feature.num}</span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <span className="mono">{feature.mono}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <div className="eyebrow">02 — Catalog</div>
            <h2>按意图寻找组件。</h2>
          </div>
          <p>
            六个分组，覆盖从一次点击到一整页导航。每个条目都标注了 6.0 的
            API 变化与官方源码位置。
          </p>
        </div>
        <div className="catalog-preview">
          {groups.map((group) => {
            const items = componentsByGroup(group.id);
            const visible = items.slice(0, 3);
            return (
              <Link className="catalog-block" key={group.id} to={`/components?group=${group.id}`}>
                <div className="catalog-block-head">
                  <h3>{group.label}</h3>
                  <span>{String(groupCount(group.id)).padStart(2, "0")}</span>
                </div>
                <ul>
                  {visible.map((component) => (
                    <li key={component.slug}>
                      <span>{component.name}</span>
                      <em>{component.cn}</em>
                    </li>
                  ))}
                  {items.length > visible.length && (
                    <li className="more">全部 {items.length} 个</li>
                  )}
                </ul>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <div className="eyebrow">03 — Guides</div>
            <h2>从安装到上线。</h2>
          </div>
          <p>
            指南按真实项目顺序排列：先跑起来，再谈主题、字体与导航，
            最后处理测试与迁移。
          </p>
        </div>
        <div className="guide-grid">
          {picks.map((guide, index) => (
            <Link className="guide-card" key={guide.slug} to={`/guides/${guide.slug}`}>
              <div className="guide-card-top">
                <span className="guide-card-num">0{index + 1}</span>
                <span className="chip">{guide.section}</span>
              </div>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <div className="guide-card-foot">
                <span>{guide.minutes} 分钟</span>
                <span>阅读全文</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: "clamp(24px, 4vw, 48px)" }}>
        <div className="migration">
          <div className="migration-nums" aria-hidden="true">
            <b>5</b>
            <span>TO</span>
            <b>6</b>
          </div>
          <div>
            <h2>从 5.x 过来？变化比想象中多。</h2>
            <p>
              PaperProvider 成为必需，Button 的 mode 改名，Card 改用插槽，
              Dialog 与 Snackbar 自带 Portal。用迁移指南逐条对照。
            </p>
          </div>
          <Link className="btn" to="/guides/migration">
            查看迁移指南
          </Link>
        </div>
      </section>
    </>
  );
};
