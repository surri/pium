import type { Config } from "../config.js";
import type { MajorSummary, MajorDetail, JobInfo } from "../types.js";
import { httpGetJson } from "./http.js";

// ⚠️ 엔드포인트·요청변수·응답필드는 키 발급 후 '오픈API이용매뉴얼_v4.1'(또는
//    data.go.kr 활용신청 상세)로 확정한다. 아래 상수/매핑은 확정 전 자리표시자다.
const CAREERNET_BASE = "https://www.career.go.kr/cnet/openapi/getOpenApi"; // TODO(확정)

const NOT_MAPPED =
  "커리어넷 응답 매핑 미구현 — 키 발급 후 필드 확정이 필요합니다. (README의 '확정 체크리스트' 참고)";

export type CareerNetClient = Readonly<{
  searchMajor: (keyword: string) => Promise<readonly MajorSummary[]>;
  getMajorDetail: (name: string) => Promise<MajorDetail>;
  getJob: (name: string) => Promise<JobInfo>;
}>;

export const createCareerNetClient = (config: Config): CareerNetClient => {
  const requireKey = (): string => {
    const key = config.careernetApiKey ?? config.dataGoKrServiceKey;
    if (!key) {
      throw new Error(
        "CAREERNET_API_KEY(또는 DATA_GO_KR_SERVICE_KEY)가 설정되지 않았습니다. .env를 확인하세요.",
      );
    }
    return key;
  };

  return Object.freeze({
    searchMajor: async (keyword: string): Promise<readonly MajorSummary[]> => {
      const apiKey = requireKey();
      // TODO(확정): svcType/svcCode/gubun 등 정확한 파라미터로 교체
      await httpGetJson(CAREERNET_BASE, {
        apiKey,
        svcType: "api",
        svcCode: "MAJOR",
        contentType: "json",
        searchTitle: keyword,
      });
      throw new Error(NOT_MAPPED);
    },
    getMajorDetail: async (): Promise<MajorDetail> => {
      requireKey();
      throw new Error(NOT_MAPPED);
    },
    getJob: async (): Promise<JobInfo> => {
      requireKey();
      throw new Error(NOT_MAPPED);
    },
  });
};
