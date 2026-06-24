import { logger } from "../logger.js";

export type QueryParams = Readonly<Record<string, string | number | undefined>>;

const buildUrl = (baseUrl: string, params: QueryParams): string => {
  const url = new URL(baseUrl);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
};

// 공통 GET 호출 — 타임아웃 + 일관된 에러 처리.
export const httpGetJson = async (
  baseUrl: string,
  params: QueryParams,
  timeoutMs = 8000,
): Promise<unknown> => {
  const url = buildUrl(baseUrl, params);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error("외부 API 호출 실패", { baseUrl, message });
    throw new Error(`외부 API 호출 실패: ${message}`);
  } finally {
    clearTimeout(timer);
  }
};
