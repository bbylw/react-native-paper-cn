import React from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Guides } from "./pages/Guides";
import { Guide } from "./pages/Guide";
import { Components } from "./pages/Components";
import { ComponentPage } from "./pages/ComponentPage";
import { Showcase } from "./pages/Showcase";
import { NotFound } from "./pages/NotFound";

const AppRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <div className="page" key={location.pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<Guide />} />
        <Route path="/components" element={<Components />} />
        <Route path="/components/:slug" element={<ComponentPage />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export const App: React.FC = () => (
  <BrowserRouter>
    <Layout>
      <AppRoutes />
    </Layout>
  </BrowserRouter>
);
