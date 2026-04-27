'use client';

import { Render } from '@puckeditor/core';
import { use } from 'react';

import { config } from '@/components/puck/config';
import { SiteNotFound } from '@/components/sites/SiteNotFound';
import { getTemplate } from '@/lib/templates';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function TemplatePreviewPage({ params }: PageProps) {
  const { id } = use(params);
  const template = getTemplate(id);

  if (!template) return <SiteNotFound slug={id} />;

  return <Render config={config} data={template.data} />;
}
