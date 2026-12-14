export type { ProjectSpec, PortfolioItem } from "./portfolioTypes";
import { projectsPart1 } from "./projectsPart1";
import { projectsPart2 } from "./projectsPart2";

export const portfolioItems = [...projectsPart1, ...projectsPart2];
export const ANONYMIZED_WORK = portfolioItems;
