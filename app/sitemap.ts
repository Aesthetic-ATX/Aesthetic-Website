import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { eventsPageOn } from "@/data/pages";
import { austinToday } from "@/components/today";

export const revalidate = 3600;

const all = ["/", "/about", "/visit", "/groups", "/events", "/give"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = all.filter((p) => p !== "/events" || eventsPageOn(austinToday()));
  return paths.map((path) => ({ url: `${site.origin}${path === "/" ? "" : path}` }));
}
