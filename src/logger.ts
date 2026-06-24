// MCP stdio 서버는 stdout을 프로토콜 전용으로 사용하므로 로그는 stderr로만 출력한다.
type Level = "info" | "warn" | "error";

const safeStringify = (value: unknown): string => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

const write = (level: Level, message: string, meta?: unknown): void => {
  const line =
    meta === undefined
      ? `[pium:${level}] ${message}`
      : `[pium:${level}] ${message} ${safeStringify(meta)}`;
  process.stderr.write(`${line}\n`);
};

export const logger = {
  info: (message: string, meta?: unknown): void => write("info", message, meta),
  warn: (message: string, meta?: unknown): void => write("warn", message, meta),
  error: (message: string, meta?: unknown): void => write("error", message, meta),
};
