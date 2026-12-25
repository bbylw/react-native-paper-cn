import React from "react";
import { Link } from "react-router-dom";
import { guideSections } from "../data/guides";

interface GuideNavProps {
  activeSlug?: string;
}

export const GuideNav: React.FC<GuideNavProps> = ({ activeSlug }) => (
  <nav className="docs-nav" aria-label="指南目录">
    {guideSections.map((group) => (
      <div className="docs-nav-group" key={group.section}>
        <div className="docs-nav-title">
          <span>{group.section}</span>
          <span>{String(group.items.length).padStart(2, "0")}</span>
        </div>
        {group.items.map((guide) => (
          <Link
            key={guide.slug}
            to={`/guides/${guide.slug}`}
            className={guide.slug === activeSlug ? "is-active" : undefined}
          >
            {guide.title}
            <small>{guide.minutes}m</small>
          </Link>
        ))}
      </div>
    ))}
  </nav>
);
