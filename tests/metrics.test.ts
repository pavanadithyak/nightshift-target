import { describe, expect, it } from "vitest";
import { formatCounter, formatGauge } from "../src/metrics";

describe("metrics", () => {
  it("formats counters with normalised names and integer values", () => {
    expect(formatCounter("  Request Count ", 41.9)).toBe("request_count 41");
  });

  it("treats non-finite counter values as zero", () => {
    expect(formatCounter("requests", Number.NaN)).toBe("requests 0");
  });

  it("formats gauges with normalised names and keeps decimals", () => {
    expect(formatGauge(" CPU Load ", 0.75)).toBe("cpu_load 0.75");
  });

  it("treats non-finite gauge values as zero", () => {
    expect(formatGauge("cpu_load", Number.POSITIVE_INFINITY)).toBe("cpu_load 0");
  });
});
