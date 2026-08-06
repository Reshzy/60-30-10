"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { APP_THEMES, type AppThemeId, isAppThemeId } from "@/lib/themes";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function ThemeSettingsForm() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const active = mounted && theme && isAppThemeId(theme) ? theme : "sage";

  return (
    <div className="space-y-3">
      <div
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"
        role="radiogroup"
        aria-label="Color theme"
      >
        {APP_THEMES.map((item) => {
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={!mounted}
              onClick={() => setTheme(item.id)}
              className={cn(
                "flex min-h-11 flex-col gap-2 rounded-[2px] border px-3 py-3 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected
                  ? "border-primary bg-primary/5"
                  : "border-border bg-background/50 hover:bg-muted/60"
              )}
            >
              <ThemeSwatch id={item.id} swatch={item.swatch} />
              <span className="font-mono text-[10px] tracking-[0.12em] text-foreground uppercase">
                {item.label}
              </span>
              <span className="text-[11px] leading-snug text-muted-foreground normal-case tracking-normal">
                {item.description}
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-sm text-muted-foreground">
        Themes keep the orange accent sparingly. System follows your device
        light/dark preference (Sage / Ink).
      </p>
    </div>
  );
}

function ThemeSwatch({
  id,
  swatch,
}: {
  id: AppThemeId;
  swatch: (typeof APP_THEMES)[number]["swatch"];
}) {
  if (id === "system") {
    return (
      <span className="flex h-8 overflow-hidden rounded-[2px] border border-border" aria-hidden>
        <span className="w-1/2" style={{ background: swatch.paper }} />
        <span className="w-1/2" style={{ background: swatch.ink }} />
      </span>
    );
  }

  return (
    <span
      className="flex h-8 items-end justify-between rounded-[2px] border border-border px-2 pb-1.5"
      style={{ background: swatch.paper }}
      aria-hidden
    >
      <span
        className="h-2 w-6 rounded-[1px]"
        style={{ background: swatch.ink }}
      />
      <span
        className="size-2.5 rounded-[1px]"
        style={{ background: swatch.accent }}
      />
    </span>
  );
}
