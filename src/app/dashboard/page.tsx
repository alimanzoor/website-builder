'use client';

import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

import { CreateSiteDialog } from '@/components/dashboard/CreateSiteDialog';
import { SiteCard } from '@/components/dashboard/SiteCard';
import { TemplateCard } from '@/components/dashboard/TemplateCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { uniqueCopyName } from '@/lib/slug';
import { useAppStore } from '@/lib/store';
import { listTemplates, type Template } from '@/lib/templates';
import { useStoreHydrated } from '@/lib/useStoreHydrated';

type DialogState =
  | { kind: 'closed' }
  // `instanceId` increments per opening so the dialog's React key changes,
  // which remounts internal form state fresh each time the dialog opens.
  | { kind: 'create'; instanceId: number }
  | {
      kind: 'clone-template';
      instanceId: number;
      templateId: string;
      initialName: string;
      initialDescription: string;
    };

export default function DashboardPage() {
  const router = useRouter();
  const hydrated = useStoreHydrated();

  const sites = useAppStore((s) => s.sites);
  const templates = useMemo(() => listTemplates(), []);
  const templatePreviewSlugs = useMemo(
    () =>
      new Set(
        templates
          .map((template) => template.url?.match(/^\/sites\/([^/?#]+)/)?.[1])
          .filter((slug): slug is string => Boolean(slug)),
      ),
    [templates],
  );
  const sortedSites = useMemo(
    () =>
      Object.values(sites)
        .filter((site) => !templatePreviewSlugs.has(site.slug))
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [sites, templatePreviewSlugs],
  );

  const [dialog, setDialog] = useState<DialogState>({ kind: 'closed' });
  const [openCount, setOpenCount] = useState(0);

  const openCreateDialog = () => {
    const instanceId = openCount + 1;
    setOpenCount(instanceId);
    setDialog({ kind: 'create', instanceId });
  };

  const openCloneTemplateDialog = (template: Template) => {
    // Pre-fill with the template name; if that's already taken as a site
    // name, fall back to "(copy)" suffix so the dialog opens valid.
    const existingNames = Object.values(sites).map((s) => s.name);
    const initialName = existingNames.includes(template.name)
      ? uniqueCopyName(template.name, existingNames)
      : template.name;
    const instanceId = openCount + 1;
    setOpenCount(instanceId);
    setDialog({
      kind: 'clone-template',
      instanceId,
      templateId: template.id,
      initialName,
      initialDescription: template.description,
    });
  };

  const handleViewTemplate = (template: Template) => {
    window.open(`/templates/${encodeURIComponent(template.id)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <section>
          <div className="mt-4 mb-14">
            {!hydrated ? null : sortedSites.length === 0 ? (
              <EmptyState onCreate={openCreateDialog} />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {sortedSites.map((site) => (
                  <SiteCard key={site.slug} site={site} />
                ))}
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-tight">Templates</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onView={handleViewTemplate}
                onClone={openCloneTemplateDialog}
              />
            ))}
          </div>
        </section>
      </div>

      <CreateSiteDialog
        key={dialog.kind === 'create' ? `create-${dialog.instanceId}` : 'create'}
        open={dialog.kind === 'create'}
        onOpenChange={(open) => {
          if (!open) setDialog({ kind: 'closed' });
        }}
        onSubmit={({ name, description }) => {
          const slug = useAppStore
            .getState()
            .cloneTemplate('blank', name, description);
          if (!slug)
            console.warn('Failed to create site (blank template missing)');
          else router.push(`/sites/${slug}/edit`);
        }}
      />

      <CreateSiteDialog
        key={
          dialog.kind === 'clone-template'
            ? `clone-${dialog.instanceId}`
            : 'clone'
        }
        open={dialog.kind === 'clone-template'}
        onOpenChange={(open) => {
          if (!open) setDialog({ kind: 'closed' });
        }}
        initialName={dialog.kind === 'clone-template' ? dialog.initialName : ''}
        initialDescription={
          dialog.kind === 'clone-template' ? dialog.initialDescription : ''
        }
        title="Clone template"
        description="Choose a name for your new site. You can change it later."
        submitLabel="Create site"
        onSubmit={({ name, description }) => {
          if (dialog.kind !== 'clone-template') return;
          const slug = useAppStore
            .getState()
            .cloneTemplate(dialog.templateId, name, description);
          if (slug) router.push(`/sites/${slug}/edit`);
        }}
      />
    </div>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <Card className="mx-auto max-w-md">
      <CardContent className="flex flex-col items-center gap-4 py-6 text-center">
        <p className="text-muted-foreground">
          No sites yet. Create your first one to get started.
        </p>
        <Button onClick={onCreate}>
          <Plus />
          Create new site
        </Button>
      </CardContent>
    </Card>
  );
}
