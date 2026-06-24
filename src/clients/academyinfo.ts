import type { Config } from "../config.js";
import type { UniversityStat } from "../types.js";
import { httpGetJson } from "./http.js";

// ⚠️ 서비스 경로·조사항목코드·응답필드는 data.go.kr 활용신청 상세에서 확정한다.
const ACADEMYINFO_BASE = "https://apis.data.go.kr/B552015/PLACEHOLDER"; // TODO(확정)

const NOT_MAPPED =
  "대학알리미 응답 매핑 미구현 — 키 발급 후 조사항목코드·필드 확정이 필요합니다. (README의 '확정 체크리스트' 참고)";

export type UniversityQuery = Readonly<{
  region?: string;
  field?: string;
  major?: string;
  year?: number;
}>;

export type AcademyInfoClient = Readonly<{
  searchUniversity: (query: UniversityQuery) => Promise<readonly UniversityStat[]>;
  compareUniversities: (
    universities: readonly string[],
    major?: string,
  ) => Promise<readonly UniversityStat[]>;
}>;

export const createAcademyInfoClient = (config: Config): AcademyInfoClient => {
  const requireKey = (): string => {
    if (!config.dataGoKrServiceKey) {
      throw new Error("DATA_GO_KR_SERVICE_KEY가 설정되지 않았습니다. .env를 확인하세요.");
    }
    return config.dataGoKrServiceKey;
  };

  return Object.freeze({
    searchUniversity: async (
      query: UniversityQuery,
    ): Promise<readonly UniversityStat[]> => {
      const serviceKey = requireKey();
      // TODO(확정): 지역/계열/학과/연도 파라미터명 및 조사항목코드로 교체
      await httpGetJson(ACADEMYINFO_BASE, {
        serviceKey,
        type: "json",
        pageNo: 1,
        numOfRows: 20,
        svyYr: query.year,
      });
      throw new Error(NOT_MAPPED);
    },
    compareUniversities: async (): Promise<readonly UniversityStat[]> => {
      requireKey();
      throw new Error(NOT_MAPPED);
    },
  });
};
