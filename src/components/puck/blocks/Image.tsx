'use client';

import { type ComponentConfig, type PuckComponent } from '@puckeditor/core';
import { ImageIcon } from 'lucide-react';

import { BorderRadiusField } from '@/components/puck/fields/BorderRadiusField';
import { SpacingField } from '@/components/puck/fields/SpacingField';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  borderRadiusToShorthand,
  resolveResponsiveValue,
  spacingToShorthand,
  type BorderRadius,
  type ResponsiveValue,
  type Spacing,
} from '@/lib/breakpoints';
import { generateResponsiveCSS } from '@/lib/css-generator';
import { isValidImageSrc } from '@/lib/image';
import { usePuckViewport } from '@/lib/usePuckViewport';

export type ImageObjectFit =
  | 'cover'
  | 'contain'
  | 'fill'
  | 'scale-down'
  | 'none';

export type ImageDisplay = 'block' | 'inline' | 'inline-block';

export type ImageProps = {
  src: string;
  alt: string;

  width: ResponsiveValue<string>;
  height: ResponsiveValue<string>;
  maxWidth: ResponsiveValue<string>;
  objectFit: ImageObjectFit;
  borderRadius: BorderRadius;

  display: ImageDisplay;
  margin: ResponsiveValue<Spacing>;
  customCSS: string;
};

const VALID_OBJECT_FITS: ReadonlySet<ImageObjectFit> = new Set([
  'cover',
  'contain',
  'fill',
  'scale-down',
  'none',
]);

const PUCK_ID_RE = /^[a-zA-Z0-9_-]+$/;
const UNSAFE_CSS_RE =
  /<\/style|<script|javascript:|expression\(|@import\b|@charset\b/i;

function buildCustomCSS(puckId: string, raw: string): string {
  if (!PUCK_ID_RE.test(puckId)) return '';
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (UNSAFE_CSS_RE.test(trimmed)) return '';
  return `[data-puck-id="${puckId}"] { ${trimmed} }`;
}

function normalizeSpacing(value: unknown): Spacing {
  if (
    value &&
    typeof value === 'object' &&
    'top' in value &&
    'right' in value &&
    'bottom' in value &&
    'left' in value &&
    Number.isFinite((value as Spacing).top) &&
    Number.isFinite((value as Spacing).right) &&
    Number.isFinite((value as Spacing).bottom) &&
    Number.isFinite((value as Spacing).left)
  ) {
    return value as Spacing;
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

function normalizeBorderRadius(value: unknown): BorderRadius {
  if (
    value &&
    typeof value === 'object' &&
    'topLeft' in value &&
    'topRight' in value &&
    'bottomRight' in value &&
    'bottomLeft' in value &&
    Number.isFinite((value as BorderRadius).topLeft) &&
    Number.isFinite((value as BorderRadius).topRight) &&
    Number.isFinite((value as BorderRadius).bottomRight) &&
    Number.isFinite((value as BorderRadius).bottomLeft)
  ) {
    return value as BorderRadius;
  }
  return { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 };
}

function normalizeObjectFit(value: unknown): ImageObjectFit {
  return typeof value === 'string' &&
    VALID_OBJECT_FITS.has(value as ImageObjectFit)
    ? (value as ImageObjectFit)
    : 'cover';
}

function spacingResponsiveToString(
  rv: ResponsiveValue<Spacing> | undefined,
): ResponsiveValue<string> {
  const safe = rv ?? {
    mobile: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  const out: ResponsiveValue<string> = {
    mobile: spacingToShorthand(normalizeSpacing(safe.mobile)),
  };
  if (safe.tablet)
    out.tablet = spacingToShorthand(normalizeSpacing(safe.tablet));
  if (safe.desktop)
    out.desktop = spacingToShorthand(normalizeSpacing(safe.desktop));
  return out;
}

const Image: PuckComponent<ImageProps> = ({
  id,
  src,
  alt,
  width,
  height,
  maxWidth,
  objectFit,
  borderRadius,
  display,
  margin,
  customCSS,
}) => {
  const wrapperCSS = generateResponsiveCSS(id, {
    margin: spacingResponsiveToString(margin),
  });
  const imgCSS = generateResponsiveCSS(`${id}-img`, {
    width,
    height,
    maxWidth,
  });
  const customScopedCSS = buildCustomCSS(id, customCSS ?? '');
  const generatedCSS = [wrapperCSS, imgCSS, customScopedCSS]
    .filter(Boolean)
    .join('\n');
  const safeSrc = typeof src === 'string' ? src.trim() : '';

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: generatedCSS }} />
      <div data-puck-id={id} style={{ display: display ?? 'block' }}>
        {isValidImageSrc(safeSrc) ? (
          // eslint-disable-next-line @next/next/no-img-element -- user-authored responsive sizing conflicts with next/image's required dimensions.
          <img
            src={safeSrc}
            alt={alt ?? ''}
            data-puck-id={`${id}-img`}
            style={{
              objectFit: normalizeObjectFit(objectFit),
              borderRadius: borderRadiusToShorthand(
                normalizeBorderRadius(borderRadius),
              ),
              display: 'block',
            }}
          />
        ) : (
          <div className="image-placeholder">
            <ImageIcon size={24} />
            <span>
              {src ? 'Invalid image URL' : 'Paste an image URL in properties'}
            </span>
          </div>
        )}
      </div>
    </>
  );
};

function TextFieldRender({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string | undefined;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs font-medium">
        {label}
      </Label>
      <Input
        id={id}
        type="text"
        value={typeof value === 'string' ? value : ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="text-xs"
      />
    </div>
  );
}

function ResponsiveTextFieldRender({
  label,
  value,
  onChange,
  placeholder,
  helper,
  fallback,
}: {
  label: string;
  value: ResponsiveValue<string> | undefined;
  onChange: (v: ResponsiveValue<string>) => void;
  placeholder: string;
  helper?: string;
  fallback: string;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<string> = value ?? { mobile: fallback };
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = typeof active === 'string' ? active : fallback;

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">{label}</Label>
      <Input
        type="text"
        value={safeActive}
        placeholder={placeholder}
        onChange={(e) => onChange({ ...safe, [bp]: e.target.value })}
        className="font-mono text-xs"
      />
      {helper ? <p className="text-xs text-muted-foreground">{helper}</p> : null}
    </div>
  );
}

function ObjectFitFieldRender({
  value,
  onChange,
}: {
  value: ImageObjectFit | undefined;
  onChange: (v: ImageObjectFit) => void;
}) {
  const current = normalizeObjectFit(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Object fit</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as ImageObjectFit)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="cover">Cover</SelectItem>
          <SelectItem value="contain">Contain</SelectItem>
          <SelectItem value="fill">Fill</SelectItem>
          <SelectItem value="scale-down">Scale down</SelectItem>
          <SelectItem value="none">None</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">
        Only meaningful when height is not auto.
      </p>
    </div>
  );
}

function DisplayFieldRender({
  value,
  onChange,
}: {
  value: ImageDisplay | undefined;
  onChange: (v: ImageDisplay) => void;
}) {
  const current: ImageDisplay = value ?? 'block';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Display</Label>
      <Select value={current} onValueChange={(v) => onChange(v as ImageDisplay)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="block">Block</SelectItem>
          <SelectItem value="inline">Inline</SelectItem>
          <SelectItem value="inline-block">Inline-block</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function MarginFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<Spacing> | undefined;
  onChange: (v: ResponsiveValue<Spacing>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<Spacing> = value ?? {
    mobile: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  const active = normalizeSpacing(resolveResponsiveValue(safe, bp));
  return (
    <SpacingField
      label="Margin"
      value={active}
      onChange={(next) => onChange({ ...safe, [bp]: next })}
      allowNegative
    />
  );
}

function BorderRadiusFieldRender({
  value,
  onChange,
}: {
  value: BorderRadius | undefined;
  onChange: (v: BorderRadius) => void;
}) {
  return (
    <BorderRadiusField
      label="Border radius"
      value={normalizeBorderRadius(value)}
      onChange={onChange}
    />
  );
}

function CustomCSSFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="image-custom-css" className="text-xs font-medium">
        Custom CSS
      </Label>
      <Textarea
        id="image-custom-css"
        value={value ?? ''}
        placeholder={'&:hover {\n  opacity: 0.9;\n}'}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-32 font-mono text-xs"
      />
      <p className="text-xs text-muted-foreground">
        Scoped to this Image. Inline style props still win unless you use
        !important.
      </p>
    </div>
  );
}

export const imageConfig: ComponentConfig<ImageProps> = {
  label: 'Image',
  fields: {
    src: {
      type: 'custom',
      label: 'Image URL',
      render: ({ value, onChange }) => (
        <TextFieldRender
          id="image-src"
          label="Image URL"
          value={value as string | undefined}
          onChange={onChange}
          placeholder="https://example.com/image.jpg"
        />
      ),
    },
    alt: {
      type: 'custom',
      label: 'Alt text',
      render: ({ value, onChange }) => (
        <TextFieldRender
          id="image-alt"
          label="Alt text"
          value={value as string | undefined}
          onChange={onChange}
          placeholder="Describe the image"
        />
      ),
    },
    width: {
      type: 'custom',
      label: 'Width',
      render: ({ value, onChange }) => (
        <ResponsiveTextFieldRender
          label="Width"
          value={value as ResponsiveValue<string> | undefined}
          onChange={onChange}
          placeholder="100%"
          helper="px, %, vw, auto"
          fallback="100%"
        />
      ),
    },
    height: {
      type: 'custom',
      label: 'Height',
      render: ({ value, onChange }) => (
        <ResponsiveTextFieldRender
          label="Height"
          value={value as ResponsiveValue<string> | undefined}
          onChange={onChange}
          placeholder="auto"
          helper="px, vh, auto"
          fallback="auto"
        />
      ),
    },
    maxWidth: {
      type: 'custom',
      label: 'Max width',
      render: ({ value, onChange }) => (
        <ResponsiveTextFieldRender
          label="Max width"
          value={value as ResponsiveValue<string> | undefined}
          onChange={onChange}
          placeholder="100%"
          fallback="100%"
        />
      ),
    },
    objectFit: {
      type: 'custom',
      label: 'Object fit',
      render: ({ value, onChange }) => (
        <ObjectFitFieldRender
          value={value as ImageObjectFit | undefined}
          onChange={onChange}
        />
      ),
    },
    display: {
      type: 'custom',
      label: 'Display',
      render: ({ value, onChange }) => (
        <DisplayFieldRender
          value={value as ImageDisplay | undefined}
          onChange={onChange}
        />
      ),
    },
    margin: {
      type: 'custom',
      label: 'Margin',
      render: ({ value, onChange }) => (
        <MarginFieldRender
          value={value as ResponsiveValue<Spacing> | undefined}
          onChange={onChange}
        />
      ),
    },
    borderRadius: {
      type: 'custom',
      label: 'Border radius',
      render: ({ value, onChange }) => (
        <BorderRadiusFieldRender
          value={value as BorderRadius | undefined}
          onChange={onChange}
        />
      ),
    },
    customCSS: {
      type: 'custom',
      label: 'Custom CSS',
      render: ({ value, onChange }) => (
        <CustomCSSFieldRender
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
  },
  defaultProps: {
    src: '',
    alt: '',

    width: { mobile: '100%' },
    height: { mobile: 'auto' },
    maxWidth: { mobile: '100%' },
    objectFit: 'cover',
    borderRadius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },

    display: 'block',
    margin: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
    customCSS: '',
  },
  render: Image,
};

export default Image;
