import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { okText, toToolError, DISCLAIMER } from "./helpers.js";

export const registerMatchAptitude = (server: McpServer, _deps: ToolDeps): void => {
  server.registerTool(
    "match_aptitude",
    {
      title: "적성 매칭",
      description:
        "흥미·강점을 바탕으로 어울리는 학과·직업 방향을 제시합니다. 커리어넷 진로심리검사 결과코드 또는 대화형 입력을 받습니다.",
      inputSchema: {
        mode: z.enum(["test_result", "conversational"]),
        testCode: z.string().optional().describe("커리어넷 심리검사 결과코드/흥미유형"),
        interests: z.array(z.string()).optional(),
        strengths: z.array(z.string()).optional(),
        favoriteSubjects: z.array(z.string()).optional(),
      },
    },
    async ({ mode, testCode, interests, strengths, favoriteSubjects }) => {
      try {
        if (mode === "conversational") {
          const gathered = {
            interests: interests ?? [],
            strengths: strengths ?? [],
            favoriteSubjects: favoriteSubjects ?? [],
          };
          return okText({
            mode,
            gathered,
            nextStep:
              "수집된 흥미·강점입니다. search_major / get_major 로 후보 학과를 탐색하세요.",
            note: DISCLAIMER,
          });
        }
        // mode === "test_result"
        if (!testCode) {
          throw new Error("test_result 모드에는 testCode(심리검사 결과코드)가 필요합니다.");
        }
        throw new Error(
          "심리검사 결과코드 → 학과 매핑 미구현 — 커리어넷 진로심리검사 키 발급 후 매핑 확정이 필요합니다.",
        );
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
