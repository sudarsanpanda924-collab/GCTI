"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const modes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-10 w-28 rounded-[8px] bg-muted" aria-hidden />;
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-[8px] border border-border bg-card p-1",
        compact && "w-full justify-between",
      )}
      aria-label="Theme mode"
    >
      {modes.map((mode) => {
        const Icon = mode.icon;
        const active = theme === mode.value;
        return (
          <button
            key={mode.value}
            type="button"
            onClick={() => setTheme(mode.value)}
            className={cn(
              "flex h-8 items-center justify-center rounded-[6px] px-2 text-muted-foreground transition",
              active && "bg-primary text-primary-foreground shadow-sm",
              compact && "flex-1",
            )}
            aria-label={`${mode.label} mode`}
            title={`${mode.label} mode`}
          >
            <Icon aria-hidden className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
