import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { okText, toToolError, DISCLAIMER } from "./helpers.js";

export const registerCompare = (server: McpServer, deps: ToolDeps): void => {
  server.registerTool(
    "compare",
    {
      title: "대학·학과 비교",
      description:
        "여러 대학(같은 학과)을 경쟁률·등록금·장학금·취업률로 비교하고 '등록금 대비 장학금·취업률' 가성비를 평가합니다. (출처: 대학알리미)",
      inputSchema: {
        universities: z.array(z.string()).min(2).max(4).describe("비교할 대학 2~4개"),
        majorName: z.string().optional(),
      },
    },
    async ({ universities, majorName }) => {
      try {
        const rows = await deps.academyinfo.compareUniversities(universities, majorName);
        return okText({ universities, major: majorName, rows, note: DISCLAIMER });
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
