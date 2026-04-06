"use client";

import { themes, Theme } from "@/lib/themes";

interface Props {
  selected: Theme;
  onSelect: (theme: Theme) => void;
}

export default function ThemePicker({ selected, onSelect }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onSelect(theme)}
          className={`
            px-3 py-1.5 rounded-md text-sm font-medium transition-all border
            ${
              selected.id === theme.id
                ? "ring-2 ring-blue-500 ring-offset-1"
                : "hover:opacity-80"
            }
          `}
          style={{
            background: theme.bg,
            color: theme.text,
            borderColor: theme.borderColor,
          }}
        >
          {theme.name}
        </button>
      ))}
    </div>
  );
}
