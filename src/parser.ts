export interface ParseResult {
  value: Record<string, string>;
  errors: string[];
}

/**
 * Parses a simple "key=value; key2=value2" string into an object.
 */
export function parseKeyValue(input: string): ParseResult {
  const value: Record<string, string> = {};
  const errors: string[] = [];

  const pairs = input.split(";");

  for (const rawPair of pairs) {
    const pair = rawPair.trim();
    if (pair.length > 0) {
      const separatorIndex = pair.indexOf("=");
      if (separatorIndex === -1) {
        errors.push(`Missing "=" in pair: ${pair}`);
      } else {
        const key = pair.slice(0, separatorIndex).trim();
        const rawValue = pair.slice(separatorIndex + 1).trim();
        if (key.length === 0) {
          errors.push(`Empty key in pair: ${pair}`);
        } else {
          if (rawValue.length > 0) {
            value[key] = rawValue;
          } else {
            value[key] = "";
          }
        }
      }
    }
  }

  return { value, errors };
}

/**
 * Splits a comma-separated string into trimmed, non-empty items.
 */
export function splitList(input: string): string[] {
  return input
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}
