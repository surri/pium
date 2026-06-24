// MCP 도구 응답 헬퍼 — 성공/에러를 일관된 형식으로 반환한다.
export const okText = (payload: unknown) => ({
  content: [
    { type: "text" as const, text: JSON.stringify(payload, null, 2) },
  ],
});

export const toToolError = (error: unknown) => ({
  content: [
    {
      type: "text" as const,
      text: `⚠️ ${error instanceof Error ? error.message : String(error)}`,
    },
  ],
  isError: true,
});

// 모든 응답 끝에 붙이는 면책 문구 (의료·법률 아님 / 객관 정보·방향 제시 한정).
export const DISCLAIMER =
  "본 결과는 공식 공시데이터 기반의 참고 정보이며 합격을 예측하지 않습니다. 최종 판단은 학생·보호자·담당 교사가 내려야 합니다.";
