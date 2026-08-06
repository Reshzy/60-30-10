import { centsToDollars } from "@/lib/money";

export type SupportedCurrency = {
  code: string;
  name: string;
  symbol: string;
};

/**
 * Curated list of widely-used currencies. Codes must match ISO 4217 keys
 * returned by the ExchangeRate-API `latest/USD` response.
 */
export const SUPPORTED_CURRENCIES: SupportedCurrency[] = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "CAD", name: "Canadian Dollar", symbol: "$" },
  { code: "AUD", name: "Australian Dollar", symbol: "$" },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "MXN", name: "Mexican Peso", symbol: "$" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$" },
  { code: "ZAR", name: "South African Rand", symbol: "R" },
  { code: "SGD", name: "Singapore Dollar", symbol: "$" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "$" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "$" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr" },
  { code: "DKK", name: "Danish Krone", symbol: "kr" },
  { code: "KRW", name: "South Korean Won", symbol: "₩" },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM" },
  { code: "PHP", name: "Philippine Peso", symbol: "₱" },
  { code: "THB", name: "Thai Baht", symbol: "฿" },
  { code: "VND", name: "Vietnamese Dong", symbol: "₫" },
  { code: "TRY", name: "Turkish Lira", symbol: "₺" },
  { code: "RUB", name: "Russian Ruble", symbol: "₽" },
  { code: "PLN", name: "Polish Zloty", symbol: "zł" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ" },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼" },
  { code: "ILS", name: "Israeli Shekel", symbol: "₪" },
  { code: "EGP", name: "Egyptian Pound", symbol: "E£" },
  { code: "NGN", name: "Nigerian Naira", symbol: "₦" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh" },
  { code: "PKR", name: "Pakistani Rupee", symbol: "₨" },
  { code: "ARS", name: "Argentine Peso", symbol: "$" },
  { code: "CLP", name: "Chilean Peso", symbol: "$" },
  { code: "COP", name: "Colombian Peso", symbol: "$" },
  { code: "PEN", name: "Peruvian Sol", symbol: "S/" },
  { code: "CZK", name: "Czech Koruna", symbol: "Kč" },
  { code: "HUF", name: "Hungarian Forint", symbol: "Ft" },
];

export const SUPPORTED_CURRENCY_CODES = SUPPORTED_CURRENCIES.map(
  (c) => c.code
) as [string, ...string[]];

export const DEFAULT_CURRENCY = "USD";

/** ISO 4217 currencies with no minor unit — always render with 0 fraction digits. */
export const ZERO_DECIMAL_CURRENCIES = new Set(["JPY", "KRW", "VND", "CLP"]);

export function isSupportedCurrency(code: string): boolean {
  return SUPPORTED_CURRENCIES.some((c) => c.code === code);
}

export function getCurrencyLabel(code: string): string {
  const entry = SUPPORTED_CURRENCIES.find((c) => c.code === code);
  return entry ? `${entry.code} — ${entry.name}` : code;
}

export type ExchangeRates = {
  base: "USD";
  rates: Record<string, number>;
  fetchedAt: number;
  error?: boolean;
};

const FALLBACK_RATES: ExchangeRates = {
  base: "USD",
  rates: { USD: 1 },
  fetchedAt: 0,
  error: true,
};

/**
 * Server-only fetch of USD-based exchange rates via ExchangeRate-API.
 * Cached for an hour through Next's fetch Data Cache — the free API tier
 * only refreshes once a day, so this stays well within the request quota
 * while keeping rates fresh enough for display + conversion.
 */
export async function getExchangeRates(): Promise<ExchangeRates> {
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;
  if (!apiKey) {
    return FALLBACK_RATES;
  }

  try {
    const res = await fetch(
      `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return FALLBACK_RATES;
    }

    const data = await res.json();
    if (data?.result !== "success" || !data?.conversion_rates) {
      return FALLBACK_RATES;
    }

    return {
      base: "USD",
      rates: data.conversion_rates as Record<string, number>,
      fetchedAt: Date.now(),
    };
  } catch {
    return FALLBACK_RATES;
  }
}

function fractionDigitsFor(currency: string): number {
  return ZERO_DECIMAL_CURRENCIES.has(currency) ? 0 : 2;
}

/** Converts a USD-cent amount into the major-unit value of `currency`. */
export function convertUsdCentsTo(
  usdCents: number,
  currency: string,
  rates: Record<string, number>
): number {
  const rate = rates[currency] ?? 1;
  return centsToDollars(usdCents) * rate;
}

/**
 * Converts a major-unit amount in `currency` into USD cents for storage.
 * Triangulates through the USD-based rate table (amount / rate → USD).
 */
export function majorUnitsToUsdCents(
  amount: number,
  currency: string,
  rates: Record<string, number>
): number {
  const rate = rates[currency] ?? 1;
  return Math.round((amount / rate) * 100);
}

/** Converts a major-unit amount between two arbitrary currencies, triangulating through USD. */
export function convertBetween(
  amount: number,
  from: string,
  to: string,
  rates: Record<string, number>
): number {
  const fromRate = rates[from] ?? 1;
  const toRate = rates[to] ?? 1;
  const usd = amount / fromRate;
  return usd * toRate;
}

export function formatMajorUnits(amount: number, currency: string): string {
  const digits = fractionDigitsFor(currency);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

/** Converts a USD-cent amount into `currency` and formats it for display. */
export function formatConvertedCurrency(
  usdCents: number,
  currency: string,
  rates: Record<string, number>
): string {
  return formatMajorUnits(convertUsdCentsTo(usdCents, currency, rates), currency);
}
