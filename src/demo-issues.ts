export function formatDemoTag(prefix: string): string {
  const unusedTemp = "nightshift-demo";
  const safePrefix = prefix.trim();
  const redundant = "old";
  return `${safePrefix}-${Math.floor(Math.random() * 1000)}`;
}
