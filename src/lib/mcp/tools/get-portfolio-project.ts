import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

import { portfolioProjects } from "../portfolio-data";

export default defineTool({
  name: "get_portfolio_project",
  title: "Get portfolio project",
  description:
    "Find one public portfolio project by repository slug or project name.",
  inputSchema: {
    query: z.string().trim().min(1).describe("Project name or GitHub repository slug."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query }) => {
    const normalizedQuery = query.toLowerCase();
    const project = portfolioProjects.find(
      (item) =>
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.repo.toLowerCase().includes(normalizedQuery),
    );

    if (!project) {
      return {
        content: [{ type: "text", text: `No public portfolio project matched "${query}".` }],
        isError: true,
      };
    }

    return {
      content: [{ type: "text", text: JSON.stringify(project, null, 2) }],
      structuredContent: { project },
    };
  },
});