import { defineTool } from "@lovable.dev/mcp-js";

import { portfolioStack } from "../portfolio-data";

export default defineTool({
  name: "list_portfolio_stack",
  title: "List portfolio stack",
  description: "Return Sandeep Gudasi's public technical stack grouped by category.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(portfolioStack, null, 2) }],
    structuredContent: { stack: portfolioStack },
  }),
});