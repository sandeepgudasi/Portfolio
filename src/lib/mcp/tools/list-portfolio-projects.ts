import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

import { portfolioProjects } from "../portfolio-data";

export default defineTool({
  name: "list_portfolio_projects",
  title: "List portfolio projects",
  description:
    "List Sandeep Gudasi's public portfolio projects with GitHub repositories and live demo links when available.",
  inputSchema: {
    featuredOnly: z.boolean().optional().describe("Only include featured projects."),
    liveOnly: z.boolean().optional().describe("Only include projects with live demo URLs."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ featuredOnly = false, liveOnly = false }) => {
    const projects = portfolioProjects.filter((project) => {
      if (featuredOnly && !project.featured) return false;
      if (liveOnly && !project.liveUrl) return false;
      return true;
    });

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(projects, null, 2),
        },
      ],
      structuredContent: { projects },
    };
  },
});