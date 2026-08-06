"use client";

import { UserButton } from "@clerk/nextjs";
import { MoreHorizontalIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { CurrencySwitcher } from "@/components/forms/currency-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { isValidMonthParam } from "@/lib/date";
import { cn } from "@/lib/utils";

const primaryLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/income", label: "Income" },
  { href: "/expenses", label: "Expenses" },
  { href: "/history", label: "History" },
] as const;

const secondaryLinks = [
  { href: "/converter", label: "Converter" },
  { href: "/settings", label: "Settings" },
] as const;

function withMonth(href: string, month: string | null): string {
  if (!month || !isValidMonthParam(month)) return href;
  return `${href}?month=${month}`;
}

export function V1AppNav() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const month = searchParams.get("month");
  const secondaryActive = secondaryLinks.some((link) => pathname === link.href);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href={withMonth("/dashboard", month)}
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
        <nav
          className="-mx-1 flex gap-1 overflow-x-auto pb-0.5"
          aria-label="App"
        >
          {primaryLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={withMonth(link.href, month)}
                aria-current={active ? "page" : undefined}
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

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-current={secondaryActive ? "true" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-[2px] px-3 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors",
                secondaryActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              More
              <MoreHorizontalIcon className="size-3.5 opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="rounded-[2px]">
              {secondaryLinks.map((link) => (
                <DropdownMenuItem
                  key={link.href}
                  className="font-mono text-[10px] tracking-[0.12em] uppercase"
                  onClick={() => router.push(link.href)}
                >
                  {link.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>
    </header>
  );
}
