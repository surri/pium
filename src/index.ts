import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { logger } from "./logger.js";
import { createCareerNetClient } from "./clients/careernet.js";
import { createAcademyInfoClient } from "./clients/academyinfo.js";
import { createJsonPortfolioRepository } from "./storage/portfolioRepo.js";
import { registerAllTools } from "./tools/index.js";

const main = async (): Promise<void> => {
  const config = loadConfig();
  const server = new McpServer({ name: "pium", version: "0.1.0" });

  const deps = Object.freeze({
    careernet: createCareerNetClient(config),
    academyinfo: createAcademyInfoClient(config),
    portfolio: createJsonPortfolioRepository(config.portfolioPath),
  });

  registerAllTools(server, deps);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  logger.info("피움 MCP 서버 시작됨 (stdio)");
};

main().catch((error) => {
  logger.error("서버 시작 실패", { message: String(error) });
  process.exit(1);
});
