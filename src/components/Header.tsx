import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useSiteTheme } from "../lib/siteTheme";
import { SearchDialog } from "./SearchDialog";
import { CloseIcon, GithubIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon } from "./Icons";

const NAV = [
  { to: "/", label: "首页", end: true },
  { to: "/guides", label: "指南" },
  { to: "/components", label: "组件" },
  { to: "/showcase", label: "展示" },
];

const Brand: React.FC = () => (
  <NavLink to="/" className="brand" aria-label="React Native Paper 首页">
    <span className="brand-mark" aria-hidden="true">P</span>
    <span className="brand-text">
      <span className="brand-name">Paper</span>
      <span className="brand-sub">React Native</span>
    </span>
  </NavLink>
);

export const Header: React.FC = () => {
  const { theme, toggle } = useSiteTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    if (menuOpen) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const timer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>(".mobile-menu-top .icon-btn")?.focus();
    }, 30);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
      }
      if (event.key === "Tab") {
        const focusables = menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      menuTriggerRef.current?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      } else if (event.key === "/" && !typing && !searchOpen) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="nav" aria-label="主导航">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-meta">
            <NavLink to="/guides/migration" className="version-pill">
              <span className="version-dot" aria-hidden="true" />
              <b>6.0</b> beta
            </NavLink>
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="搜索"
            >
              <SearchIcon size={15} />
              <span>搜索</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggle}
              aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
              title={theme === "dark" ? "浅色模式" : "深色模式"}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <a
              className="icon-btn"
              href="https://github.com/callstack/react-native-paper"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub 仓库"
              title="GitHub"
            >
              <GithubIcon />
            </a>
            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="打开菜单"
              aria-expanded={menuOpen}
              ref={menuTriggerRef}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="菜单" ref={menuRef}>
          <div className="mobile-menu-top">
            <Brand />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="关闭菜单"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="移动端导航">
            {NAV.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `mobile-link${isActive ? " is-active" : ""}`}
              >
                {item.label}
                <span>0{index + 1}</span>
              </NavLink>
            ))}
          </nav>
          <div className="mobile-menu-foot">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
            >
              搜索
            </button>
            <button type="button" onClick={toggle}>
              {theme === "dark" ? "浅色模式" : "深色模式"}
            </button>
            <a href="https://github.com/callstack/react-native-paper" target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
            <span>6.0 beta</span>
          </div>
        </div>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
