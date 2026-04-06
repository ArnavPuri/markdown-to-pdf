"use client";

import { useState, useRef, useCallback } from "react";
import Editor from "@/components/Editor";
import MarkdownPreview from "@/components/MarkdownPreview";
import ThemePicker from "@/components/ThemePicker";
import { themes, Theme } from "@/lib/themes";
import { sampleMarkdown } from "@/lib/sample-markdown";
import { exportToPdf, ExportMode } from "@/lib/export-pdf";

export default function Home() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [theme, setTheme] = useState<Theme>(themes[0]);
  const [exporting, setExporting] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleExport = useCallback(async (mode: ExportMode) => {
    if (!previewRef.current || exporting) return;
    setShowExportMenu(false);
    setExporting(true);
    try {
      const suffix = mode === "continuous" ? "full" : "print";
      await exportToPdf(previewRef.current, `document-${suffix}.pdf`, mode);
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setExporting(false);
    }
  }, [exporting]);

  const handleFileLoad = useCallback((content: string) => {
    setMarkdown(content);
  }, []);

  return (
    <div className="flex flex-col h-screen">
      {/* Toolbar */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-bold text-gray-900">Markdown to PDF</h1>
          <div className="h-5 w-px bg-gray-300" />
          <ThemePicker selected={theme} onSelect={setTheme} />
        </div>
        <div className="relative">
          {exporting ? (
            <div className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg opacity-50 flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Exporting...
            </div>
          ) : (
            <>
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export PDF
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showExportMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowExportMenu(false)} />
                  <div className="absolute right-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-20 py-1">
                    <button
                      onClick={() => handleExport("continuous")}
                      className="w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors"
                    >
                      <div className="text-sm font-medium text-gray-900">Export as Full Page</div>
                      <div className="text-xs text-gray-500">Single continuous page, no breaks</div>
                    </button>
                    <div className="border-t border-gray-100" />
                    <button
                      onClick={() => handleExport("paged")}
                      className="w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors"
                    >
                      <div className="text-sm font-medium text-gray-900">Export for Print</div>
                      <div className="text-xs text-gray-500">A4 pages with page breaks</div>
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </header>

      {/* Editor + Preview */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Editor */}
        <div className="w-1/2 border-r border-gray-200 flex flex-col overflow-hidden">
          <Editor value={markdown} onChange={setMarkdown} onFileLoad={handleFileLoad} />
        </div>

        {/* Right: Preview */}
        <div className="w-1/2 flex flex-col overflow-hidden">
          <div className="flex items-center px-3 py-2 border-b border-gray-200 bg-gray-50 shrink-0">
            <span className="text-sm font-medium text-gray-600">Preview</span>
            <span className="ml-2 text-xs text-gray-400">({theme.name})</span>
          </div>
          <div className="flex-1 overflow-auto">
            <MarkdownPreview markdown={markdown} theme={theme} previewRef={previewRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
