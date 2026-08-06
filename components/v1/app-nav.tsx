"use client";

import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { CurrencySwitcher } from "@/components/forms/currency-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/income", label: "Income" },
  { href: "/expenses", label: "Expenses" },
  { href: "/history", label: "History" },
  { href: "/converter", label: "Converter" },
  { href: "/settings", label: "Settings" },
] as const;

export function V1AppNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="font-display text-lg font-semibold tracking-[-0.04em]"
          >
            60-30-10
          </Link>
          <div className="flex items-center gap-1">
            <CurrencySwitcher variant="nav" />
            <ThemeToggle />
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "size-8 rounded-[2px]",
                },
              }}
            />
          </div>
        </div>
        <nav className="-mx-1 flex gap-1 overflow-x-auto pb-0.5">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-[2px] px-3 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
