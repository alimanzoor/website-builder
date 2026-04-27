'use client';

import { Clock, Copy, MoreHorizontal, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAppStore, type Site } from '@/lib/store';

import { formatRelativeTime } from './formatRelativeTime';

export function SiteCard({ site }: { site: Site }) {
  const router = useRouter();
  const cloneSite = useAppStore((s) => s.cloneSite);
  const deleteSite = useAppStore((s) => s.deleteSite);

  const handleActivate = () => {
    router.push(`/sites/${site.slug}/edit`);
  };

  // The card is a div with role="button" rather than a real <button>: a real
  // button can't legally contain the dropdown trigger button or menu items.
  // We restrict keyboard activation to events fired directly on the card
  // (e.target === e.currentTarget) so Enter/Space inside the dropdown don't
  // double-trigger.
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleActivate();
    }
  };

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={handleActivate}
      onKeyDown={handleKeyDown}
      className="cursor-pointer transition-shadow hover:ring-foreground/20 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <CardHeader>
        <CardTitle className="truncate text-lg font-semibold">
          {site.name}
        </CardTitle>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                aria-label="Site options"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={(e) => e.stopPropagation()}
                onSelect={() => cloneSite(site.slug)}
              >
                <Copy />
                Clone
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={(e) => e.stopPropagation()}
                onSelect={() => deleteSite(site.slug)}
              >
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
        {site.description ? (
          <CardDescription className="line-clamp-2">
            {site.description}
          </CardDescription>
        ) : null}
      </CardHeader>

      <CardContent>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" aria-hidden />
          Edited {formatRelativeTime(site.updatedAt)}
        </p>
      </CardContent>
    </Card>
  );
}
