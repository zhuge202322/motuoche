export function parsePrice(value?: string | null) {
  if (!value) return 0;
  const normalized = value.replace(/[^0-9.]/g, "");
  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : 0;
}

export function formatAmount(value: number) {
  return value.toFixed(2);
}

export function makeOrderNumber() {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `WMP-${Date.now()}-${random}`;
}
