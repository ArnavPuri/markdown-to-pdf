export interface Theme {
  id: string;
  name: string;
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  bg: string;
  text: string;
  headingColor: string;
  linkColor: string;
  codeBg: string;
  codeText: string;
  borderColor: string;
  blockquoteBorder: string;
  blockquoteBg: string;
  tableBorderColor: string;
  tableHeaderBg: string;
}

export const themes: Theme[] = [
  {
    id: "classic",
    name: "Classic",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    fontSize: "16px",
    lineHeight: "1.8",
    bg: "#ffffff",
    text: "#1a1a1a",
    headingColor: "#111111",
    linkColor: "#1a5276",
    codeBg: "#f4f4f4",
    codeText: "#c7254e",
    borderColor: "#e0e0e0",
    blockquoteBorder: "#999999",
    blockquoteBg: "#fafafa",
    tableBorderColor: "#cccccc",
    tableHeaderBg: "#f0f0f0",
  },
  {
    id: "modern",
    name: "Modern",
    fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
    fontSize: "15px",
    lineHeight: "1.7",
    bg: "#ffffff",
    text: "#374151",
    headingColor: "#111827",
    linkColor: "#2563eb",
    codeBg: "#f1f5f9",
    codeText: "#0f172a",
    borderColor: "#e5e7eb",
    blockquoteBorder: "#3b82f6",
    blockquoteBg: "#eff6ff",
    tableBorderColor: "#d1d5db",
    tableHeaderBg: "#f9fafb",
  },
  {
    id: "github",
    name: "GitHub",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
    fontSize: "16px",
    lineHeight: "1.6",
    bg: "#ffffff",
    text: "#1f2328",
    headingColor: "#1f2328",
    linkColor: "#0969da",
    codeBg: "#f6f8fa",
    codeText: "#1f2328",
    borderColor: "#d1d9e0",
    blockquoteBorder: "#d1d9e0",
    blockquoteBg: "#ffffff",
    tableBorderColor: "#d1d9e0",
    tableHeaderBg: "#f6f8fa",
  },
  {
    id: "dark",
    name: "Dark",
    fontFamily: "'SF Mono', 'Fira Code', 'Cascadia Code', monospace",
    fontSize: "14px",
    lineHeight: "1.7",
    bg: "#0d1117",
    text: "#e6edf3",
    headingColor: "#f0f6fc",
    linkColor: "#58a6ff",
    codeBg: "#161b22",
    codeText: "#79c0ff",
    borderColor: "#30363d",
    blockquoteBorder: "#58a6ff",
    blockquoteBg: "#161b22",
    tableBorderColor: "#30363d",
    tableHeaderBg: "#161b22",
  },
  {
    id: "academic",
    name: "Academic",
    fontFamily: "'Computer Modern Serif', 'Latin Modern Roman', 'CMU Serif', 'Times New Roman', serif",
    fontSize: "17px",
    lineHeight: "1.9",
    bg: "#fffff8",
    text: "#111111",
    headingColor: "#000000",
    linkColor: "#800000",
    codeBg: "#f5f5dc",
    codeText: "#333333",
    borderColor: "#cccccc",
    blockquoteBorder: "#800000",
    blockquoteBg: "#fffff0",
    tableBorderColor: "#999999",
    tableHeaderBg: "#f5f5dc",
  },
  {
    id: "warmth",
    name: "Warmth",
    fontFamily: "'Merriweather', 'Palatino Linotype', 'Book Antiqua', serif",
    fontSize: "16px",
    lineHeight: "1.85",
    bg: "#fdf6e3",
    text: "#3b2e1a",
    headingColor: "#2c1810",
    linkColor: "#b35900",
    codeBg: "#f5ebe0",
    codeText: "#6b4226",
    borderColor: "#d4c4a8",
    blockquoteBorder: "#c67b30",
    blockquoteBg: "#faf0d7",
    tableBorderColor: "#c9b99a",
    tableHeaderBg: "#f0e4cc",
  },
];

export function getThemeCSS(theme: Theme): string {
  return `
    .themed-markdown {
      font-family: ${theme.fontFamily};
      font-size: ${theme.fontSize};
      line-height: ${theme.lineHeight};
      color: ${theme.text};
      background: ${theme.bg};
      max-width: 100%;
      padding: 2.5rem;
    }

    .themed-markdown h1,
    .themed-markdown h2,
    .themed-markdown h3,
    .themed-markdown h4,
    .themed-markdown h5,
    .themed-markdown h6 {
      color: ${theme.headingColor};
      margin-top: 1.5em;
      margin-bottom: 0.5em;
      font-weight: 700;
      line-height: 1.3;
    }

    .themed-markdown h1 { font-size: 2em; padding-bottom: 0.3em; border-bottom: 2px solid ${theme.borderColor}; }
    .themed-markdown h2 { font-size: 1.5em; padding-bottom: 0.2em; border-bottom: 1px solid ${theme.borderColor}; }
    .themed-markdown h3 { font-size: 1.25em; }
    .themed-markdown h4 { font-size: 1.1em; }

    .themed-markdown p { margin: 0.8em 0; }

    .themed-markdown a { color: ${theme.linkColor}; text-decoration: underline; }

    .themed-markdown code {
      background: ${theme.codeBg};
      color: ${theme.codeText};
      padding: 0.2em 0.4em;
      border-radius: 4px;
      font-size: 0.85em;
      font-family: 'SF Mono', 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
      white-space: pre-wrap;
      word-break: break-word;
      vertical-align: baseline;
      display: inline;
      line-height: inherit;
    }

    .themed-markdown pre {
      background: ${theme.codeBg};
      color: ${theme.codeText};
      padding: 1em;
      border-radius: 6px;
      overflow-x: auto;
      border: 1px solid ${theme.borderColor};
      margin: 1em 0;
    }

    .themed-markdown pre code {
      background: none;
      padding: 0;
      border-radius: 0;
      font-size: 0.875em;
    }

    .themed-markdown blockquote {
      border-left: 4px solid ${theme.blockquoteBorder};
      background: ${theme.blockquoteBg};
      padding: 0.5em 1em;
      margin: 1em 0;
      color: ${theme.text};
    }

    .themed-markdown blockquote p { margin: 0.4em 0; }

    .themed-markdown ul, .themed-markdown ol {
      padding-left: 1.8em;
      margin: 0.8em 0;
    }

    .themed-markdown li { margin: 0.3em 0; line-height: 1.6; }
    .themed-markdown li > ul, .themed-markdown li > ol { margin: 0.2em 0; }

    .themed-markdown li:has(> input[type="checkbox"]) {
      list-style: none;
      margin-left: -1.4em;
    }

    .themed-markdown input[type="checkbox"] {
      width: 1em;
      height: 1em;
      margin-right: 0.5em;
      vertical-align: middle;
      position: relative;
      top: -0.1em;
      accent-color: ${theme.linkColor};
    }

    .themed-markdown table {
      border-collapse: collapse;
      width: 100%;
      margin: 1em 0;
      font-size: 0.95em;
    }

    .themed-markdown th, .themed-markdown td {
      border: 1px solid ${theme.tableBorderColor};
      padding: 0.5em 0.75em;
      text-align: left;
    }

    .themed-markdown th {
      background: ${theme.tableHeaderBg};
      font-weight: 600;
    }

    .themed-markdown hr {
      border: none;
      border-top: 2px solid ${theme.borderColor};
      margin: 1.5em 0;
    }

    .themed-markdown img {
      max-width: 100%;
      border-radius: 6px;
    }

    .themed-markdown strong { font-weight: 700; }
    .themed-markdown em { font-style: italic; }
  `;
}
