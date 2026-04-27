'use client';

import {
  type ComponentConfig,
  type PuckComponent,
  type Slot,
} from '@puckeditor/core';

import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

import { headingConfig } from './Heading';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

// Container is intentionally minimal: it's a thin wrapper that toggles the
// global `.container` class (Bootstrap-style stepped max-widths + 16px side
// gutters, defined in `globals.css`). Mirrors Section's `width` prop —
// `"contained"` applies the class, `"full"` omits it. All chrome (background,
// padding, margin, borders, flex layout) lives on Block instead. Container's
// only job is "should this child stack hit the .container max-widths or not".
export type ContainerWidth = 'contained' | 'full';

export type ContainerProps = {
  width: ContainerWidth;
  content: Slot;
};

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

const Container: PuckComponent<ContainerProps> = ({
  width,
  content: Content,
}) => {
  const safeWidth: ContainerWidth = width ?? 'contained';
  // No data-puck-id / generated CSS: there are no responsive props to scope.
  // No inline styles: `.container` carries everything we need.
  return (
    <Content as="div" className={cn(safeWidth === 'contained' && 'container')} />
  );
};

// ---------------------------------------------------------------------------
// Field render
// ---------------------------------------------------------------------------

function WidthFieldRender({
  value,
  onChange,
}: {
  value: ContainerWidth | undefined;
  onChange: (v: ContainerWidth) => void;
}) {
  const current: ContainerWidth = value ?? 'contained';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Width</Label>
      <Select value={current} onValueChange={(v) => onChange(v as ContainerWidth)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="contained">Contained</SelectItem>
          <SelectItem value="full">Full</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export const containerConfig: ComponentConfig<ContainerProps> = {
  label: 'Container',
  fields: {
    width: {
      type: 'custom',
      label: 'Width',
      render: ({ value, onChange }) => (
        <WidthFieldRender
          value={value as ContainerWidth | undefined}
          onChange={onChange}
        />
      ),
    },
    content: {
      type: 'slot',
    },
  },

  defaultProps: {
    width: 'contained',
    // Seed with a Heading so a freshly dropped Container is visible in the
    // canvas (the empty drop-zone otherwise renders as an empty .container,
    // which is invisible against most page backgrounds).
    content: [
      {
        type: 'Heading',
        props: {
          ...headingConfig.defaultProps!,
          text: 'Brand name',
        },
      },
    ],
  },

  render: Container,
};

export default Container;
