'use client';

import { Render } from '@puckeditor/core';
import { use } from 'react';

import { config } from '@/components/puck/config';
import { SiteNotFound } from '@/components/sites/SiteNotFound';
import { useAppStore } from '@/lib/store';
import { useStoreHydrated } from '@/lib/useStoreHydrated';

type PageProps = {
  // Next.js 15+: route params are a Promise even in client components.
  // Unwrapped via React.use() rather than awaited.
  params: Promise<{ slug: string }>;
};

export default function SitePreviewPage({ params }: PageProps) {
  const { slug } = use(params);
  const hydrated = useStoreHydrated();
  const site = useAppStore((s) => s.sites[slug]);

  if (!hydrated) return null;
  if (!site) return <SiteNotFound slug={slug} />;

  return <Render config={config} data={site.data} />;
}
