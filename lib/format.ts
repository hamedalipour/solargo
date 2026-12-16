export function formatToman(value: number): string {
  return `${value.toLocaleString("fa-IR")} تومان`;
}

export function formatNumber(value: number, digits = 0): string {
  return value.toLocaleString("fa-IR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatPower(kw: number): string {
  return `${formatNumber(kw, Number.isInteger(kw) ? 0 : 1)} کیلووات`;
}
