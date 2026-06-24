import type { CareerNetClient } from "../clients/careernet.js";
import type { AcademyInfoClient } from "../clients/academyinfo.js";
import type { PortfolioRepository } from "../storage/portfolioRepo.js";

export type ToolDeps = Readonly<{
  careernet: CareerNetClient;
  academyinfo: AcademyInfoClient;
  portfolio: PortfolioRepository;
}>;
