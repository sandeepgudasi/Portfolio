import { defineTool } from "@lovable.dev/mcp-js";

import { portfolioProfile } from "../portfolio-data";

export default defineTool({
  name: "get_portfolio_profile",
  title: "Get portfolio profile",
  description:
    "Return Sandeep Gudasi's public professional summary, focus areas, and contact links.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [
      {
        type: "text",
        text: JSON.stringify(portfolioProfile, null, 2),
      },
    ],
    structuredContent: { profile: portfolioProfile },
  }),
});