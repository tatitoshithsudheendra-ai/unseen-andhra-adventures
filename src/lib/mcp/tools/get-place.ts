import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { getSupabase } from "../supabase";

export default defineTool({
  name: "get_place",
  title: "Get place details",
  description:
    "Fetch the full description, tags, coordinates, and image for a specific place by id.",
  inputSchema: {
    id: z.string().describe("The place id (e.g. 'srisailam', 'belum-caves')."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ id }) => {
    const supabase = getSupabase();
    const { data, error } = await supabase.from("places").select("*").eq("id", id).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data)
      return { content: [{ type: "text", text: `No place found with id "${id}"` }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      structuredContent: { place: data },
    };
  },
});
