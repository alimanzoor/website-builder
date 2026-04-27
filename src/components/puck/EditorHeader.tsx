'use client';

import { createUsePuck } from '@puckeditor/core';
import { ArrowLeft, Redo2, Undo2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';

export type EditorHeaderProps = {
  slug: string;
  siteName: string;
};

// Selector-based Puck hook (see src/lib/usePuckViewport.ts for rationale).
// Created at module scope so we don't allocate a new factory per render.
const usePuckSelector = createUsePuck();

export function EditorHeader({ slug, siteName }: EditorHeaderProps) {
  const router = useRouter();
  // Subscribe to the three slices we actually depend on. Each selector is
  // an independent subscription compared with === — toggles on hasPast /
  // hasFuture re-render this component; unrelated state (drag, selection,
  // viewport) does not. The history object itself is stable, so selecting
  // it for the action callbacks is fine.
  const hasPast = usePuckSelector((s) => s.history.hasPast);
  const hasFuture = usePuckSelector((s) => s.history.hasFuture);
  const history = usePuckSelector((s) => s.history);

  // 3-column grid: back on the left, undo/redo + site name as one centered
  // group, preview on the right. justify-self anchors each cell so the
  // middle group stays geometrically centered regardless of side widths.
  return (
    <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-border bg-background px-6 py-3">
      <div className="flex items-center justify-self-start">
        <Button
          variant="ghost"
          size="lg"
          onClick={() => router.push('/dashboard')}
        >
          <ArrowLeft />
          Back to dashboard
        </Button>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Undo"
          title="Undo"
          disabled={!hasPast}
          onClick={() => history.back()}
        >
          <Undo2 />
        </Button>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Redo"
          title="Redo"
          disabled={!hasFuture}
          onClick={() => history.forward()}
        >
          <Redo2 />
        </Button>
      </div>

      <div className="flex min-w-0">
        <div className="truncate text-base font-semibold">{siteName}</div>
      </div>

      <div className="flex items-center justify-self-end">
        <Button asChild size="lg">
          <Link
            href={`/sites/${slug}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Preview site
          </Link>
        </Button>
      </div>
    </div>
  );
}
