"use client";

import { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Theme, getThemeCSS } from "@/lib/themes";

interface Props {
  markdown: string;
  theme: Theme;
  previewRef: React.RefObject<HTMLDivElement | null>;
}

export default function MarkdownPreview({ markdown, theme, previewRef }: Props) {
  const themeCSS = useMemo(() => getThemeCSS(theme), [theme]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
      <div
        ref={previewRef}
        className="themed-markdown"
        style={{ background: theme.bg, minHeight: "100%" }}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
      </div>
    </>
  );
}
