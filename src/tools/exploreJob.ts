import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { okText, toToolError, DISCLAIMER } from "./helpers.js";

export const registerExploreJob = (server: McpServer, deps: ToolDeps): void => {
  server.registerTool(
    "explore_job",
    {
      title: "직업 상세",
      description:
        "직업의 하는 일·임금·전망·되는 길을 보여줍니다. (출처: 커리어넷 직업정보)",
      inputSchema: {
        jobName: z.string().describe("직업명 (예: 데이터분석가)"),
      },
    },
    async ({ jobName }) => {
      try {
        const job = await deps.careernet.getJob(jobName);
        return okText({ job, note: DISCLAIMER });
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
