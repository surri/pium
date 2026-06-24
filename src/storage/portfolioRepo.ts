import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import type { StudentProfile } from "../types.js";
import { logger } from "../logger.js";

// Repository 패턴 — 저장 구현(JSON 파일)을 추상화한다.
// 배포 시 동일 인터페이스로 Cloudflare D1/KV 구현으로 교체할 수 있다.
export type PortfolioRepository = Readonly<{
  list: () => Promise<readonly StudentProfile[]>;
  get: (studentKey: string) => Promise<StudentProfile | null>;
  save: (profile: StudentProfile) => Promise<StudentProfile>;
  remove: (studentKey: string) => Promise<boolean>;
}>;

export const createJsonPortfolioRepository = (
  filePath: string,
): PortfolioRepository => {
  const readAll = async (): Promise<readonly StudentProfile[]> => {
    try {
      const text = await readFile(filePath, "utf8");
      const parsed = JSON.parse(text) as unknown;
      return Array.isArray(parsed) ? (parsed as StudentProfile[]) : [];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        return [];
      }
      logger.error("포트폴리오 읽기 실패", { message: String(error) });
      throw new Error("포트폴리오 저장소를 읽지 못했습니다.");
    }
  };

  const writeAll = async (profiles: readonly StudentProfile[]): Promise<void> => {
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, JSON.stringify(profiles, null, 2), "utf8");
  };

  return Object.freeze({
    list: readAll,
    get: async (studentKey: string): Promise<StudentProfile | null> => {
      const all = await readAll();
      return all.find((profile) => profile.studentKey === studentKey) ?? null;
    },
    save: async (profile: StudentProfile): Promise<StudentProfile> => {
      const all = await readAll();
      const next = [...all.filter((p) => p.studentKey !== profile.studentKey), profile];
      await writeAll(next);
      return profile;
    },
    remove: async (studentKey: string): Promise<boolean> => {
      const all = await readAll();
      const next = all.filter((p) => p.studentKey !== studentKey);
      await writeAll(next);
      return next.length !== all.length;
    },
  });
};
