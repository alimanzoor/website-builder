'use client';

import '@puckeditor/core/puck.css';

import {
  Puck,
  type Data as PuckData,
  type Viewports,
} from '@puckeditor/core';
import { use } from 'react';

import { config } from '@/components/puck/config';
import { EditorHeader } from '@/components/puck/EditorHeader';
import { themePlugin } from '@/components/puck/plugins/ThemePlugin';
import { SiteNotFound } from '@/components/sites/SiteNotFound';
import { BREAKPOINTS } from '@/lib/breakpoints';
import { useAppStore } from '@/lib/store';
import { useStoreHydrated } from '@/lib/useStoreHydrated';

// Puck plugins. Each plugin contributes a panel to the rail (icon + render
// function). Built once at module scope: plugin objects are stable values,
// re-creating them per render would cause Puck to treat them as fresh
// plugins and reset rail state.
const PLUGINS = [themePlugin()];

// Viewport widths in the editor switcher align with our app's breakpoints
// (mobile: 0, tablet: 768, desktop: 1024). This is the single source of
// truth — `usePuckViewport` reads Puck's active width and bucket-maps it
// against these same numbers, so the sidebar fields show the breakpoint
// the user is editing in the canvas. Mobile uses 360 (a common phone
// width) since 0 isn't a useful canvas size — anything < 768 still maps
// to "mobile" in our bucketing.
const EDITOR_VIEWPORTS: Viewports = [
  { width: 360, height: 'auto', icon: 'Smartphone', label: 'Mobile' },
  {
    width: BREAKPOINTS.tablet,
    height: 'auto',
    icon: 'Tablet',
    label: 'Tablet',
  },
  {
    width: BREAKPOINTS.desktop,
    height: 'auto',
    icon: 'Monitor',
    label: 'Desktop',
  },
];

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default function EditorPage({ params }: PageProps) {
  const { slug } = use(params);
  const hydrated = useStoreHydrated();
  const site = useAppStore((s) => s.sites[slug]);

  if (!hydrated) return null;
  if (!site) return <SiteNotFound slug={slug} />;

  const handleChange = (data: PuckData) => {
    useAppStore.getState().updateSiteData(slug, data);
  };

  // No "Publish" UI — every edit auto-saves via onChange. onPublish is left
  // wired (it's a no-op delta vs onChange) so external code that triggers
  // Puck's publish action still updates state, but there's no button.
  const handlePublish = (data: PuckData) => {
    useAppStore.getState().updateSiteData(slug, data);
  };

  return (
    <div className="flex h-screen flex-col">
      <Puck
        config={config}
        data={site.data}
        viewports={EDITOR_VIEWPORTS}
        plugins={PLUGINS}
        onChange={handleChange}
        onPublish={handlePublish}
        overrides={{
          // Replace Puck's entire header. We render our own bar (back / name /
          // undo+redo / view-public) so we can drop the sidebar toggles, the
          // Page breadcrumb, and the Publish button without CSS hacks against
          // Puck's internal class names.
          header: () => <EditorHeader slug={slug} siteName={site.name} />,
        }}
      />
    </div>
  );
}
