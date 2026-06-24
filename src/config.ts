import { z } from "zod";

// 키는 선택(optional)으로 둔다 — 서버는 키 없이도 부팅되고,
// 키가 필요한 도구만 호출 시점에 명확한 에러를 던진다.
const envSchema = z.object({
  DATA_GO_KR_SERVICE_KEY: z.string().min(1).optional(),
  CAREERNET_API_KEY: z.string().min(1).optional(),
  PIUM_PORTFOLIO_PATH: z.string().min(1).default("./data/portfolio.json"),
});

export type Config = Readonly<{
  dataGoKrServiceKey?: string;
  careernetApiKey?: string;
  portfolioPath: string;
}>;

export const loadConfig = (env: NodeJS.ProcessEnv = process.env): Config => {
  const parsed = envSchema.safeParse(env);
  if (!parsed.success) {
    throw new Error(`환경변수 설정 오류: ${parsed.error.message}`);
  }
  return Object.freeze({
    dataGoKrServiceKey: parsed.data.DATA_GO_KR_SERVICE_KEY,
    careernetApiKey: parsed.data.CAREERNET_API_KEY,
    portfolioPath: parsed.data.PIUM_PORTFOLIO_PATH,
  });
};
