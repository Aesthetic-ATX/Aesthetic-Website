import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { eventsPageOn, worshipLeadOn } from "@/data/pages";
import { austinToday } from "@/components/today";

export const revalidate = 3600;

const all = ["/", "/about", "/visit", "/groups", "/events", "/give", "/worship-lead"];

export default function sitemap(): MetadataRoute.Sitemap {
  const today = austinToday();
  const paths = all.filter((p) => (p !== "/events" || eventsPageOn(today)) && (p !== "/worship-lead" || worshipLeadOn(today)));
  return paths.map((path) => ({ url: `${site.origin}${path === "/" ? "" : path}` }));
}
