import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { okText, toToolError, DISCLAIMER } from "./helpers.js";

export const registerGetMajor = (server: McpServer, deps: ToolDeps): void => {
  server.registerTool(
    "get_major",
    {
      title: "학과 상세",
      description:
        "한 학과의 교육과정·진출분야·관련직업·취업률을 보여줍니다. (출처: 커리어넷·대학알리미)",
      inputSchema: {
        majorName: z.string().describe("학과명 (예: 물리치료학과)"),
      },
    },
    async ({ majorName }) => {
      try {
        const detail = await deps.careernet.getMajorDetail(majorName);
        return okText({ detail, note: DISCLAIMER });
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
