import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { featuredSearch, searchIndex, type SearchItem } from "../data/searchIndex";
import { SearchIcon } from "./Icons";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export const SearchDialog: React.FC<SearchDialogProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = useMemo<SearchItem[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return featuredSearch;

    const scored = searchIndex
      .map((item) => {
        const title = item.title.toLowerCase();
        const subtitle = item.subtitle.toLowerCase();
        let score = 0;
        if (title === trimmed) score += 120;
        else if (title.startsWith(trimmed)) score += 90;
        else if (title.includes(trimmed)) score += 60;
        if (subtitle.includes(trimmed)) score += 18;
        if (item.haystack.includes(trimmed)) score += 8;
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 14).map((entry) => entry.item);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Tab") {
        const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
          'button, input, a[href], [tabindex]:not([tabindex="-1"])'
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
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive((index) => (results.length ? (index + 1) % results.length : 0));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive((index) =>
          results.length ? (index - 1 + results.length) % results.length : 0
        );
      }
      if (event.key === "Enter" && results[active]) {
        event.preventDefault();
        onClose();
        navigate(results[active].to);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, active, navigate, onClose]);

  if (!open) return null;

  let lastKind = "";

  return (
    <div
      className="search-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="search-panel" role="dialog" aria-modal="true" aria-label="搜索" ref={panelRef}>
        <div className="search-field">
          <SearchIcon size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索指南、组件或 API…"
            aria-label="搜索指南、组件或 API"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="search-esc" onClick={onClose} aria-label="关闭搜索">
            ESC
          </button>
        </div>
        <div className="search-results">
          {results.length === 0 ? (
            <div className="search-empty">
              没有找到「{query}」。试试「主题」「Button」或「迁移」。
            </div>
          ) : (
            results.map((item, index) => {
              const showLabel = item.kind !== lastKind;
              lastKind = item.kind;
              return (
                <React.Fragment key={item.to}>
                  {showLabel && <div className="search-group-label">{item.kind}</div>}
                  <button
                    type="button"
                    className={`search-result${index === active ? " is-selected" : ""}`}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => {
                      onClose();
                      navigate(item.to);
                    }}
                  >
                    <span>{item.title}</span>
                    <small>{item.subtitle}</small>
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
