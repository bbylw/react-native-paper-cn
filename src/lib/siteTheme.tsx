import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type SiteTheme = "light" | "dark";

interface SiteThemeValue {
  theme: SiteTheme;
  toggle: () => void;
}

const SiteThemeContext = createContext<SiteThemeValue>({
  theme: "light",
  toggle: () => {},
});

const readTheme = (): SiteTheme => {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
};

export const SiteThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<SiteTheme>(readTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("rnp-theme", theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  return (
    <SiteThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </SiteThemeContext.Provider>
  );
};

export const useSiteTheme = () => useContext(SiteThemeContext);
