import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import type { StudentProfile } from "../types.js";
import { okText, toToolError } from "./helpers.js";

export const registerPortfolio = (server: McpServer, deps: ToolDeps): void => {
  server.registerTool(
    "portfolio",
    {
      title: "학생 진학 기록",
      description:
        "학생별 진학 포트폴리오(관심학과·성적대·희망대학 위시리스트·메모)를 저장/조회/수정합니다. studentKey는 개인정보 보호를 위해 실명 대신 별칭을 권장합니다.",
      inputSchema: {
        action: z.enum(["save", "get", "update", "list", "delete"]),
        studentKey: z.string().optional().describe("학생 식별 별칭 (실명 비권장)"),
        data: z
          .object({
            interests: z.array(z.string()).optional(),
            scoreBand: z.string().optional(),
            wishlist: z
              .array(z.object({ university: z.string(), major: z.string() }))
              .optional(),
            memo: z.string().optional(),
          })
          .optional(),
      },
    },
    async ({ action, studentKey, data }) => {
      try {
        if (action === "list") {
          return okText({ profiles: await deps.portfolio.list() });
        }
        if (!studentKey) {
          throw new Error("studentKey가 필요합니다.");
        }
        if (action === "get") {
          return okText({ profile: await deps.portfolio.get(studentKey) });
        }
        if (action === "delete") {
          return okText({ removed: await deps.portfolio.remove(studentKey) });
        }
        // save | update — 기존 값과 병합 (불변)
        const existing = await deps.portfolio.get(studentKey);
        const merged: StudentProfile = {
          studentKey,
          interests: data?.interests ?? existing?.interests ?? [],
          scoreBand: data?.scoreBand ?? existing?.scoreBand,
          wishlist: data?.wishlist ?? existing?.wishlist ?? [],
          memo: data?.memo ?? existing?.memo,
          updatedAt: new Date().toISOString(),
        };
        return okText({ profile: await deps.portfolio.save(merged) });
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
