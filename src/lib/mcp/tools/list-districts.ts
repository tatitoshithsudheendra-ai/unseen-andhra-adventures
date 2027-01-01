import { defineTool } from "@lovable.dev/mcp-js";
import { getSupabase } from "../supabase";

export default defineTool({
  name: "list_districts",
  title: "List districts",
  description:
    "List all Andhra Pradesh districts featured in Unseen Andhra with their taglines and descriptions.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async () => {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("districts")
      .select("id, name, tagline, description, latitude, longitude")
      .order("name");
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      structuredContent: { districts: data ?? [] },
    };
  },
});
