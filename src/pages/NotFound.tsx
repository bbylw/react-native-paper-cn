import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export const NotFound: React.FC = () => {
  useDocumentMeta("页面未找到 · React Native Paper 中文");
  const location = useLocation();

  return (
    <div className="container">
      <div className="notfound">
        <span className="code">404</span>
        <h1>这一页没有被定义。</h1>
        <p>
          找不到 <span className="mono">{location.pathname}</span>。可能是链接过期，
          或者这份文档还没跟上 6.x。
        </p>
        <Link className="btn btn--ink" to="/">
          回到首页
        </Link>
      </div>
    </div>
  );
};
