import { defineMcp } from "@lovable.dev/mcp-js";

import getPortfolioProfileTool from "./tools/get-portfolio-profile";
import getPortfolioProjectTool from "./tools/get-portfolio-project";
import listPortfolioProjectsTool from "./tools/list-portfolio-projects";
import listPortfolioStackTool from "./tools/list-portfolio-stack";

export default defineMcp({
  name: "sandeep-gudasi-portfolio-mcp",
  title: "Sandeep Gudasi Portfolio MCP",
  version: "0.1.0",
  instructions:
    "Public read-only tools for Sandeep Gudasi's AI engineering portfolio. Use them to answer questions about his profile, projects, technical stack, and contact links.",
  tools: [
    getPortfolioProfileTool,
    listPortfolioProjectsTool,
    getPortfolioProjectTool,
    listPortfolioStackTool,
  ],
});