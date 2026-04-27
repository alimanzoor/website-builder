'use client';

import { Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Template } from '@/lib/templates';

export type TemplateCardProps = {
  template: Template;
  onView: (template: Template) => void;
  onClone: (template: Template) => void;
};

export function TemplateCard({ template, onView, onClone }: TemplateCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="truncate text-lg font-semibold">
          {template.name}
        </CardTitle>
        <CardAction>
          <Sparkles
            className="size-4 text-muted-foreground"
            aria-hidden
          />
        </CardAction>
        {template.description ? (
          <CardDescription className="line-clamp-2">
            {template.description}
          </CardDescription>
        ) : null}
      </CardHeader>

      <CardContent className="mt-auto flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => onView(template)}
        >
          View
        </Button>
        <Button className="flex-1" onClick={() => onClone(template)}>
          Clone
        </Button>
      </CardContent>
    </Card>
  );
}
