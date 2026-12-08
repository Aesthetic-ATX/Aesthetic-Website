import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { eventsPageOn } from "@/data/pages";

const paths = ["/", "/about", "/visit", "/groups", "/events", "/give"].filter((p) => p !== "/events" || eventsPageOn);

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site.origin}${path === "/" ? "" : path}` }));
}
