import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { okText, toToolError, DISCLAIMER } from "./helpers.js";

export const registerSearchUniversity = (server: McpServer, deps: ToolDeps): void => {
  server.registerTool(
    "search_university",
    {
      title: "대학 검색·지표",
      description:
        "조건별 대학(학과 개설)과 경쟁률·충원율·정원·등록금·장학금·취업률을 조회합니다. (출처: 대학알리미·표준데이터)",
      inputSchema: {
        region: z.string().optional().describe("지역 (예: 서울, 경기)"),
        field: z.string().optional().describe("계열"),
        establishment: z.enum(["국공립", "사립"]).optional(),
        majorName: z.string().optional(),
        year: z.number().int().optional().describe("기준 연도"),
      },
    },
    async ({ region, field, majorName, year }) => {
      try {
        const universities = await deps.academyinfo.searchUniversity({
          region,
          field,
          major: majorName,
          year,
        });
        return okText({ universities, note: DISCLAIMER });
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
