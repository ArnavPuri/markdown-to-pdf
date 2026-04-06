"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onFileLoad: (content: string) => void;
}

export default function Editor({ value, onChange, onFileLoad }: Props) {
  function handleFileDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith(".md") || file.name.endsWith(".markdown") || file.name.endsWith(".txt"))) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (typeof ev.target?.result === "string") {
          onFileLoad(ev.target.result);
        }
      };
      reader.readAsText(file);
    }
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") {
        onFileLoad(ev.target.result);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div
      className="flex flex-col h-full"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleFileDrop}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-gray-50">
        <span className="text-sm font-medium text-gray-600">Editor</span>
        <label className="text-xs text-blue-600 hover:text-blue-800 cursor-pointer">
          Open file
          <input
            type="file"
            accept=".md,.markdown,.txt"
            className="hidden"
            onChange={handleFileInput}
          />
        </label>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 w-full p-4 resize-none focus:outline-none text-sm font-mono bg-white text-gray-800 leading-relaxed"
        placeholder="Type or paste your Markdown here, or drag & drop a .md file..."
        spellCheck={false}
      />
    </div>
  );
}
