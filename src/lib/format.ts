const APPROX_USD_RATE: Record<string, number> = {
  USD: 1,
  EUR: 1.08,
  CAD: 0.72,
  INR: 1 / 85,
  MYR: 0.22,
  EGP: 0.02,
  QAR: 0.27,
};

export function convertCurrencyToUsd(
  amount: number | null,
  currency: string | null
): number | null {
  if (amount === null || Number.isNaN(amount) || !currency) return null;
  const rate = APPROX_USD_RATE[currency];
  return rate === undefined ? null : amount * rate;
}

export function formatUsdCompact(amount: number | null): string {
  if (amount === null || Number.isNaN(amount)) return "—";
  if (amount >= 1_000) {
    const k = amount / 1_000;
    const formatted = Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1);
    return `$${formatted}k`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}

export function formatCurrencyAmount(
  amount: number | null,
  currency: string | null
): string {
  if (amount === null || Number.isNaN(amount)) return "—";
  const usdAmount = convertCurrencyToUsd(amount, currency);
  if (usdAmount !== null) return formatUsdCompact(usdAmount);
  return `${currency ? `${currency} ` : ""}${amount.toLocaleString("en-US")}`;
}

export function formatSalaryRange(
  min: number | null,
  max: number | null,
  currency: string | null
): string {
  if (min === null && max === null) return "Not disclosed";
  if (min !== null && max !== null && min !== max) {
    return `${formatCurrencyAmount(min, currency)} – ${formatCurrencyAmount(max, currency)}`;
  }
  return formatCurrencyAmount(min ?? max, currency);
}

export function formatEquityRange(
  min: number | null,
  max: number | null
): string {
  if (min === null && max === null) return "Not stated";
  if (min !== null && max !== null && min !== max) {
    return `${min}% – ${max}%`;
  }
  return `${min ?? max}%`;
}