import { afterEach, describe, expect, it, vi } from "vitest";
import { Logger } from "../src/logger";

describe("Logger", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("writes info messages with a level prefix", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const logger = new Logger();
    logger.info("hello");
    expect(info).toHaveBeenCalledWith("[INFO] hello");
  });

  it("adds a prefix when configured", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const logger = new Logger({ prefix: "app" });
    logger.info("started");
    expect(info).toHaveBeenCalledWith("[app] [INFO] started");
  });

  it("skips debug messages at the default level", () => {
    const debug = vi.spyOn(console, "debug").mockImplementation(() => {});
    const logger = new Logger();
    logger.debug("hidden");
    expect(debug).not.toHaveBeenCalled();
  });

  it("writes debug messages when the level is debug", () => {
    const debug = vi.spyOn(console, "debug").mockImplementation(() => {});
    const logger = new Logger({ level: "debug" });
    logger.debug("shown");
    expect(debug).toHaveBeenCalledWith("[DEBUG] shown");
  });

  it("writes warn and error messages", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const logger = new Logger({ level: "warn" });
    logger.warn("careful");
    logger.error("broken");
    expect(warn).toHaveBeenCalled();
    expect(error).toHaveBeenCalledWith("[ERROR] broken");
  });
});
