import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SiteThemeProvider } from "../lib/siteTheme";
import { Header } from "./Header";
import { Footer } from "./Footer";

const ScrollManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      }, 40);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, location.hash]);

  return null;
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <SiteThemeProvider>
    <ScrollManager />
    <div className="site">
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <Header />
      <main id="main" className="site-main">
        {children}
      </main>
      <Footer />
    </div>
  </SiteThemeProvider>
);
