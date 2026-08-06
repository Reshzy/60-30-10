const MONTH_PARAM_RE = /^\d{4}-\d{2}$/;

export function getCurrentMonthParam(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function isValidMonthParam(value: string | undefined | null): boolean {
  return !!value && MONTH_PARAM_RE.test(value);
}

export function normalizeMonthParam(value?: string | null): string {
  return isValidMonthParam(value) ? (value as string) : getCurrentMonthParam();
}

/**
 * Returns the inclusive [start, end] date-string bounds ("YYYY-MM-DD") for a
 * given "YYYY-MM" month param, normalizing invalid/missing input to the
 * current month.
 */
export function getMonthRange(monthParam?: string | null): {
  month: string;
  start: string;
  end: string;
} {
  const month = normalizeMonthParam(monthParam);
  const [year, mon] = month.split("-").map(Number);
  const start = `${month}-01`;
  const lastDay = new Date(year, mon, 0).getDate();
  const end = `${month}-${String(lastDay).padStart(2, "0")}`;
  return { month, start, end };
}

export function shiftMonth(monthParam: string, delta: number): string {
  const [year, mon] = monthParam.split("-").map(Number);
  const shifted = new Date(year, mon - 1 + delta, 1);
  return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, "0")}`;
}

export function formatMonthLabel(monthParam: string): string {
  const [year, mon] = monthParam.split("-").map(Number);
  const date = new Date(year, mon - 1, 1);
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function isCurrentMonth(monthParam: string): boolean {
  return monthParam === getCurrentMonthParam();
}

export function getTodayDateString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Default entry date for a month view: today in the current month, else that month's last day. */
export function getDefaultDateForMonth(monthParam?: string | null): string {
  const month = normalizeMonthParam(monthParam);
  if (isCurrentMonth(month)) return getTodayDateString();
  return getMonthRange(month).end;
}

/** Build a path, appending `?month=` only when the month is not the current one. */
export function monthPath(path: string, monthParam?: string | null): string {
  const month = normalizeMonthParam(monthParam);
  if (isCurrentMonth(month)) return path;
  return `${path}?month=${month}`;
}
