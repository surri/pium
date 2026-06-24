import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolDeps } from "./deps.js";
import { registerSearchMajor } from "./searchMajor.js";
import { registerGetMajor } from "./getMajor.js";
import { registerExploreJob } from "./exploreJob.js";
import { registerMatchAptitude } from "./matchAptitude.js";
import { registerSearchUniversity } from "./searchUniversity.js";
import { registerCompare } from "./compare.js";
import { registerDraftCounsel } from "./draftCounsel.js";
import { registerPortfolio } from "./portfolio.js";

export type { ToolDeps } from "./deps.js";

export const registerAllTools = (server: McpServer, deps: ToolDeps): void => {
  registerSearchMajor(server, deps);
  registerGetMajor(server, deps);
  registerExploreJob(server, deps);
  registerMatchAptitude(server, deps);
  registerSearchUniversity(server, deps);
  registerCompare(server, deps);
  registerDraftCounsel(server, deps);
  registerPortfolio(server, deps);
};
