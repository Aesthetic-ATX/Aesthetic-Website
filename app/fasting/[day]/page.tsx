import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FastingDay } from "@/components/FastingDay";
import { devotionals } from "@/data/devotionals";
import { metaFor } from "@/data/meta";

type Props = { params: Promise<{ day: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => devotionals.map((d) => ({ day: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { day } = await params;
  const d = devotionals.find((x) => x.slug === day);
  if (!d) return {};
  return metaFor("fasting", {
    title: `Day ${d.n}: ${d.theme} | Aesthetic Church Austin`,
    description: `Day ${d.n} of our Week of Prayer & Fasting: ${d.theme}. A reading from ${d.read.join(" and ")}, a short devotional and a prayer.`,
    path: d.href,
  });
}

/** One day on its own address, so it can be shared (components/FastingDay.tsx). */
export default async function Day({ params }: Props) {
  const { day } = await params;
  const d = devotionals.find((x) => x.slug === day);
  if (!d) notFound();
  return <FastingDay n={d.n} />;
}
