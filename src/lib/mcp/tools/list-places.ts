import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { getSupabase } from "../supabase";

export default defineTool({
  name: "list_places",
  title: "List places",
  description:
    "List tourist places from Unseen Andhra, optionally filtered by district id, category, or hidden-gem status.",
  inputSchema: {
    district_id: z
      .string()
      .optional()
      .describe("Filter by district id (e.g. 'kadapa', 'nandyal', 'ntr')."),
    category: z
      .string()
      .optional()
      .describe("Filter by category (e.g. 'Heritage', 'Nature', 'Beach')."),
    hidden_only: z.boolean().optional().describe("If true, only return hidden gems."),
    limit: z.number().int().min(1).max(200).optional().describe("Max results (default 50)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ district_id, category, hidden_only, limit }) => {
    const supabase = getSupabase();
    let q = supabase
      .from("places")
      .select("id, district_id, name, short_description, category, is_hidden, rating, tags")
      .order("name")
      .limit(limit ?? 50);
    if (district_id) q = q.eq("district_id", district_id);
    if (category) q = q.eq("category", category);
    if (hidden_only) q = q.eq("is_hidden", true);
    const { data, error } = await q;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      structuredContent: { places: data ?? [] },
    };
  },
});
