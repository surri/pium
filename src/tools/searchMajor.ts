import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { okText, toToolError, DISCLAIMER } from "./helpers.js";

export const registerSearchMajor = (server: McpServer, deps: ToolDeps): void => {
  server.registerTool(
    "search_major",
    {
      title: "학과 찾기",
      description:
        "관심 키워드·계열로 대학 학과를 탐색합니다. (출처: 커리어넷 공식 데이터)",
      inputSchema: {
        keyword: z.string().optional().describe("관심 키워드 (예: 심리, 데이터)"),
        field: z
          .enum(["인문", "사회", "자연", "공학", "예체능", "의약", "교육"])
          .optional()
          .describe("계열"),
        interest: z.string().optional().describe("흥미·관심 분야 서술"),
      },
    },
    async ({ keyword, field, interest }) => {
      try {
        const query = keyword ?? interest ?? field ?? "";
        const majors = await deps.careernet.searchMajor(query);
        return okText({ query, majors, note: DISCLAIMER });
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
