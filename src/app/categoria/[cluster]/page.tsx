import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterById(cluster);
  if (!meta) return {};
  return {
    title: meta.seoTitle,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterById(cluster);
  if (!meta) notFound();

  const articles = getPublishedArticlesByCluster(meta.id);
  return <ClusterHubView cluster={meta} articles={articles} currentPage={1} />;
}
