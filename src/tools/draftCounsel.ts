import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { okText, toToolError, DISCLAIMER } from "./helpers.js";

const PURPOSE_TITLE = {
  teacher_comment: "진학 상담 코멘트",
  parent_notice: "학부모 안내문",
  apply_reason: "지원 사유서",
} as const;

type Purpose = keyof typeof PURPOSE_TITLE;

type DraftInput = Readonly<{
  studentName?: string;
  interests: readonly string[];
  scoreBand?: string;
  candidateUniversities?: readonly string[];
  purpose: Purpose;
  tone?: string;
}>;

const composeDraft = (input: DraftInput): string => {
  const name = input.studentName ?? "학생";
  const closing: Record<Purpose, string> = {
    teacher_comment: `${name}의 관심·강점을 고려할 때 위 방향의 추가 탐색을 권합니다.`,
    parent_notice: `가정에서도 ${name}의 진로 탐색을 함께 응원해 주시면 좋겠습니다.`,
    apply_reason: `위 근거로 해당 학과 지원이 ${name}에게 적합하다고 판단됩니다.`,
  };
  const lines = [
    `[${PURPOSE_TITLE[input.purpose]}]`,
    `${name}의 관심 분야는 ${input.interests.join(", ") || "미입력"}입니다.`,
    input.scoreBand ? `현재 성적대는 ${input.scoreBand} 수준입니다.` : null,
    input.candidateUniversities?.length
      ? `검토 중인 대학: ${input.candidateUniversities.join(", ")}.`
      : null,
    closing[input.purpose],
    input.tone ? `(톤 요청: ${input.tone})` : null,
  ].filter((line): line is string => line !== null);
  return lines.join("\n");
};

export const registerDraftCounsel = (server: McpServer, _deps: ToolDeps): void => {
  server.registerTool(
    "draft_counsel",
    {
      title: "상담 문서 초안",
      description:
        "수집된 정보로 진학 상담 코멘트·학부모 안내문·지원 사유서 초안을 생성합니다. 교사가 다듬어 사용하는 보조 도구입니다.",
      inputSchema: {
        studentName: z.string().optional(),
        interests: z.array(z.string()),
        scoreBand: z.string().optional(),
        candidateUniversities: z.array(z.string()).optional(),
        purpose: z.enum(["teacher_comment", "parent_notice", "apply_reason"]),
        tone: z.string().optional().describe("원하는 어조 (예: 따뜻하게, 간결하게)"),
      },
    },
    async (input) => {
      try {
        const draft = composeDraft(input);
        return okText({ purpose: input.purpose, draft, note: DISCLAIMER });
      } catch (error) {
        return toToolError(error);
      }
    },
  );
};
