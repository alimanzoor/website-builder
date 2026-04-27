import type { Config } from '@puckeditor/core';

import {
  brandHeadingConfig,
  headingConfig,
  type BrandHeadingProps,
  type HeadingProps,
} from './blocks/Heading';
import { blockConfig, type BlockProps } from './blocks/Block';
import { containerConfig, type ContainerProps } from './blocks/Container';
import { gridConfig, type GridProps } from './blocks/Grid';
import { imageConfig, type ImageProps } from './blocks/Image';
import {
  linkConfig,
  navLinkConfig,
  type LinkProps,
  type NavLinkProps,
} from './blocks/Link';
import { navbarConfig, type NavbarProps } from './blocks/Navbar';
import { quotationConfig, type QuotationProps } from './blocks/Quotation';
import { ratingConfig, type RatingProps } from './blocks/Rating';
import { sectionConfig, type SectionProps } from './blocks/Section';
import { spacerConfig, type SpacerProps } from './blocks/Spacer';
import { textConfig, type TextProps } from './blocks/Text';
import { RootRenderer } from './Root';
import { DEFAULT_THEME, type SiteTheme } from '@/lib/theme';

// Single registry of Puck blocks for the editor and renderer. Add new block
// configs here as they're built (Hero, MenuGrid, Typography, etc.).
//
// Architectural rule: Section and Navbar are the top-level layout blocks —
// the only blocks that drop at the page root. All other blocks (Hero,
// MenuGrid, Typography, etc.) drop INTO sections via Puck's slot fields.
// Navbar is a special case alongside Section because navbars typically
// span the full page width and shouldn't be constrained by a Section's
// contained-width rules; the navbar uses `.container` internally to align
// its inner content with adjacent Sections.
export type AppPuckProps = {
  Section: SectionProps;
  Navbar: NavbarProps;
  Container: ContainerProps;
  Grid: GridProps;
  Block: BlockProps;
  Spacer: SpacerProps;
  Heading: HeadingProps;
  Text: TextProps;
  Rating: RatingProps;
  Quotation: QuotationProps;
  Link: LinkProps;
  Image: ImageProps;
  // Internal Navbar-only variants. Must be registered so Puck can render
  // instances seeded by Navbar's defaultProps, but kept out of
  // `categories` below so they never appear in the left-rail drawer.
  NavLink: NavLinkProps;
  BrandHeading: BrandHeadingProps;
};

// Root props live on the page-level wrapper Puck renders for us. Today
// it's just `theme`, which is edited via the Theme rail plugin (no field
// in the right sidebar — the plugin owns the form). Future page-level
// props (e.g. SEO meta, custom <head> tags) will go here too.
export type AppPuckRootProps = {
  theme: SiteTheme;
};

export const config: Config<{
  components: AppPuckProps;
  root: AppPuckRootProps;
}> = {
  components: {
    Section: sectionConfig,
    Navbar: navbarConfig,
    Container: containerConfig,
    Grid: gridConfig,
    Block: blockConfig,
    Spacer: spacerConfig,
    Heading: headingConfig,
    Text: textConfig,
    Rating: ratingConfig,
    Quotation: quotationConfig,
    Link: linkConfig,
    Image: imageConfig,
    BrandHeading: brandHeadingConfig,
    NavLink: navLinkConfig,
  },
  // NOTE: BrandHeading and NavLink are deliberately omitted from every
  // category so they never appear in the left-rail drawer. Components
  // only render in the drawer if they belong to a category — leaving
  // them out is the cleanest way to keep them internal to Navbar's
  // slots.
  categories: {
    layout: {
      title: 'Layout',
      components: ['Section', 'Container', 'Grid', 'Block', 'Spacer'],
      defaultExpanded: true,
    },
    content: {
      title: 'Content',
      components: ['Heading', 'Text', 'Rating', 'Quotation', 'Link'],
      defaultExpanded: true,
    },
    media: {
      title: 'Media',
      components: ['Image'],
      defaultExpanded: true,
    },
  },
  root: {
    // No `fields` on root — `theme` is edited exclusively in the plugin
    // panel, not the right sidebar. defaultProps still seeds new sites
    // with the standard palette/fonts so blocks have something to resolve
    // against from the first render.
    defaultProps: {
      theme: DEFAULT_THEME,
    },
    render: RootRenderer,
  },
};
