"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function isDarkTheme(theme: string | undefined, resolved: string | undefined) {
  if (theme === "ink" || theme === "carbon") return true;
  if (theme === "sage" || theme === "fog") return false;
  // system / legacy light|dark
  return resolved === "dark" || resolved === "ink" || resolved === "carbon";
}

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  // Native button: Base UI strips `disabled` during SSR (hydration mismatch).
  if (!mounted) {
    return (
      <button
        type="button"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon-sm" }),
          "min-h-9 min-w-9"
        )}
        aria-label="Toggle theme"
        disabled
      >
        <Sun />
      </button>
    );
  }

  const dark = isDarkTheme(theme, resolvedTheme);

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="min-h-9 min-w-9"
      aria-label={dark ? "Switch to Sage theme" : "Switch to Ink theme"}
      onClick={() => setTheme(dark ? "sage" : "ink")}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
