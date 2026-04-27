'use client';

import Link from 'next/link';

import { Button } from '@/components/ui/button';

export function SiteNotFound({ slug }: { slug: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Site not found</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        No site exists with the slug{' '}
        <code className="rounded bg-muted px-1 py-0.5 text-xs">{slug}</code>.
        It may have been deleted.
      </p>
      <Button asChild>
        <Link href="/dashboard">Back to dashboard</Link>
      </Button>
    </div>
  );
}
