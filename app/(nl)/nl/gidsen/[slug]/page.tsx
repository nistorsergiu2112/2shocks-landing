import { RiderGuide } from "@/components/RiderGuide";
import { notFound } from "next/navigation";
import { nlGuides as guides } from "@/data/nl-guides";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return guides.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find(item => item.slug === slug);
  if (!guide) notFound();
  return pageMetadata(guide.title, guide.description, `/nl/gidsen/${slug}`, false, "nl_NL");
}
export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find(item => item.slug === slug);
  if (!guide) notFound();
  return <RiderGuide nl guide={guide} guides={guides} />;
}
