import { describe, expect, it } from "vitest";
import { parseKeyValue, splitList } from "../src/parser";

describe("parseKeyValue", () => {
  it("parses key-value pairs", () => {
    const result = parseKeyValue("env=prod; region=eu");
    expect(result.value).toEqual({ env: "prod", region: "eu" });
    expect(result.errors).toEqual([]);
  });

  it("accepts empty values", () => {
    const result = parseKeyValue("empty=; name = value");
    expect(result.value).toEqual({ empty: "", name: "value" });
    expect(result.errors).toEqual([]);
  });

  it("reports pairs without a separator", () => {
    const result = parseKeyValue("novalue; a=1");
    expect(result.value).toEqual({ a: "1" });
    expect(result.errors).toEqual(['Missing "=" in pair: novalue']);
  });

  it("reports pairs with an empty key", () => {
    const result = parseKeyValue("=1");
    expect(result.value).toEqual({});
    expect(result.errors).toEqual(["Empty key in pair: =1"]);
  });

  it("handles an empty input string", () => {
    expect(parseKeyValue("")).toEqual({ value: {}, errors: [] });
  });
});

describe("splitList", () => {
  it("splits, trims and drops empty items", () => {
    expect(splitList(" a, b ,, c ")).toEqual(["a", "b", "c"]);
  });

  it("returns an empty array for an empty string", () => {
    expect(splitList("")).toEqual([]);
  });
});
