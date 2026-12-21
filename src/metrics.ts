/**
 * Formats a counter metric as "name value".
 */
export function formatCounter(name: string, value: number): string {
  const safeName = name.trim().replace(/\s+/g, "_").toLowerCase();
  const safeValue = Number.isFinite(value) ? Math.trunc(value) : 0;
  return `${safeName} ${safeValue}`;
}

/**
 * Formats a gauge metric as "name value".
 */
export function formatGauge(name: string, value: number): string {
  const safeName = name.trim().replace(/\s+/g, "_").toLowerCase();
  const safeValue = Number.isFinite(value) ? value : 0;
  return `${safeName} ${safeValue}`;
}
