"use client";

import { gsap } from "gsap";
import { ArrowLeftRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { useCurrency } from "@/components/providers/currency-provider";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { FigLabel } from "@/components/v1/marginalia";
import {
  convertBetween,
  formatMajorUnits,
  getCurrencyLabel,
  SUPPORTED_CURRENCIES,
} from "@/lib/currency";
import { cn } from "@/lib/utils";

function AnimatedAmount({
  value,
  currency,
  className,
}: {
  value: number;
  currency: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const state = { value: previous.current };
    const tween = gsap.to(state, {
      value,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = formatMajorUnits(state.value, currency);
      },
    });

    previous.current = value;
    return () => {
      tween.kill();
    };
  }, [value, currency]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formatMajorUnits(value, currency)}
    </span>
  );
}

export function CurrencyConverter({
  figure = "03",
  /** `embedded` skips Fig/h2 when the page already provides the header. */
  variant = "standalone",
  className,
}: {
  figure?: string;
  variant?: "standalone" | "embedded";
  className?: string;
}) {
  const { currency, rates, error } = useCurrency();
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState(currency);
  const [to, setTo] = useState(currency === "EUR" ? "USD" : "EUR");
  const embedded = variant === "embedded";

  const amountValue = Number(amount.replace(/[,\s]/g, "")) || 0;

  const converted = useMemo(
    () => convertBetween(amountValue, from, to, rates),
    [amountValue, from, to, rates]
  );

  const rate = useMemo(
    () => convertBetween(1, from, to, rates),
    [from, to, rates]
  );

  function handleSwap() {
    setFrom(to);
    setTo(from);
  }

  return (
    <section
      id="converter"
      className={cn(
        "mx-auto w-full max-w-6xl scroll-mt-8 space-y-4 px-4 sm:px-6",
        className
      )}
    >
      {!embedded ? (
        <FigLabel
          figure={figure}
          title="Currency Converter"
          meta={
            error ? "Rates unavailable · Showing USD" : "Live · Updated hourly"
          }
        />
      ) : null}

      <div className="border border-border bg-card/30">
        {!embedded ? (
          <div className="border-b border-border px-4 py-4 sm:px-6">
            <h2 className="font-display text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
              Convert between currencies
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Rates are pulled from ExchangeRate-API and refresh every hour.
            </p>
          </div>
        ) : (
          <div className="border-b border-border px-4 py-3 sm:px-5">
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              {error
                ? "Rates unavailable · Showing USD"
                : "Live rates · Refresh hourly"}
            </p>
          </div>
        )}

        <div className="space-y-6 px-4 py-6 sm:px-6">
          <div className="space-y-2">
            <Label
              htmlFor="converter-amount"
              className="font-mono text-[10px] tracking-[0.12em] uppercase"
            >
              Amount
            </Label>
            <Input
              id="converter-amount"
              inputMode="decimal"
              placeholder="100"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="h-11 rounded-[2px] border-border bg-background text-base tabular-nums"
              autoComplete="off"
            />
          </div>

          <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
            <div className="space-y-2">
              <Label className="font-mono text-[10px] tracking-[0.12em] uppercase">
                From
              </Label>
              <Select value={from} onValueChange={(v) => v && setFrom(v)}>
                <SelectTrigger className="h-11 w-full rounded-[2px]">
                  <SelectValue placeholder={getCurrencyLabel(from)} />
                </SelectTrigger>
                <SelectContent>
                  {SUPPORTED_CURRENCIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      <span className="mr-1.5 text-muted-foreground">
                        {c.symbol}
                      </span>
                      {c.code} — {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap currencies"
              className="flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-[2px] border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeftRight className="size-4" aria-hidden />
            </button>

            <div className="space-y-2">
              <Label className="font-mono text-[10px] tracking-[0.12em] uppercase">
                To
              </Label>
              <Select value={to} onValueChange={(v) => v && setTo(v)}>
                <SelectTrigger className="h-11 w-full rounded-[2px]">
                  <SelectValue placeholder={getCurrencyLabel(to)} />
                </SelectTrigger>
                <SelectContent>
                  {SUPPORTED_CURRENCIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      <span className="mr-1.5 text-muted-foreground">
                        {c.symbol}
                      </span>
                      {c.code} — {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="border border-border bg-muted/30 px-4 py-5 sm:px-6">
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              {formatMajorUnits(amountValue, from)} equals
            </p>
            <p className="font-display mt-2 text-3xl font-semibold tracking-[-0.03em] tabular-nums sm:text-4xl">
              <AnimatedAmount value={converted} currency={to} />
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
              1 {from} = {rate.toFixed(4)} {to}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
