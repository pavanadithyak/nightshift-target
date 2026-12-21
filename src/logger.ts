export type LogLevel = "debug" | "info" | "warn" | "error";

const LEVEL_PREFIX: Record<LogLevel, string> = {
  debug: "DEBUG",
  info: "INFO",
  warn: "WARN",
  error: "ERROR",
};

export interface LoggerOptions {
  /** Minimum level that will be written. Defaults to "info". */
  level?: LogLevel;
  /** Optional prefix added to every message. */
  prefix?: string;
}

export class Logger {
  private readonly minLevel: LogLevel;
  private readonly prefix: string;

  constructor(options: LoggerOptions = {}) {
    this.minLevel = options.level ?? "info";
    this.prefix = options.prefix ?? "";
  }

  private format(level: LogLevel, message: string): string {
    const timestamp = Date.now();
    const prefixPart = this.prefix ? `[${this.prefix}] ` : "";
    const line = `${prefixPart}[${LEVEL_PREFIX[level]}] ${message}`;
    return line;
  }

  private shouldLog(level: LogLevel): boolean {
    const order: LogLevel[] = ["debug", "info", "warn", "error"];
    return order.indexOf(level) >= order.indexOf(this.minLevel);
  }

  debug(message: string): void {
    const formatted = this.format("debug", message);
    if (this.shouldLog("debug")) {
      console.debug(formatted);
    }
  }

  info(message: string): void {
    const formatted = this.format("info", message);
    if (this.shouldLog("info")) {
      console.info(formatted);
    }
  }

  warn(message: string): void {
    let output = this.format("warn", message);
    if (this.shouldLog("warn")) {
      output = this.format("warn", message);
      console.warn(output);
    }
  }

  error(message: string): void {
    const formatted = this.format("error", message);
    if (this.shouldLog("error")) {
      console.error(formatted);
    }
  }
}
