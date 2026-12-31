import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { eventsPageOn, worshipLeadOn } from "@/data/pages";
import { devotionals } from "@/data/devotionals";
import { austinToday } from "@/components/today";

export const revalidate = 3600;

const all = ["/", "/about", "/visit", "/groups", "/events", "/give", "/worship-leader", "/fasting", ...devotionals.map((d) => d.href)];

export default function sitemap(): MetadataRoute.Sitemap {
  const today = austinToday();
  const paths = all.filter((p) => (p !== "/events" || eventsPageOn(today)) && (p !== "/worship-leader" || worshipLeadOn(today)));
  return paths.map((path) => ({ url: `${site.origin}${path === "/" ? "" : path}` }));
}
