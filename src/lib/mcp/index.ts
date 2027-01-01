import { defineMcp } from "@lovable.dev/mcp-js";
import listDistricts from "./tools/list-districts";
import listPlaces from "./tools/list-places";
import getPlace from "./tools/get-place";
import searchPlaces from "./tools/search-places";

export default defineMcp({
  name: "unseen-andhra-mcp",
  title: "Unseen Andhra",
  version: "0.1.0",
  instructions:
    "Tools for exploring Andhra Pradesh's districts and their heritage, temple, nature, and hidden-gem destinations from the Unseen Andhra catalog. Use `list_districts` to discover districts, `list_places` to browse places (optionally filtered by district/category/hidden), `search_places` for keyword search, and `get_place` for the full story of a specific place.",
  tools: [listDistricts, listPlaces, getPlace, searchPlaces],
});
