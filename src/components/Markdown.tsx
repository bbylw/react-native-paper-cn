import React, { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./CodeBlock";
import { extractHeadings } from "../lib/markdown";

const extractText = (node: ReactNode): string => {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (typeof node === "object" && "props" in (node as any)) {
    return extractText((node as any).props?.children);
  }
  return "";
};

interface MarkdownProps {
  content: string;
}

export const Markdown: React.FC<MarkdownProps> = ({ content }) => {
  const headings = useMemo(() => extractHeadings(content), [content]);

  const rendered = useMemo(() => {
    let cursor = 0;
    const nextId = () => headings[cursor++]?.id ?? `s-${cursor}`;

    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 id={nextId()}>{children}</h2>,
          h3: ({ children }) => <h3 id={nextId()}>{children}</h3>,
          a: ({ href = "", children }) => {
            if (href.startsWith("http")) {
              return (
                <a href={href} target="_blank" rel="noreferrer noopener">
                  {children}
                </a>
              );
            }
            if (href.startsWith("#")) {
              return <a href={href}>{children}</a>;
            }
            return <Link to={href}>{children}</Link>;
          },
          pre: ({ children }) => {
            const child = Array.isArray(children) ? children[0] : children;
            const props = (child as any)?.props ?? {};
            const className: string = props.className ?? "";
            const match = /language-([\w-]+)/.exec(className);
            const code = extractText(props.children).replace(/\n$/, "");
            return <CodeBlock code={code} lang={match?.[1] ?? "text"} />;
          },
          code: ({ className, children }) => {
            if (className?.includes("language-")) {
              return <code className={className}>{children}</code>;
            }
            return <code>{children}</code>;
          },
          table: ({ children }) => (
            <div className="table-wrap">
              <table>{children}</table>
            </div>
          ),
          img: ({ src, alt }) => (
            <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    );
  }, [content, headings]);

  return <div className="prose">{rendered}</div>;
};
