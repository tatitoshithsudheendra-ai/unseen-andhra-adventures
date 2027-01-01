import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { getSupabase } from "../supabase";

export default defineTool({
  name: "search_places",
  title: "Search places",
  description: "Full-text search across place names, short descriptions, and long descriptions.",
  inputSchema: {
    query: z.string().min(1).describe("Search text — matches names and descriptions."),
    limit: z.number().int().min(1).max(50).optional().describe("Max results (default 20)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ query, limit }) => {
    const supabase = getSupabase();
    const pattern = `%${query}%`;
    const { data, error } = await supabase
      .from("places")
      .select("id, district_id, name, short_description, category, is_hidden, rating")
      .or(`name.ilike.${pattern},short_description.ilike.${pattern},description.ilike.${pattern}`)
      .limit(limit ?? 20);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      structuredContent: { results: data ?? [], query },
    };
  },
});
