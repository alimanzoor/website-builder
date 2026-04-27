import type { Data as PuckData } from '@puckeditor/core';

export type Template = {
  id: string;
  name: string;
  description: string;
  url?: string;
  data: PuckData;
};

type TemplateEntry = Omit<Template, 'id' | 'data'> & {
  id?: string;
  slug?: string;
  templateId?: string;
  updatedAt?: number;
  data: unknown;
};

const emptyData: PuckData = { content: [], root: { props: {} } };

export const TEMPLATES: Record<string, TemplateEntry> = {
  blank: {
    id: 'blank',
    name: 'Blank Site',
    description: 'Start from scratch with an empty canvas.',
    data: emptyData,
  },
  'lumiere-template': {
    slug: 'lumiere-template',
    name: 'Lumière',
    description:
      'A polished dark fine-dining template with menu, gallery, and reservation sections.',
    templateId: 'blank',
    data: {
      root: {
        props: {
          theme: {
            primary: '#cd9c34',
            secondary: '#cd9c34',
            text: '#958e82',
            background: '#000000',
            headingFont: 'cormorant',
            bodyFont: 'jost',
          },
        },
      },
      content: [
        {
          type: 'Navbar',
          props: {
            actions: [
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-c0284db1-6208-4ce5-aa3e-9dc07eb2874d',
                  text: 'Reserve',
                  href: '#',
                  openInNewTab: false,
                  variant: 'solid',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                    tablet: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'custom',
                    customHex: '#111111',
                  },
                  backgroundColor: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'primary',
                  },
                  hoverColor: {
                    mode: 'custom',
                    customHex: '#1f2937',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 10,
                      right: 24,
                      bottom: 10,
                      left: 24,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'theme',
                      customHex: '#0f766e',
                      themeToken: 'primary',
                    },
                  },
                  borderRadius: {
                    topLeft: 6,
                    topRight: 6,
                    bottomRight: 6,
                    bottomLeft: 6,
                  },
                  display: 'inline-block',
                  textAlign: 'center',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
            ],
            links: [
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-337caccc-3edc-46ac-98ba-afb022187a24',
                  text: 'Home',
                  href: '#hero-featured-section',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-db18b2fc-614f-4028-98b0-458fc2f1a76b',
                  text: 'Menu',
                  href: '#section-menus',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-d79ac16c-ba5a-4865-a162-1140a36c34f6',
                  text: 'About',
                  href: '#',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-c48881c2-af8f-464b-9067-a3a529157ad8',
                  text: 'Gallery',
                  href: '#section-gallery',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-c5c677bd-22dd-4ca9-8f3b-a97c320125e1',
                  text: 'Booking',
                  href: '#',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-e85463da-2137-4173-bb2f-84f9f9ccb57a',
                  text: 'Contact',
                  href: '#',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
            ],
            brand: [
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-0532b52f-0c0c-4845-97d8-06e8855ae6e8',
                  text: 'L',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-9c315a03-029f-4e66-9cf0-deaa7ef67d02',
                  text: 'U',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-1ddefdc1-2b0d-43d1-a432-8e25cecd3208',
                  text: 'M',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-90787061-3760-4db7-be2b-5e1c300ec25c',
                  text: 'I',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-7801f439-bd22-4e55-b027-80388dd7efd5',
                  text: 'È',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'theme',
                    customHex: '#ffffff',
                    themeToken: 'primary',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-d75b1f7c-1212-4ff6-84bc-04e1d7a9e158',
                  text: 'R',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-60cbea11-66e1-4455-9ca4-4b9f38ad3583',
                  text: 'E',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
            ],
            background: {
              mode: 'theme',
              customHex: '#ffffff',
              themeToken: 'background',
            },
            padding: {
              mobile: {
                top: 12,
                right: 16,
                bottom: 12,
                left: 16,
              },
              tablet: {
                top: 16,
                right: 24,
                bottom: 16,
                left: 24,
              },
              desktop: {
                top: 16,
                right: 0,
                bottom: 16,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            borderRadius: {
              topLeft: 0,
              topRight: 0,
              bottomRight: 0,
              bottomLeft: 0,
            },
            position: 'fixed',
            fixedSide: 'top',
            zIndex: 50,
            customCSS:
              'background: linear-gradient(to bottom, oklch(5% 0.02 82 / 0.95), transparent) !important; backdrop-filter: blur(12px) !important;\n-webkit-backdrop-filter: blur(12px);\n\n    background: linear-gradient(to bottom, oklch(5% 0.02 82 / 0.77), rgba(0, 0, 0, 0.5)) !important;\n    border-bottom: 1px solid oklch(30% 0.04 82) !important;',
            id: 'Navbar-69ea7041-b883-4fc2-b093-60f6f62ac793',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Spacer',
                                  props: {
                                    id: 'Spacer-5cf7e19b-1eb7-4d8a-a6ca-f48f0bcd7c12',
                                    mode: 'fixed',
                                    height: {
                                      mobile: 1,
                                      tablet: 1,
                                      desktop: 1,
                                    },
                                    width: {
                                      mobile: 32,
                                      desktop: 40,
                                      tablet: 32,
                                    },
                                    background: {
                                      mode: 'theme',
                                      customHex: '#000000',
                                      themeToken: 'primary',
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-0fe8e170-4075-4bd9-b09c-0b8cf630456c',
                                    text: 'Fine Dining Experience',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 14,
                                      desktop: 14,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                      desktop: 2,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'uppercase',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'secondary',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      tablet: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-8d20a6b3-cf6d-4485-b158-c3efa2d0a05d',
                              display: 'flex',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              gap: 12,
                              width: {
                                mobile: 0,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 20,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 20,
                                  left: 0,
                                },
                                tablet: {
                                  top: 0,
                                  right: 0,
                                  bottom: 20,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-6b413a9b-d113-4e47-b0c0-c3cc99929a6f',
                                    text: 'Experience ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-4bcf0426-a907-403a-88da-ff6b2d889764',
                                    text: 'Fine ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#e8c992',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    fontStyle: 'italic',
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-39a1d7f3-2389-40c1-9e51-a36c03360056',
                                    text: 'Dining ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#e8c992',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    fontStyle: 'italic',
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-e2b05c69-8e94-4974-b547-037f45283e0e',
                                    text: 'Like ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-b957a278-7785-400e-9cb5-1eff47b199f8',
                                    text: 'Never Before',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-8777bf21-6d8f-4c25-aa2c-0f31f0efa062',
                              display: 'flex',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              gap: 0,
                              width: {
                                mobile: 300,
                                desktop: 640,
                                tablet: 375,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 24,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 24,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              flexWrap: 'wrap',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-ea131c96-9afe-4a33-a03a-bab71de5f918',
                                    tag: 'p',
                                    text: 'A refined culinary journey where exquisite flavors, elegant ambiance, and exceptional service come together.',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 16,
                                      tablet: 16,
                                      desktop: 16,
                                    },
                                    fontWeight: '400',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'none',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-eecda462-65b4-4793-bc25-1d95d4362c68',
                              display: 'block',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              width: {
                                mobile: 0,
                                desktop: 470,
                                tablet: 400,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 24,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 40,
                                  left: 0,
                                },
                                tablet: {
                                  top: 0,
                                  right: 0,
                                  bottom: 40,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-d7bd3fba-0edd-4189-b45e-fb0110492a2e',
                                    text: 'Reserve Your Table',
                                    href: '#',
                                    openInNewTab: false,
                                    variant: 'solid',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      desktop: 14,
                                      tablet: 14,
                                    },
                                    fontWeight: '400',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#000000',
                                    },
                                    backgroundColor: {
                                      mode: 'theme',
                                      customHex: '#0f766e',
                                      themeToken: 'primary',
                                    },
                                    hoverColor: {
                                      mode: 'custom',
                                      customHex: '#00000099',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 8,
                                        right: 12,
                                        bottom: 8,
                                        left: 12,
                                      },
                                      desktop: {
                                        top: 12,
                                        right: 20,
                                        bottom: 12,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#0f766e',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'left',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                  },
                                },
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-050fcdff-aae5-4591-a438-b2bf1a2ceb3d',
                                    text: 'View Menu',
                                    href: '#section-menu',
                                    openInNewTab: false,
                                    variant: 'outline',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      desktop: 14,
                                      tablet: 14,
                                    },
                                    fontWeight: '400',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    hoverColor: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 8,
                                        right: 12,
                                        bottom: 8,
                                        left: 12,
                                      },
                                      desktop: {
                                        top: 12,
                                        right: 20,
                                        bottom: 12,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 1,
                                        right: 1,
                                        bottom: 1,
                                        left: 1,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#0f766e',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'left',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                  },
                                },
                              ],
                              id: 'Block-32efd28e-28cc-4d75-b307-563a5264bcc2',
                              display: 'flex',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 16,
                              width: {
                                mobile: 0,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                        ],
                        id: 'Block-311cd1d7-14b9-4f07-a412-b5f7aebeed1b',
                        display: 'block',
                        direction: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        gap: 0,
                        width: {
                          mobile: 0,
                          desktop: 0,
                          tablet: 0,
                        },
                        height: {
                          mobile: 0,
                        },
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 150,
                            right: 0,
                            bottom: 150,
                            left: 0,
                          },
                          desktop: {
                            top: 300,
                            right: 0,
                            bottom: 230,
                            left: 100,
                          },
                          tablet: {
                            top: 150,
                            right: 0,
                            bottom: 80,
                            left: 65,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                  ],
                  id: 'Container-a878b5e6-d930-4293-9771-268118f8ddef',
                  width: 'contained',
                },
              },
            ],
            width: 'full',
            padding: {
              mobile: {
                top: 80,
                right: 16,
                bottom: 80,
                left: 16,
              },
              tablet: {
                top: 80,
                right: 16,
                bottom: 80,
                left: 16,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'theme',
              customHex: '#ffffff',
              themeToken: 'background',
            },
            backgroundImage: {
              enabled: true,
              src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: true,
              color: '#000000b3',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-d773d610-0151-4b53-b59c-69df1a067df2',
            sectionId: 'hero-featured-section',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-04d945d6-b455-41a6-be44-498286ad5ade',
                        text: 'Why Choose Lumière',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 28,
                          tablet: 40,
                          desktop: 48,
                        },
                        fontWeight: '400',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'center',
                          desktop: 'center',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 16,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Spacer',
                            props: {
                              id: 'Spacer-3f48a877-15e0-41f7-8151-e9bc1e96ec3f',
                              mode: 'fixed',
                              height: {
                                mobile: 1,
                                tablet: 1,
                                desktop: 1,
                              },
                              width: {
                                mobile: 32,
                                desktop: 32,
                              },
                              background: {
                                mode: 'theme',
                                customHex: '#ffffff',
                                themeToken: 'primary',
                              },
                            },
                          },
                        ],
                        id: 'Block-27384abd-63af-4b5a-9fde-c813e591f41b',
                        display: 'flex',
                        direction: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        width: {
                          mobile: 0,
                        },
                        height: {
                          mobile: 0,
                        },
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                          desktop: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Grid',
                            props: {
                              children: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-73b3a4cf-e999-4a26-94c2-0095e89fcaef',
                                    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80',
                                    alt: 'Fine-Dining Inspired Cuisine',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-ded6c202-e915-4c84-a118-4d7641f8db05',
                                          tag: 'div',
                                          text: 'Culinary Excellence',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            tablet: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                            desktop: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-31cff159-c5f5-44cd-8171-d2017c9fed85',
                                          text: 'Fine-Dining Inspired Cuisine',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-58f2c7b2-04e4-4755-83c5-c5d259a5bed6',
                                                tag: 'p',
                                                text: 'Crafted with premium ingredients and refined culinary techniques, each dish tells a story of passion and precision.',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 16,
                                                  tablet: 16,
                                                  desktop: 16,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 8,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-9c0b0fbb-814b-4668-8a56-02087144e2fe',
                                          display: 'block',
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          width: {
                                            mobile: 0,
                                            desktop: 320,
                                          },
                                          height: {
                                            mobile: 0,
                                          },
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#000000',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-c38b31b3-34ba-4049-b3a6-64e628b618cf',
                                    display: 'flex',
                                    direction: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'flex-start',
                                    flexWrap: 'nowrap',
                                    gap: 12,
                                    width: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    height: {
                                      mobile: 0,
                                    },
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 16,
                                        bottom: 24,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 44,
                                        right: 40,
                                        bottom: 44,
                                        left: 40,
                                      },
                                      tablet: {
                                        top: 30,
                                        right: 20,
                                        bottom: 30,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Grid-e704fb35-c8d3-4d28-9574-eef0a68cbfbd',
                              columns: {
                                mobile: 1,
                                tablet: 2,
                                desktop: 2,
                              },
                              gap: {
                                mobile: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                                desktop: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                              },
                              autoRows: {
                                mobile: 'auto',
                              },
                              alignItems: 'stretch',
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                                desktop: '1100px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: '#181410',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Grid',
                            props: {
                              children: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-d3d47fdd-ad2f-4f59-bd15-2558a34b1841',
                                          tag: 'div',
                                          text: 'ATMOSPHERE',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            tablet: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                            desktop: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-9f1813a4-6894-4f3f-820b-0415fe56bdef',
                                          text: 'Elegant Ambiance',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-9f2c27f4-fdc5-4159-8d32-e51366c98706',
                                                tag: 'p',
                                                text: 'A warm, luxurious setting designed for memorable evenings. Where every detail creates an atmosphere of refined beauty.',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 16,
                                                  tablet: 16,
                                                  desktop: 16,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 8,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-8dbab104-822e-414d-9936-ed6b5eb57d3f',
                                          display: 'block',
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          width: {
                                            mobile: 0,
                                            desktop: '',
                                          },
                                          height: {
                                            mobile: 0,
                                          },
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#000000',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                            desktop: '340px',
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-b3f3f390-33a0-4867-af6d-a5cca653d4c7',
                                    display: 'flex',
                                    direction: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'flex-start',
                                    flexWrap: 'nowrap',
                                    gap: 12,
                                    width: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    height: {
                                      mobile: 0,
                                    },
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 16,
                                        bottom: 24,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 44,
                                        right: 40,
                                        bottom: 44,
                                        left: 40,
                                      },
                                      tablet: {
                                        top: 30,
                                        right: 20,
                                        bottom: 30,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-0fec26be-8963-45da-89bc-7f77fa937703',
                                    src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=700&q=80',
                                    alt: 'Fine-Dining Inspired Cuisine',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                  },
                                },
                              ],
                              id: 'Grid-84b4ddaa-a0f4-4227-89d1-4b568e3ca1b8',
                              columns: {
                                mobile: 1,
                                tablet: 2,
                                desktop: 2,
                              },
                              gap: {
                                mobile: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                                desktop: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                              },
                              autoRows: {
                                mobile: 'auto',
                              },
                              alignItems: 'stretch',
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                                desktop: '1100px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: '#181410',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Grid',
                            props: {
                              children: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-1c4015d5-09cc-4e04-9310-1b0837d90ddb',
                                    src: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=700&q=80',
                                    alt: 'Signature Mocktails & Beverages',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-1650c7fa-7611-4384-871f-b0ba5cbdd514',
                                          tag: 'div',
                                          text: 'BEVERAGES',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            tablet: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                            desktop: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-1c8008eb-4892-43b4-9fc1-40980752d8a4',
                                          text: 'Signature Mocktails & Beverages',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-83375aaa-e2c2-4bc3-b21b-c7eeb08f86cf',
                                                tag: 'p',
                                                text: 'Handcrafted non-alcoholic mocktails and premium refreshments, paired perfectly with every course.',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 16,
                                                  tablet: 16,
                                                  desktop: 16,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 8,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-34b97b0a-301f-4e59-9c3b-2596ff730ad2',
                                          display: 'block',
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          width: {
                                            mobile: 0,
                                            desktop: 320,
                                          },
                                          height: {
                                            mobile: 0,
                                          },
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#000000',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-a3d132ae-d461-4209-8117-8f4bec0b9e0d',
                                    display: 'flex',
                                    direction: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'flex-start',
                                    flexWrap: 'nowrap',
                                    gap: 12,
                                    width: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    height: {
                                      mobile: 0,
                                    },
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 16,
                                        bottom: 24,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 44,
                                        right: 40,
                                        bottom: 44,
                                        left: 40,
                                      },
                                      tablet: {
                                        top: 10,
                                        right: 20,
                                        bottom: 10,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Grid-78101c7b-f72c-4d6c-8618-9045ea3e41b9',
                              columns: {
                                mobile: 1,
                                tablet: 2,
                                desktop: 2,
                              },
                              gap: {
                                mobile: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                                desktop: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                              },
                              autoRows: {
                                mobile: 'auto',
                              },
                              alignItems: 'stretch',
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                                desktop: '1100px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: '#181410',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                        ],
                        id: 'Block-17007463-51a6-4cec-84be-6ad8701089b2',
                        display: 'flex',
                        direction: 'column',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 40,
                        gridColumns: 1,
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [],
                        id: 'Block-ccf00d9f-61d6-4f56-bb64-96bd1db510d7',
                        display: 'flex',
                        direction: 'column',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        gridColumns: 1,
                        width: {
                          mobile: 0,
                          desktop: 0,
                        },
                        maxWidth: {
                          mobile: 0,
                        },
                        height: {
                          mobile: 0,
                          desktop: 0,
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                  ],
                  id: 'Container-88d6fb90-fe78-4cf4-b666-711d342c21c9',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 80,
                right: 0,
                bottom: 80,
                left: 0,
              },
              tablet: {
                top: 80,
                right: 16,
                bottom: 80,
                left: 16,
              },
              desktop: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#141108',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-c5c9d2e5-fe7f-4f74-967d-e2b07d1aa834',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-b27899fa-0c77-4883-a099-a1aff68f5797',
                                    text: 'Our Signature Creations',
                                    level: 'h2',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 26,
                                      tablet: 40,
                                      desktop: 40,
                                    },
                                    fontWeight: '500',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.2,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-682539c4-82da-440a-a982-b85882ac4971',
                                    text: 'Explore Full Menu',
                                    href: '',
                                    openInNewTab: false,
                                    variant: 'text',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 12,
                                      desktop: 12,
                                    },
                                    fontWeight: '500',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#0f766e',
                                      themeToken: 'primary',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    hoverColor: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 8,
                                        right: 16,
                                        bottom: 8,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 4,
                                        right: 6,
                                        bottom: 4,
                                        left: 6,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#0f766e',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'center',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                    arrow: 'right',
                                    arrowSize: 14,
                                  },
                                },
                              ],
                              id: 'Block-3f16696d-e960-452e-bc95-3a170336ee82',
                              display: {
                                mobile: 'block',
                                tablet: 'flex',
                              },
                              direction: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'visible',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 40,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        id: 'Block-30115303-74a0-473b-b483-6fc66a57ce8c',
                        display: {
                          mobile: 'block',
                        },
                        direction: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        gridColumns: 1,
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        children: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Image',
                                        props: {
                                          id: 'Image-0044ac39-ada1-420a-8381-ac87e71f0755',
                                          src: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
                                          alt: 'Truffle Mushroom Risotto',
                                          width: {
                                            mobile: '100%',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: '100%',
                                          },
                                          objectFit: 'cover',
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          display: 'block',
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-52c9df92-659e-42b7-bc34-31a9edf90891',
                                                tag: 'p',
                                                text: "Chef's Pick",
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 12,
                                                  tablet: 12,
                                                  desktop: 12,
                                                },
                                                fontWeight: '600',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1,
                                                  desktop: 1,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'nowrap',
                                                textTransform: 'uppercase',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'primary',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-98cd96cc-8bde-4903-ac69-788c66ad385c',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'visible',
                                          background: {
                                            mode: 'custom',
                                            customHex: '#000000e6',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                            desktop: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'theme',
                                              customHex: '#000000',
                                              themeToken: 'primary',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 4,
                                            topRight: 4,
                                            bottomRight: 4,
                                            bottomLeft: 4,
                                          },
                                          customCSS: '',
                                          position: 'absolute',
                                          top: '14px',
                                          right: '14px',
                                        },
                                      },
                                    ],
                                    id: 'Block-a22ef67f-d2c9-4925-9288-a180d847f72e',
                                    display: {
                                      mobile: 'flex',
                                      tablet: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: '220px',
                                      tablet: '220px',
                                      desktop: '250px',
                                    },
                                    overflow: 'hidden',
                                    background: {
                                      mode: 'theme',
                                      customHex: '#ffffff',
                                      themeToken: 'background',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    position: 'relative',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-b58bde51-2126-4147-8515-8e1321300af8',
                                          text: 'Truffle Mushroom Risotto',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 20,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 6,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-41c111c0-0e17-4a34-a56b-bcb2c55bb076',
                                          tag: 'div',
                                          text: 'Creamy arborio rice infused with black truffle and roasted seasonal vegetables.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            tablet: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-5a4a85bb-c576-46bf-91e8-f07455e954a1',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#d4a017',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            tablet: 9,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-cc1b3c02-8d6f-4afe-9e3c-e9b2b5b1fe96',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'column',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-dd4bae85-8274-46c3-a3fb-c612c81c6b7f',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Image',
                                        props: {
                                          id: 'Image-91ab761f-af60-486f-8dbf-59428abad734',
                                          src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
                                          alt: 'Herb-Crusted Lamb Rack',
                                          width: {
                                            mobile: '100%',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: '100%',
                                          },
                                          objectFit: 'cover',
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          display: 'block',
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-39427afc-9d06-4dbf-a4eb-9f15c0c4cb32',
                                                tag: 'p',
                                                text: 'Signature',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 12,
                                                  tablet: 12,
                                                  desktop: 12,
                                                },
                                                fontWeight: '600',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1,
                                                  desktop: 1,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'nowrap',
                                                textTransform: 'uppercase',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'primary',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-3e4ad179-598b-49fd-8a68-a38aee4bdc7c',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'visible',
                                          background: {
                                            mode: 'custom',
                                            customHex: '#000000e6',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                            desktop: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'theme',
                                              customHex: '#000000',
                                              themeToken: 'primary',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 4,
                                            topRight: 4,
                                            bottomRight: 4,
                                            bottomLeft: 4,
                                          },
                                          customCSS: '',
                                          position: 'absolute',
                                          top: '14px',
                                          right: '14px',
                                        },
                                      },
                                    ],
                                    id: 'Block-68c2d13b-fdb0-40da-8747-e4c7e72c79a7',
                                    display: {
                                      mobile: 'flex',
                                      tablet: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: '220px',
                                      tablet: '220px',
                                      desktop: '250px',
                                    },
                                    overflow: 'hidden',
                                    background: {
                                      mode: 'theme',
                                      customHex: '#ffffff',
                                      themeToken: 'background',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    position: 'relative',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-e47aaf4d-8818-4928-8615-ab84738c549d',
                                          text: 'Herb-Crusted Lamb Rack',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 20,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 6,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-b58b13c2-1e79-4dca-ab70-750677be07ba',
                                          tag: 'div',
                                          text: 'Perfectly roasted lamb served with mint jus and glazed root vegetables.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            tablet: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-4e520696-7d38-484c-a743-9d942355b946',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#d4a017',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            tablet: 9,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-3d45d96b-03cf-4acb-b890-496c96c7c424',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'column',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-444858cf-923b-4d11-b269-5b2118e1ca58',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Image',
                                        props: {
                                          id: 'Image-c718d3af-9370-498d-8f22-7e3f35c614a0',
                                          src: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80',
                                          alt: 'Lobster Thermidor',
                                          width: {
                                            mobile: '100%',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: '100%',
                                          },
                                          objectFit: 'cover',
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          display: 'block',
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-dc3f9260-7752-430a-ad8f-ef8cd0303594',
                                                tag: 'p',
                                                text: 'Seasonal',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 12,
                                                  tablet: 12,
                                                  desktop: 12,
                                                },
                                                fontWeight: '600',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1,
                                                  desktop: 1,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'nowrap',
                                                textTransform: 'uppercase',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'primary',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-f6159dbb-6bbc-4d59-b0bc-cabe72cc7415',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'visible',
                                          background: {
                                            mode: 'custom',
                                            customHex: '#000000e6',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                            desktop: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'theme',
                                              customHex: '#000000',
                                              themeToken: 'primary',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 4,
                                            topRight: 4,
                                            bottomRight: 4,
                                            bottomLeft: 4,
                                          },
                                          customCSS: '',
                                          position: 'absolute',
                                          top: '14px',
                                          right: '14px',
                                        },
                                      },
                                    ],
                                    id: 'Block-2b8a4650-f7ae-4ea7-8583-21a498837576',
                                    display: {
                                      mobile: 'flex',
                                      tablet: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: '220px',
                                      tablet: '220px',
                                      desktop: '250px',
                                    },
                                    overflow: 'hidden',
                                    background: {
                                      mode: 'theme',
                                      customHex: '#ffffff',
                                      themeToken: 'background',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    position: 'relative',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-4f48a7ab-cce7-4c8f-96c7-0881ff5b468b',
                                          text: 'Lobster Thermidor',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 20,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 6,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-5e849937-080f-4878-a46d-c58574d34323',
                                          tag: 'div',
                                          text: 'Classic French preparation with cognac cream sauce and fresh herbs.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            tablet: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-1b14df6a-457d-4ad5-9c5f-5ba6c41eb63c',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#d4a017',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            tablet: 9,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-56145ffe-822d-4fc7-bd0d-4e5d2a25cb7c',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'column',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-ad68bc0f-bfbc-4a21-8104-c26650c5308b',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                        ],
                        id: 'Grid-542203cd-f970-40b2-9ff6-910a4de8aef3',
                        columns: {
                          mobile: 1,
                          tablet: 2,
                          desktop: 3,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                          desktop: {
                            horizontal: 40,
                            vertical: 40,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'stretch',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                  ],
                  id: 'Container-b2d1d43f-7ede-47f7-9012-1313cc721add',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 120,
                right: 0,
                bottom: 120,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#0e0c09',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-acf9dea1-c6a1-4396-851b-8f032fffce2e',
            sectionId: 'section-menus',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-70950bea-c157-4054-8d71-f01b503814d5',
                        text: 'Why Choose Lumière',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 28,
                          tablet: 40,
                          desktop: 48,
                        },
                        fontWeight: '400',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'center',
                          desktop: 'center',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 16,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-8236bd72-ff05-419d-8147-024019fc3975',
                                    tag: 'p',
                                    text: 'From intimate table settings to beautifully plated dishes and warm evening lighting, Lumière offers a visual and sensory delight.',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 14,
                                      desktop: 14,
                                    },
                                    fontWeight: '500',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    textAlign: {
                                      mobile: 'center',
                                      desktop: 'center',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'none',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 8,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-ddd05612-dd15-46db-a1d5-6a496186c087',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: '450px',
                                desktop: '450px',
                                tablet: '460px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'visible',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        id: 'Block-51a3e2c0-a5c2-4761-92cf-1491efa27540',
                        display: {
                          mobile: 'block',
                          desktop: 'flex',
                          tablet: 'flex',
                        },
                        direction: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        gridColumns: 1,
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        position: 'static',
                        top: '',
                        right: '',
                        bottom: '',
                        left: '',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 40,
                            left: 0,
                          },
                          desktop: {
                            top: 0,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        children: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-a84b2305-3044-44d5-9a4b-71a7e9dd46e0',
                                    src: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-051c9b71-0df0-45f4-a643-e67f2d45766b',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-c7b2bfa6-838e-48af-baf5-47e0a50f4812',
                                    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-c98f7a79-e452-444a-ae9a-114d6230f30f',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-bfb2773f-f42e-4e7f-91b9-d99a92fa0ef8',
                                    src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-2462810e-f44b-448a-8e79-63f7a10d00de',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-5e166d55-bd8c-4040-9927-6a6a60c70747',
                                    src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-7c49cc1f-27f8-4780-98e2-18a95cbe35f2',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-a126f30b-cae2-470a-99a8-152ed519d58a',
                                    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-26f996f9-7424-4bf4-a4d3-e81d1d2df2c0',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-55977dcd-bb1c-434c-8f12-b4f353d5e994',
                                    src: 'https://images.unsplash.com/photo-1731576090765-3d1ced2ecc98?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-41f0a7db-be45-42e9-ab01-f5f368383dcb',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        id: 'Grid-7fbf167d-6ae7-4dc6-973f-6baeecf07616',
                        columns: {
                          mobile: 1,
                          tablet: 2,
                          desktop: 3,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'stretch',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                  ],
                  id: 'Container-7d1b199e-e2ae-4bce-914e-2c8eecca87a0',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 125,
                right: 0,
                bottom: 125,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#141108',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-7be7681b-f1c2-487f-a3f7-f9b0bf2708d0',
            sectionId: 'section-gallery',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-f55e1587-fc31-4b42-b5a1-ba7408dc1141',
                        text: 'Meet Our Head Chef',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 28,
                          tablet: 40,
                          desktop: 48,
                        },
                        fontWeight: '400',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'center',
                          desktop: 'center',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 16,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Spacer',
                            props: {
                              id: 'Spacer-f9a5744f-699c-415f-9010-169d881b2fdc',
                              mode: 'fixed',
                              height: {
                                mobile: 1,
                                tablet: 1,
                                desktop: 1,
                              },
                              width: {
                                mobile: 32,
                                desktop: 32,
                              },
                              background: {
                                mode: 'theme',
                                customHex: '#ffffff',
                                themeToken: 'primary',
                              },
                            },
                          },
                        ],
                        id: 'Block-ea8623af-dd55-4c1e-abc7-cbfa57b134f6',
                        display: 'flex',
                        direction: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        width: {
                          mobile: 0,
                        },
                        height: {
                          mobile: 0,
                        },
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                          desktop: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        children: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-a746d185-c96c-40ed-bfb8-f2ff41d4f62c',
                                    src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                      tablet: '300px',
                                      desktop: 'auto',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-a1e43542-3e69-4564-85c2-ccbf99f5fcab',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                                desktop: '400px',
                                tablet: '300px',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 20,
                                topRight: 20,
                                bottomRight: 20,
                                bottomLeft: 20,
                              },
                              customCSS: '& {margin: 0 auto !important; }',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-ff612c22-d171-4755-897e-c6f1f0d08b46',
                                    tag: 'p',
                                    text: 'Executive Chef',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 12,
                                      tablet: 16,
                                      desktop: 12,
                                    },
                                    fontWeight: '600',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: 2,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'uppercase',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'primary',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 0,
                                        right: 0,
                                        bottom: 8,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-45668e54-f675-4848-81a6-5d0675210c64',
                                    text: 'Jean-Luc Martin',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 40,
                                      tablet: 40,
                                      desktop: 56,
                                    },
                                    fontWeight: '600',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.2,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 6,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Spacer',
                                        props: {
                                          id: 'Spacer-a0beca29-261c-493a-9f72-5a67798b2af7',
                                          mode: 'fixed',
                                          height: {
                                            mobile: 1,
                                            tablet: 60,
                                            desktop: 1,
                                          },
                                          width: {
                                            mobile: 14,
                                          },
                                          background: {
                                            mode: 'theme',
                                            customHex: '#ffffff',
                                            themeToken: 'primary',
                                          },
                                          margin: {
                                            mobile: {
                                              top: 10,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-a87781c4-4f1e-4f09-aae4-6be3ad5a7c91',
                                          tag: 'div',
                                          text: 'Your te15+ Years of Culinary Excellencext here',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 13,
                                            tablet: 16,
                                            desktop: 14,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 1.5,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-77fdd379-a547-4227-8a12-7834d6b39616',
                                    display: {
                                      mobile: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 14,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    position: 'static',
                                    top: '',
                                    right: '',
                                    bottom: '',
                                    left: '',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 24,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                                {
                                  type: 'Quotation',
                                  props: {
                                    id: 'Quotation-5bb14113-3374-4180-974d-2d6e5e4a23ff',
                                    variant: 'simple',
                                    quote:
                                      '"Every dish I create is a conversation between tradition and imagination — a story told through flavor."\n',
                                    authorName: '',
                                    authorRole: '',
                                    authorImage: '',
                                    quoteFontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    quoteFontSize: {
                                      mobile: 20,
                                      tablet: 22,
                                      desktop: 24,
                                    },
                                    quoteFontWeight: '500',
                                    quoteLineHeight: {
                                      mobile: 1.6,
                                    },
                                    quoteColor: {
                                      mode: 'theme',
                                      customHex: '#d4a017',
                                      themeToken: 'primary',
                                    },
                                    quoteTextAlign: 'left',
                                    authorFontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'heading',
                                    },
                                    authorFontSize: {
                                      mobile: 14,
                                    },
                                    authorColor: {
                                      mode: 'theme',
                                      customHex: '#6b7280',
                                      themeToken: 'text',
                                    },
                                    accentColor: {
                                      mode: 'theme',
                                      customHex: '#0f766e',
                                      themeToken: 'primary',
                                    },
                                    iconSize: 40,
                                    barWidth: 4,
                                    barRadius: 2,
                                    avatarSize: 48,
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                      desktop: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 4,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#000000',
                                        themeToken: 'primary',
                                      },
                                    },
                                  },
                                },
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-7ec93b9e-a70f-4579-bef1-0c252f9eb255',
                                    tag: 'div',
                                    text: 'With international experience and a Michelin-star background, Chef Jean-Luc Martin brings artistry, precision, and innovation to every dish served at Lumière. His philosophy centers on honoring classical French technique while embracing the finest seasonal ingredients.',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 16,
                                      desktop: 18,
                                    },
                                    fontWeight: '400',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: -0.5,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'none',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 24,
                                        right: 0,
                                        bottom: 24,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 24,
                                        right: 0,
                                        bottom: 24,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-32caa847-1418-4f4c-baa9-b3cfd044df6e',
                                                tag: 'p',
                                                text: 'Michelin Star 2011',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 14,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-bbe60e60-4e2e-4271-9e5f-f3e7db592b93',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-cbb04c94-b7d9-4ac3-a02b-5196376031a8',
                                                tag: 'p',
                                                text: 'James Beard Nominee',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 14,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-dffd6374-67da-42cc-bac1-645f28d5309e',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-576f471e-fd3d-40d9-9dd7-617999e41a0d',
                                                tag: 'p',
                                                text: 'Best Chef Paris 2015',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 14,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-c452be62-c464-4fa2-b544-da98049d72f4',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-d6c34b5c-6a6f-47f3-b1f6-d8fc09e22a1c',
                                                tag: 'p',
                                                text: "Gold Bocuse d'Or",
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 13,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 6,
                                                    right: 10,
                                                    bottom: 6,
                                                    left: 10,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-c1740900-bbaa-4648-9493-239a40c8bc43',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                    ],
                                    id: 'Block-34758e18-d030-4c49-b196-032d0dbf60e0',
                                    display: {
                                      mobile: 'flex',
                                      desktop: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: 10,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    position: 'static',
                                    top: '',
                                    right: '',
                                    bottom: '',
                                    left: '',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-434631e1-9c09-4fea-b1a9-99352502e92c',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'visible',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 32,
                                  right: 0,
                                  bottom: 32,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        columns: {
                          mobile: 1,
                          tablet: 1,
                          desktop: 2,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                          tablet: {
                            horizontal: 0,
                            vertical: 0,
                          },
                          desktop: {
                            horizontal: 50,
                            vertical: 0,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'center',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                        id: 'Grid-5ebda2ca-eea1-4bfd-9abb-b3c3885bd368',
                      },
                    },
                  ],
                  id: 'Container-eb757600-591e-43f4-80c1-7e39fd01ad41',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#0e0c09',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-6092a85f-9973-4613-bedc-f6cec037758d',
          },
        },
        {
          type: 'Section',
          props: {
            content: [],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'theme',
              customHex: '#ffffff',
              themeToken: 'background',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-e3cd81c3-7c8a-41b9-b4c0-1a66e22c2dfe',
          },
        },
      ],
      zones: {},
    },
    updatedAt: 1777291097184,
  },
};

export function listTemplates(): Template[] {
  return Object.entries(TEMPLATES)
    .filter(([id]) => id !== 'blank')
    .map(([id, template]) => normalizeTemplate(id, template));
}

export function getTemplate(id: string): Template | undefined {
  const template = TEMPLATES[id];
  return template ? normalizeTemplate(id, template) : undefined;
}

function normalizeTemplate(id: string, template: TemplateEntry): Template {
  return {
    id: template.id ?? template.slug ?? id,
    name: template.name,
    description: template.description,
    url: template.url,
    data: template.data as PuckData,
  };
}

const object = {
  'ali-s-cafe': {
    slug: 'ali-s-cafe',
    name: "Ali's Cafe",
    templateId: 'blank',
    data: {
      root: {
        props: {
          theme: {
            primary: '#cd9c34',
            secondary: '#cd9c34',
            text: '#958e82',
            background: '#000000',
            headingFont: 'cormorant',
            bodyFont: 'jost',
          },
        },
      },
      content: [
        {
          type: 'Navbar',
          props: {
            actions: [
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-c0284db1-6208-4ce5-aa3e-9dc07eb2874d',
                  text: 'Reserve',
                  href: '#',
                  openInNewTab: false,
                  variant: 'solid',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                    tablet: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'custom',
                    customHex: '#111111',
                  },
                  backgroundColor: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'primary',
                  },
                  hoverColor: {
                    mode: 'custom',
                    customHex: '#1f2937',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 10,
                      right: 24,
                      bottom: 10,
                      left: 24,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'theme',
                      customHex: '#0f766e',
                      themeToken: 'primary',
                    },
                  },
                  borderRadius: {
                    topLeft: 6,
                    topRight: 6,
                    bottomRight: 6,
                    bottomLeft: 6,
                  },
                  display: 'inline-block',
                  textAlign: 'center',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
            ],
            links: [
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-337caccc-3edc-46ac-98ba-afb022187a24',
                  text: 'Home',
                  href: '#hero-featured-section',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-db18b2fc-614f-4028-98b0-458fc2f1a76b',
                  text: 'Menu',
                  href: '#section-menus',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-d79ac16c-ba5a-4865-a162-1140a36c34f6',
                  text: 'About',
                  href: '#',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-c48881c2-af8f-464b-9067-a3a529157ad8',
                  text: 'Gallery',
                  href: '#section-gallery',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-c5c677bd-22dd-4ca9-8f3b-a97c320125e1',
                  text: 'Booking',
                  href: '#',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-e85463da-2137-4173-bb2f-84f9f9ccb57a',
                  text: 'Contact',
                  href: '#',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#0f766e',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#1f2937',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
            ],
            brand: [
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-0532b52f-0c0c-4845-97d8-06e8855ae6e8',
                  text: 'L',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-9c315a03-029f-4e66-9cf0-deaa7ef67d02',
                  text: 'U',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-1ddefdc1-2b0d-43d1-a432-8e25cecd3208',
                  text: 'M',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-90787061-3760-4db7-be2b-5e1c300ec25c',
                  text: 'I',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-7801f439-bd22-4e55-b027-80388dd7efd5',
                  text: 'È',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'theme',
                    customHex: '#ffffff',
                    themeToken: 'primary',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-d75b1f7c-1212-4ff6-84bc-04e1d7a9e158',
                  text: 'R',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-60cbea11-66e1-4455-9ca4-4b9f38ad3583',
                  text: 'E',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 20,
                    desktop: 24,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
            ],
            background: {
              mode: 'theme',
              customHex: '#ffffff',
              themeToken: 'background',
            },
            padding: {
              mobile: {
                top: 12,
                right: 16,
                bottom: 12,
                left: 16,
              },
              tablet: {
                top: 16,
                right: 24,
                bottom: 16,
                left: 24,
              },
              desktop: {
                top: 16,
                right: 0,
                bottom: 16,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            borderRadius: {
              topLeft: 0,
              topRight: 0,
              bottomRight: 0,
              bottomLeft: 0,
            },
            position: 'fixed',
            fixedSide: 'top',
            zIndex: 50,
            customCSS:
              'background: linear-gradient(to bottom, oklch(5% 0.02 82 / 0.95), transparent) !important; backdrop-filter: blur(12px) !important;\n-webkit-backdrop-filter: blur(12px);\n\n    background: linear-gradient(to bottom, oklch(5% 0.02 82 / 0.77), rgba(0, 0, 0, 0.5)) !important;\n    border-bottom: 1px solid oklch(30% 0.04 82) !important;',
            id: 'Navbar-69ea7041-b883-4fc2-b093-60f6f62ac793',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Spacer',
                                  props: {
                                    id: 'Spacer-5cf7e19b-1eb7-4d8a-a6ca-f48f0bcd7c12',
                                    mode: 'fixed',
                                    height: {
                                      mobile: 1,
                                      tablet: 1,
                                      desktop: 1,
                                    },
                                    width: {
                                      mobile: 32,
                                      desktop: 40,
                                      tablet: 32,
                                    },
                                    background: {
                                      mode: 'theme',
                                      customHex: '#000000',
                                      themeToken: 'primary',
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-0fe8e170-4075-4bd9-b09c-0b8cf630456c',
                                    text: 'Fine Dining Experience',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 14,
                                      desktop: 14,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                      desktop: 2,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'uppercase',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'secondary',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      tablet: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-8d20a6b3-cf6d-4485-b158-c3efa2d0a05d',
                              display: 'flex',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              gap: 12,
                              width: {
                                mobile: 0,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 20,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 20,
                                  left: 0,
                                },
                                tablet: {
                                  top: 0,
                                  right: 0,
                                  bottom: 20,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-6b413a9b-d113-4e47-b0c0-c3cc99929a6f',
                                    text: 'Experience ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-4bcf0426-a907-403a-88da-ff6b2d889764',
                                    text: 'Fine ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#e8c992',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    fontStyle: 'italic',
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-39a1d7f3-2389-40c1-9e51-a36c03360056',
                                    text: 'Dining ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#e8c992',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    fontStyle: 'italic',
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-e2b05c69-8e94-4974-b547-037f45283e0e',
                                    text: 'Like ',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-b957a278-7785-400e-9cb5-1eff47b199f8',
                                    text: 'Never Before',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 32,
                                      tablet: 54,
                                      desktop: 70,
                                    },
                                    fontWeight: '400',
                                    lineHeight: {
                                      mobile: 1.2,
                                      desktop: 1.1,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 3,
                                        right: 3,
                                        bottom: 3,
                                        left: 3,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-8777bf21-6d8f-4c25-aa2c-0f31f0efa062',
                              display: 'flex',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              gap: 0,
                              width: {
                                mobile: 300,
                                desktop: 640,
                                tablet: 375,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 24,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 24,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              flexWrap: 'wrap',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-ea131c96-9afe-4a33-a03a-bab71de5f918',
                                    tag: 'p',
                                    text: 'A refined culinary journey where exquisite flavors, elegant ambiance, and exceptional service come together.',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 16,
                                      tablet: 16,
                                      desktop: 16,
                                    },
                                    fontWeight: '400',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'none',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-eecda462-65b4-4793-bc25-1d95d4362c68',
                              display: 'block',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              width: {
                                mobile: 0,
                                desktop: 470,
                                tablet: 400,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 24,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 40,
                                  left: 0,
                                },
                                tablet: {
                                  top: 0,
                                  right: 0,
                                  bottom: 40,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-d7bd3fba-0edd-4189-b45e-fb0110492a2e',
                                    text: 'Reserve Your Table',
                                    href: '#',
                                    openInNewTab: false,
                                    variant: 'solid',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      desktop: 14,
                                      tablet: 14,
                                    },
                                    fontWeight: '400',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#000000',
                                    },
                                    backgroundColor: {
                                      mode: 'theme',
                                      customHex: '#0f766e',
                                      themeToken: 'primary',
                                    },
                                    hoverColor: {
                                      mode: 'custom',
                                      customHex: '#00000099',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 8,
                                        right: 12,
                                        bottom: 8,
                                        left: 12,
                                      },
                                      desktop: {
                                        top: 12,
                                        right: 20,
                                        bottom: 12,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#0f766e',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'left',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                  },
                                },
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-050fcdff-aae5-4591-a438-b2bf1a2ceb3d',
                                    text: 'View Menu',
                                    href: '#section-menu',
                                    openInNewTab: false,
                                    variant: 'outline',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      desktop: 14,
                                      tablet: 14,
                                    },
                                    fontWeight: '400',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    hoverColor: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 8,
                                        right: 12,
                                        bottom: 8,
                                        left: 12,
                                      },
                                      desktop: {
                                        top: 12,
                                        right: 20,
                                        bottom: 12,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 1,
                                        right: 1,
                                        bottom: 1,
                                        left: 1,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#0f766e',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'left',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                  },
                                },
                              ],
                              id: 'Block-32efd28e-28cc-4d75-b307-563a5264bcc2',
                              display: 'flex',
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 16,
                              width: {
                                mobile: 0,
                              },
                              height: {
                                mobile: 0,
                              },
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                        ],
                        id: 'Block-311cd1d7-14b9-4f07-a412-b5f7aebeed1b',
                        display: 'block',
                        direction: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        gap: 0,
                        width: {
                          mobile: 0,
                          desktop: 0,
                          tablet: 0,
                        },
                        height: {
                          mobile: 0,
                        },
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 150,
                            right: 0,
                            bottom: 150,
                            left: 0,
                          },
                          desktop: {
                            top: 300,
                            right: 0,
                            bottom: 230,
                            left: 100,
                          },
                          tablet: {
                            top: 150,
                            right: 0,
                            bottom: 80,
                            left: 65,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                  ],
                  id: 'Container-a878b5e6-d930-4293-9771-268118f8ddef',
                  width: 'contained',
                },
              },
            ],
            width: 'full',
            padding: {
              mobile: {
                top: 80,
                right: 16,
                bottom: 80,
                left: 16,
              },
              tablet: {
                top: 80,
                right: 16,
                bottom: 80,
                left: 16,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'theme',
              customHex: '#ffffff',
              themeToken: 'background',
            },
            backgroundImage: {
              enabled: true,
              src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: true,
              color: '#000000b3',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-d773d610-0151-4b53-b59c-69df1a067df2',
            sectionId: 'hero-featured-section',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-04d945d6-b455-41a6-be44-498286ad5ade',
                        text: 'Why Choose Lumière',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 28,
                          tablet: 40,
                          desktop: 48,
                        },
                        fontWeight: '400',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'center',
                          desktop: 'center',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 16,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Spacer',
                            props: {
                              id: 'Spacer-3f48a877-15e0-41f7-8151-e9bc1e96ec3f',
                              mode: 'fixed',
                              height: {
                                mobile: 1,
                                tablet: 1,
                                desktop: 1,
                              },
                              width: {
                                mobile: 32,
                                desktop: 32,
                              },
                              background: {
                                mode: 'theme',
                                customHex: '#ffffff',
                                themeToken: 'primary',
                              },
                            },
                          },
                        ],
                        id: 'Block-27384abd-63af-4b5a-9fde-c813e591f41b',
                        display: 'flex',
                        direction: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        width: {
                          mobile: 0,
                        },
                        height: {
                          mobile: 0,
                        },
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                          desktop: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Grid',
                            props: {
                              children: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-73b3a4cf-e999-4a26-94c2-0095e89fcaef',
                                    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80',
                                    alt: 'Fine-Dining Inspired Cuisine',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-ded6c202-e915-4c84-a118-4d7641f8db05',
                                          tag: 'div',
                                          text: 'Culinary Excellence',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            tablet: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                            desktop: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-31cff159-c5f5-44cd-8171-d2017c9fed85',
                                          text: 'Fine-Dining Inspired Cuisine',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-58f2c7b2-04e4-4755-83c5-c5d259a5bed6',
                                                tag: 'p',
                                                text: 'Crafted with premium ingredients and refined culinary techniques, each dish tells a story of passion and precision.',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 16,
                                                  tablet: 16,
                                                  desktop: 16,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 8,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-9c0b0fbb-814b-4668-8a56-02087144e2fe',
                                          display: 'block',
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          width: {
                                            mobile: 0,
                                            desktop: 320,
                                          },
                                          height: {
                                            mobile: 0,
                                          },
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#000000',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-c38b31b3-34ba-4049-b3a6-64e628b618cf',
                                    display: 'flex',
                                    direction: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'flex-start',
                                    flexWrap: 'nowrap',
                                    gap: 12,
                                    width: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    height: {
                                      mobile: 0,
                                    },
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 16,
                                        bottom: 24,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 44,
                                        right: 40,
                                        bottom: 44,
                                        left: 40,
                                      },
                                      tablet: {
                                        top: 30,
                                        right: 20,
                                        bottom: 30,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Grid-e704fb35-c8d3-4d28-9574-eef0a68cbfbd',
                              columns: {
                                mobile: 1,
                                tablet: 2,
                                desktop: 2,
                              },
                              gap: {
                                mobile: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                                desktop: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                              },
                              autoRows: {
                                mobile: 'auto',
                              },
                              alignItems: 'stretch',
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                                desktop: '1100px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: '#181410',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Grid',
                            props: {
                              children: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-d3d47fdd-ad2f-4f59-bd15-2558a34b1841',
                                          tag: 'div',
                                          text: 'ATMOSPHERE',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            tablet: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                            desktop: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-9f1813a4-6894-4f3f-820b-0415fe56bdef',
                                          text: 'Elegant Ambiance',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-9f2c27f4-fdc5-4159-8d32-e51366c98706',
                                                tag: 'p',
                                                text: 'A warm, luxurious setting designed for memorable evenings. Where every detail creates an atmosphere of refined beauty.',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 16,
                                                  tablet: 16,
                                                  desktop: 16,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 8,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-8dbab104-822e-414d-9936-ed6b5eb57d3f',
                                          display: 'block',
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          width: {
                                            mobile: 0,
                                            desktop: '',
                                          },
                                          height: {
                                            mobile: 0,
                                          },
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#000000',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                            desktop: '340px',
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-b3f3f390-33a0-4867-af6d-a5cca653d4c7',
                                    display: 'flex',
                                    direction: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'flex-start',
                                    flexWrap: 'nowrap',
                                    gap: 12,
                                    width: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    height: {
                                      mobile: 0,
                                    },
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 16,
                                        bottom: 24,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 44,
                                        right: 40,
                                        bottom: 44,
                                        left: 40,
                                      },
                                      tablet: {
                                        top: 30,
                                        right: 20,
                                        bottom: 30,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-0fec26be-8963-45da-89bc-7f77fa937703',
                                    src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=700&q=80',
                                    alt: 'Fine-Dining Inspired Cuisine',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                  },
                                },
                              ],
                              id: 'Grid-84b4ddaa-a0f4-4227-89d1-4b568e3ca1b8',
                              columns: {
                                mobile: 1,
                                tablet: 2,
                                desktop: 2,
                              },
                              gap: {
                                mobile: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                                desktop: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                              },
                              autoRows: {
                                mobile: 'auto',
                              },
                              alignItems: 'stretch',
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                                desktop: '1100px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: '#181410',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Grid',
                            props: {
                              children: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-1c4015d5-09cc-4e04-9310-1b0837d90ddb',
                                    src: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=700&q=80',
                                    alt: 'Signature Mocktails & Beverages',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-1650c7fa-7611-4384-871f-b0ba5cbdd514',
                                          tag: 'div',
                                          text: 'BEVERAGES',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            tablet: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                            desktop: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-1c8008eb-4892-43b4-9fc1-40980752d8a4',
                                          text: 'Signature Mocktails & Beverages',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-83375aaa-e2c2-4bc3-b21b-c7eeb08f86cf',
                                                tag: 'p',
                                                text: 'Handcrafted non-alcoholic mocktails and premium refreshments, paired perfectly with every course.',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 16,
                                                  tablet: 16,
                                                  desktop: 16,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 8,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-34b97b0a-301f-4e59-9c3b-2596ff730ad2',
                                          display: 'block',
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          width: {
                                            mobile: 0,
                                            desktop: 320,
                                          },
                                          height: {
                                            mobile: 0,
                                          },
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#000000',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-a3d132ae-d461-4209-8117-8f4bec0b9e0d',
                                    display: 'flex',
                                    direction: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'flex-start',
                                    flexWrap: 'nowrap',
                                    gap: 12,
                                    width: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    height: {
                                      mobile: 0,
                                    },
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 16,
                                        bottom: 24,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 44,
                                        right: 40,
                                        bottom: 44,
                                        left: 40,
                                      },
                                      tablet: {
                                        top: 10,
                                        right: 20,
                                        bottom: 10,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Grid-78101c7b-f72c-4d6c-8618-9045ea3e41b9',
                              columns: {
                                mobile: 1,
                                tablet: 2,
                                desktop: 2,
                              },
                              gap: {
                                mobile: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                                desktop: {
                                  horizontal: 0,
                                  vertical: 0,
                                },
                              },
                              autoRows: {
                                mobile: 'auto',
                              },
                              alignItems: 'stretch',
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                                desktop: '1100px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: '#181410',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                        ],
                        id: 'Block-17007463-51a6-4cec-84be-6ad8701089b2',
                        display: 'flex',
                        direction: 'column',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 40,
                        gridColumns: 1,
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [],
                        id: 'Block-ccf00d9f-61d6-4f56-bb64-96bd1db510d7',
                        display: 'flex',
                        direction: 'column',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        gridColumns: 1,
                        width: {
                          mobile: 0,
                          desktop: 0,
                        },
                        maxWidth: {
                          mobile: 0,
                        },
                        height: {
                          mobile: 0,
                          desktop: 0,
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                  ],
                  id: 'Container-88d6fb90-fe78-4cf4-b666-711d342c21c9',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 80,
                right: 0,
                bottom: 80,
                left: 0,
              },
              tablet: {
                top: 80,
                right: 16,
                bottom: 80,
                left: 16,
              },
              desktop: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#141108',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-c5c9d2e5-fe7f-4f74-967d-e2b07d1aa834',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-b27899fa-0c77-4883-a099-a1aff68f5797',
                                    text: 'Our Signature Creations',
                                    level: 'h2',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 26,
                                      tablet: 40,
                                      desktop: 40,
                                    },
                                    fontWeight: '500',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.2,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                      desktop: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-682539c4-82da-440a-a982-b85882ac4971',
                                    text: 'Explore Full Menu',
                                    href: '',
                                    openInNewTab: false,
                                    variant: 'text',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 12,
                                      desktop: 12,
                                    },
                                    fontWeight: '500',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#0f766e',
                                      themeToken: 'primary',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    hoverColor: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 8,
                                        right: 16,
                                        bottom: 8,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 4,
                                        right: 6,
                                        bottom: 4,
                                        left: 6,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#0f766e',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'center',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                    arrow: 'right',
                                    arrowSize: 14,
                                  },
                                },
                              ],
                              id: 'Block-3f16696d-e960-452e-bc95-3a170336ee82',
                              display: {
                                mobile: 'block',
                                tablet: 'flex',
                              },
                              direction: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'visible',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 40,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        id: 'Block-30115303-74a0-473b-b483-6fc66a57ce8c',
                        display: {
                          mobile: 'block',
                        },
                        direction: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        gridColumns: 1,
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        children: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Image',
                                        props: {
                                          id: 'Image-0044ac39-ada1-420a-8381-ac87e71f0755',
                                          src: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
                                          alt: 'Truffle Mushroom Risotto',
                                          width: {
                                            mobile: '100%',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: '100%',
                                          },
                                          objectFit: 'cover',
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          display: 'block',
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-52c9df92-659e-42b7-bc34-31a9edf90891',
                                                tag: 'p',
                                                text: "Chef's Pick",
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 12,
                                                  tablet: 12,
                                                  desktop: 12,
                                                },
                                                fontWeight: '600',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1,
                                                  desktop: 1,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'nowrap',
                                                textTransform: 'uppercase',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'primary',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-98cd96cc-8bde-4903-ac69-788c66ad385c',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'visible',
                                          background: {
                                            mode: 'custom',
                                            customHex: '#000000e6',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                            desktop: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'theme',
                                              customHex: '#000000',
                                              themeToken: 'primary',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 4,
                                            topRight: 4,
                                            bottomRight: 4,
                                            bottomLeft: 4,
                                          },
                                          customCSS: '',
                                          position: 'absolute',
                                          top: '14px',
                                          right: '14px',
                                        },
                                      },
                                    ],
                                    id: 'Block-a22ef67f-d2c9-4925-9288-a180d847f72e',
                                    display: {
                                      mobile: 'flex',
                                      tablet: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: '220px',
                                      tablet: '220px',
                                      desktop: '250px',
                                    },
                                    overflow: 'hidden',
                                    background: {
                                      mode: 'theme',
                                      customHex: '#ffffff',
                                      themeToken: 'background',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    position: 'relative',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-b58bde51-2126-4147-8515-8e1321300af8',
                                          text: 'Truffle Mushroom Risotto',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 20,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 6,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-41c111c0-0e17-4a34-a56b-bcb2c55bb076',
                                          tag: 'div',
                                          text: 'Creamy arborio rice infused with black truffle and roasted seasonal vegetables.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            tablet: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-5a4a85bb-c576-46bf-91e8-f07455e954a1',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#d4a017',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            tablet: 9,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-cc1b3c02-8d6f-4afe-9e3c-e9b2b5b1fe96',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'column',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-dd4bae85-8274-46c3-a3fb-c612c81c6b7f',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Image',
                                        props: {
                                          id: 'Image-91ab761f-af60-486f-8dbf-59428abad734',
                                          src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
                                          alt: 'Herb-Crusted Lamb Rack',
                                          width: {
                                            mobile: '100%',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: '100%',
                                          },
                                          objectFit: 'cover',
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          display: 'block',
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-39427afc-9d06-4dbf-a4eb-9f15c0c4cb32',
                                                tag: 'p',
                                                text: 'Signature',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 12,
                                                  tablet: 12,
                                                  desktop: 12,
                                                },
                                                fontWeight: '600',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1,
                                                  desktop: 1,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'nowrap',
                                                textTransform: 'uppercase',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'primary',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-3e4ad179-598b-49fd-8a68-a38aee4bdc7c',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'visible',
                                          background: {
                                            mode: 'custom',
                                            customHex: '#000000e6',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                            desktop: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'theme',
                                              customHex: '#000000',
                                              themeToken: 'primary',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 4,
                                            topRight: 4,
                                            bottomRight: 4,
                                            bottomLeft: 4,
                                          },
                                          customCSS: '',
                                          position: 'absolute',
                                          top: '14px',
                                          right: '14px',
                                        },
                                      },
                                    ],
                                    id: 'Block-68c2d13b-fdb0-40da-8747-e4c7e72c79a7',
                                    display: {
                                      mobile: 'flex',
                                      tablet: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: '220px',
                                      tablet: '220px',
                                      desktop: '250px',
                                    },
                                    overflow: 'hidden',
                                    background: {
                                      mode: 'theme',
                                      customHex: '#ffffff',
                                      themeToken: 'background',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    position: 'relative',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-e47aaf4d-8818-4928-8615-ab84738c549d',
                                          text: 'Herb-Crusted Lamb Rack',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 20,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 6,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-b58b13c2-1e79-4dca-ab70-750677be07ba',
                                          tag: 'div',
                                          text: 'Perfectly roasted lamb served with mint jus and glazed root vegetables.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            tablet: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-4e520696-7d38-484c-a743-9d942355b946',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#d4a017',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            tablet: 9,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-3d45d96b-03cf-4acb-b890-496c96c7c424',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'column',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-444858cf-923b-4d11-b269-5b2118e1ca58',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Image',
                                        props: {
                                          id: 'Image-c718d3af-9370-498d-8f22-7e3f35c614a0',
                                          src: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80',
                                          alt: 'Lobster Thermidor',
                                          width: {
                                            mobile: '100%',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: '100%',
                                          },
                                          objectFit: 'cover',
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                          display: 'block',
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-dc3f9260-7752-430a-ad8f-ef8cd0303594',
                                                tag: 'p',
                                                text: 'Seasonal',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 12,
                                                  tablet: 12,
                                                  desktop: 12,
                                                },
                                                fontWeight: '600',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1,
                                                  desktop: 1,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                },
                                                whiteSpace: 'nowrap',
                                                textTransform: 'uppercase',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'primary',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-f6159dbb-6bbc-4d59-b0bc-cabe72cc7415',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'visible',
                                          background: {
                                            mode: 'custom',
                                            customHex: '#000000e6',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                            desktop: {
                                              top: 7,
                                              right: 4,
                                              bottom: 6,
                                              left: 4,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'theme',
                                              customHex: '#000000',
                                              themeToken: 'primary',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 4,
                                            topRight: 4,
                                            bottomRight: 4,
                                            bottomLeft: 4,
                                          },
                                          customCSS: '',
                                          position: 'absolute',
                                          top: '14px',
                                          right: '14px',
                                        },
                                      },
                                    ],
                                    id: 'Block-2b8a4650-f7ae-4ea7-8583-21a498837576',
                                    display: {
                                      mobile: 'flex',
                                      tablet: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: '220px',
                                      tablet: '220px',
                                      desktop: '250px',
                                    },
                                    overflow: 'hidden',
                                    background: {
                                      mode: 'theme',
                                      customHex: '#ffffff',
                                      themeToken: 'background',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    position: 'relative',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-4f48a7ab-cce7-4c8f-96c7-0881ff5b468b',
                                          text: 'Lobster Thermidor',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 20,
                                            tablet: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 6,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-5e849937-080f-4878-a46d-c58574d34323',
                                          tag: 'div',
                                          text: 'Classic French preparation with cognac cream sauce and fresh herbs.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            tablet: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-1b14df6a-457d-4ad5-9c5f-5ba6c41eb63c',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#d4a017',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            tablet: 9,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-56145ffe-822d-4fc7-bd0d-4e5d2a25cb7c',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'column',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-ad68bc0f-bfbc-4a21-8104-c26650c5308b',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover {\n  border: 1px solid oklch(55% 0.10 82) !important;\n}',
                            },
                          },
                        ],
                        id: 'Grid-542203cd-f970-40b2-9ff6-910a4de8aef3',
                        columns: {
                          mobile: 1,
                          tablet: 2,
                          desktop: 3,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                          desktop: {
                            horizontal: 40,
                            vertical: 40,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'stretch',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                  ],
                  id: 'Container-b2d1d43f-7ede-47f7-9012-1313cc721add',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 120,
                right: 0,
                bottom: 120,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#0e0c09',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-acf9dea1-c6a1-4396-851b-8f032fffce2e',
            sectionId: 'section-menus',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-70950bea-c157-4054-8d71-f01b503814d5',
                        text: 'Why Choose Lumière',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 28,
                          tablet: 40,
                          desktop: 48,
                        },
                        fontWeight: '400',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'center',
                          desktop: 'center',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 16,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-8236bd72-ff05-419d-8147-024019fc3975',
                                    tag: 'p',
                                    text: 'From intimate table settings to beautifully plated dishes and warm evening lighting, Lumière offers a visual and sensory delight.',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 14,
                                      desktop: 14,
                                    },
                                    fontWeight: '500',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    textAlign: {
                                      mobile: 'center',
                                      desktop: 'center',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'none',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 8,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                              ],
                              id: 'Block-ddd05612-dd15-46db-a1d5-6a496186c087',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: '450px',
                                desktop: '450px',
                                tablet: '460px',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'visible',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                desktop: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        id: 'Block-51a3e2c0-a5c2-4761-92cf-1491efa27540',
                        display: {
                          mobile: 'block',
                          desktop: 'flex',
                          tablet: 'flex',
                        },
                        direction: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        gridColumns: 1,
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        position: 'static',
                        top: '',
                        right: '',
                        bottom: '',
                        left: '',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 40,
                            left: 0,
                          },
                          desktop: {
                            top: 0,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        children: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-a84b2305-3044-44d5-9a4b-71a7e9dd46e0',
                                    src: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-051c9b71-0df0-45f4-a643-e67f2d45766b',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-c7b2bfa6-838e-48af-baf5-47e0a50f4812',
                                    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-c98f7a79-e452-444a-ae9a-114d6230f30f',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-bfb2773f-f42e-4e7f-91b9-d99a92fa0ef8',
                                    src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-2462810e-f44b-448a-8e79-63f7a10d00de',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-5e166d55-bd8c-4040-9927-6a6a60c70747',
                                    src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-7c49cc1f-27f8-4780-98e2-18a95cbe35f2',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-a126f30b-cae2-470a-99a8-152ed519d58a',
                                    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-26f996f9-7424-4bf4-a4d3-e81d1d2df2c0',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-55977dcd-bb1c-434c-8f12-b4f353d5e994',
                                    src: 'https://images.unsplash.com/photo-1731576090765-3d1ced2ecc98?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease;\n&:hover {transform: scale(1.04);\n    filter: grayscale(0%);}',
                                  },
                                },
                              ],
                              id: 'Block-41f0a7db-be45-42e9-ab01-f5f368383dcb',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        id: 'Grid-7fbf167d-6ae7-4dc6-973f-6baeecf07616',
                        columns: {
                          mobile: 1,
                          tablet: 2,
                          desktop: 3,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'stretch',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                      },
                    },
                  ],
                  id: 'Container-7d1b199e-e2ae-4bce-914e-2c8eecca87a0',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 125,
                right: 0,
                bottom: 125,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#141108',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-7be7681b-f1c2-487f-a3f7-f9b0bf2708d0',
            sectionId: 'section-gallery',
          },
        },
        {
          type: 'Section',
          props: {
            content: [
              {
                type: 'Container',
                props: {
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-f55e1587-fc31-4b42-b5a1-ba7408dc1141',
                        text: 'Meet Our Head Chef',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 28,
                          tablet: 40,
                          desktop: 48,
                        },
                        fontWeight: '400',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'center',
                          desktop: 'center',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 16,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Block',
                      props: {
                        content: [
                          {
                            type: 'Spacer',
                            props: {
                              id: 'Spacer-f9a5744f-699c-415f-9010-169d881b2fdc',
                              mode: 'fixed',
                              height: {
                                mobile: 1,
                                tablet: 1,
                                desktop: 1,
                              },
                              width: {
                                mobile: 32,
                                desktop: 32,
                              },
                              background: {
                                mode: 'theme',
                                customHex: '#ffffff',
                                themeToken: 'primary',
                              },
                            },
                          },
                        ],
                        id: 'Block-ea8623af-dd55-4c1e-abc7-cbfa57b134f6',
                        display: 'flex',
                        direction: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        width: {
                          mobile: 0,
                        },
                        height: {
                          mobile: 0,
                        },
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                          desktop: {
                            top: 16,
                            right: 0,
                            bottom: 56,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        children: [
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-a746d185-c96c-40ed-bfb8-f2ff41d4f62c',
                                    src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                      tablet: '300px',
                                      desktop: 'auto',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-a1e43542-3e69-4564-85c2-ccbf99f5fcab',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                                desktop: '400px',
                                tablet: '300px',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 20,
                                topRight: 20,
                                bottomRight: 20,
                                bottomLeft: 20,
                              },
                              customCSS: '& {margin: 0 auto !important; }',
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              content: [
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-ff612c22-d171-4755-897e-c6f1f0d08b46',
                                    tag: 'p',
                                    text: 'Executive Chef',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 12,
                                      tablet: 16,
                                      desktop: 12,
                                    },
                                    fontWeight: '600',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: 2,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'uppercase',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'primary',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 16,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 0,
                                        right: 0,
                                        bottom: 8,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Heading',
                                  props: {
                                    id: 'Heading-45668e54-f675-4848-81a6-5d0675210c64',
                                    text: 'Jean-Luc Martin',
                                    level: 'h4',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    fontSize: {
                                      mobile: 40,
                                      tablet: 40,
                                      desktop: 56,
                                    },
                                    fontWeight: '600',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.2,
                                    },
                                    letterSpacing: {
                                      mobile: 0,
                                    },
                                    whiteSpace: 'normal',
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    textTransform: 'none',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 6,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Spacer',
                                        props: {
                                          id: 'Spacer-a0beca29-261c-493a-9f72-5a67798b2af7',
                                          mode: 'fixed',
                                          height: {
                                            mobile: 1,
                                            tablet: 60,
                                            desktop: 1,
                                          },
                                          width: {
                                            mobile: 14,
                                          },
                                          background: {
                                            mode: 'theme',
                                            customHex: '#ffffff',
                                            themeToken: 'primary',
                                          },
                                          margin: {
                                            mobile: {
                                              top: 10,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-a87781c4-4f1e-4f09-aae4-6be3ad5a7c91',
                                          tag: 'div',
                                          text: 'Your te15+ Years of Culinary Excellencext here',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 13,
                                            tablet: 16,
                                            desktop: 14,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 1.5,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#1f2937',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                    ],
                                    id: 'Block-77fdd379-a547-4227-8a12-7834d6b39616',
                                    display: {
                                      mobile: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 14,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    position: 'static',
                                    top: '',
                                    right: '',
                                    bottom: '',
                                    left: '',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 24,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                                {
                                  type: 'Quotation',
                                  props: {
                                    id: 'Quotation-5bb14113-3374-4180-974d-2d6e5e4a23ff',
                                    variant: 'simple',
                                    quote:
                                      '"Every dish I create is a conversation between tradition and imagination — a story told through flavor."\n',
                                    authorName: '',
                                    authorRole: '',
                                    authorImage: '',
                                    quoteFontFamily: {
                                      mode: 'theme',
                                      customId: 'cormorant',
                                      themeToken: 'heading',
                                    },
                                    quoteFontSize: {
                                      mobile: 20,
                                      tablet: 22,
                                      desktop: 24,
                                    },
                                    quoteFontWeight: '500',
                                    quoteLineHeight: {
                                      mobile: 1.6,
                                    },
                                    quoteColor: {
                                      mode: 'theme',
                                      customHex: '#d4a017',
                                      themeToken: 'primary',
                                    },
                                    quoteTextAlign: 'left',
                                    authorFontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'heading',
                                    },
                                    authorFontSize: {
                                      mobile: 14,
                                    },
                                    authorColor: {
                                      mode: 'theme',
                                      customHex: '#6b7280',
                                      themeToken: 'text',
                                    },
                                    accentColor: {
                                      mode: 'theme',
                                      customHex: '#0f766e',
                                      themeToken: 'primary',
                                    },
                                    iconSize: 40,
                                    barWidth: 4,
                                    barRadius: 2,
                                    avatarSize: 48,
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                      desktop: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 4,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#000000',
                                        themeToken: 'primary',
                                      },
                                    },
                                  },
                                },
                                {
                                  type: 'Text',
                                  props: {
                                    id: 'Text-7ec93b9e-a70f-4579-bef1-0c252f9eb255',
                                    tag: 'div',
                                    text: 'With international experience and a Michelin-star background, Chef Jean-Luc Martin brings artistry, precision, and innovation to every dish served at Lumière. His philosophy centers on honoring classical French technique while embracing the finest seasonal ingredients.',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 16,
                                      desktop: 18,
                                    },
                                    fontWeight: '400',
                                    fontStyle: 'normal',
                                    lineHeight: {
                                      mobile: 1.6,
                                    },
                                    letterSpacing: {
                                      mobile: -0.5,
                                    },
                                    textAlign: {
                                      mobile: 'left',
                                    },
                                    whiteSpace: 'normal',
                                    textTransform: 'none',
                                    color: {
                                      mode: 'theme',
                                      customHex: '#1f2937',
                                      themeToken: 'text',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    display: 'block',
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 24,
                                        right: 0,
                                        bottom: 24,
                                        left: 0,
                                      },
                                      desktop: {
                                        top: 24,
                                        right: 0,
                                        bottom: 24,
                                        left: 0,
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    content: [
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-32caa847-1418-4f4c-baa9-b3cfd044df6e',
                                                tag: 'p',
                                                text: 'Michelin Star 2011',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 14,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-bbe60e60-4e2e-4271-9e5f-f3e7db592b93',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-cbb04c94-b7d9-4ac3-a02b-5196376031a8',
                                                tag: 'p',
                                                text: 'James Beard Nominee',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 14,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-dffd6374-67da-42cc-bac1-645f28d5309e',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-576f471e-fd3d-40d9-9dd7-617999e41a0d',
                                                tag: 'p',
                                                text: 'Best Chef Paris 2015',
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 14,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-c452be62-c464-4fa2-b544-da98049d72f4',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                      {
                                        type: 'Block',
                                        props: {
                                          content: [
                                            {
                                              type: 'Text',
                                              props: {
                                                id: 'Text-d6c34b5c-6a6f-47f3-b1f6-d8fc09e22a1c',
                                                tag: 'p',
                                                text: "Gold Bocuse d'Or",
                                                fontFamily: {
                                                  mode: 'theme',
                                                  customId: 'jost',
                                                  themeToken: 'body',
                                                },
                                                fontSize: {
                                                  mobile: 13,
                                                  tablet: 16,
                                                  desktop: 14,
                                                },
                                                fontWeight: '400',
                                                fontStyle: 'normal',
                                                lineHeight: {
                                                  mobile: 1.6,
                                                },
                                                letterSpacing: {
                                                  mobile: 0,
                                                },
                                                textAlign: {
                                                  mobile: 'left',
                                                  desktop: 'center',
                                                },
                                                whiteSpace: 'normal',
                                                textTransform: 'none',
                                                color: {
                                                  mode: 'theme',
                                                  customHex: '#1f2937',
                                                  themeToken: 'text',
                                                },
                                                backgroundColor: {
                                                  mode: 'custom',
                                                  customHex: 'transparent',
                                                },
                                                display: 'block',
                                                padding: {
                                                  mobile: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    left: 0,
                                                  },
                                                },
                                                margin: {
                                                  mobile: {
                                                    top: 6,
                                                    right: 10,
                                                    bottom: 6,
                                                    left: 10,
                                                  },
                                                  desktop: {
                                                    top: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    left: 0,
                                                  },
                                                },
                                                borderRadius: {
                                                  topLeft: 0,
                                                  topRight: 0,
                                                  bottomRight: 0,
                                                  bottomLeft: 0,
                                                },
                                              },
                                            },
                                          ],
                                          id: 'Block-c1740900-bbaa-4648-9493-239a40c8bc43',
                                          display: {
                                            mobile: 'block',
                                          },
                                          direction: 'row',
                                          justifyContent: 'flex-start',
                                          alignItems: 'center',
                                          flexWrap: 'nowrap',
                                          gap: 0,
                                          gridColumns: 1,
                                          width: {
                                            mobile: 'auto',
                                          },
                                          maxWidth: {
                                            mobile: 'none',
                                          },
                                          height: {
                                            mobile: 'auto',
                                          },
                                          overflow: 'hidden',
                                          position: 'static',
                                          top: '',
                                          right: '',
                                          bottom: '',
                                          left: '',
                                          background: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                            desktop: {
                                              top: 6,
                                              right: 10,
                                              bottom: 6,
                                              left: 10,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          border: {
                                            width: {
                                              top: 1,
                                              right: 1,
                                              bottom: 1,
                                              left: 1,
                                            },
                                            color: {
                                              mode: 'custom',
                                              customHex: '#382c15',
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 8,
                                            topRight: 8,
                                            bottomRight: 8,
                                            bottomLeft: 8,
                                          },
                                          customCSS:
                                            '&:hover {\nborder-color: #8f6b20 !important;\n   }\n&:hover p {color: #cd9c34 !important;}',
                                        },
                                      },
                                    ],
                                    id: 'Block-34758e18-d030-4c49-b196-032d0dbf60e0',
                                    display: {
                                      mobile: 'flex',
                                      desktop: 'flex',
                                    },
                                    direction: 'row',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: 10,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    position: 'static',
                                    top: '',
                                    right: '',
                                    bottom: '',
                                    left: '',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                  },
                                },
                              ],
                              id: 'Block-434631e1-9c09-4fea-b1a9-99352502e92c',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'visible',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 32,
                                  right: 0,
                                  bottom: 32,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              customCSS: '',
                            },
                          },
                        ],
                        columns: {
                          mobile: 1,
                          tablet: 1,
                          desktop: 2,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                          tablet: {
                            horizontal: 0,
                            vertical: 0,
                          },
                          desktop: {
                            horizontal: 50,
                            vertical: 0,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'center',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                        id: 'Grid-5ebda2ca-eea1-4bfd-9abb-b3c3885bd368',
                      },
                    },
                  ],
                  id: 'Container-eb757600-591e-43f4-80c1-7e39fd01ad41',
                  width: 'contained',
                },
              },
            ],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#0e0c09',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-6092a85f-9973-4613-bedc-f6cec037758d',
          },
        },
        {
          type: 'Section',
          props: {
            content: [],
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              tablet: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'theme',
              customHex: '#ffffff',
              themeToken: 'background',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            id: 'Section-e3cd81c3-7c8a-41b9-b4c0-1a66e22c2dfe',
          },
        },
      ],
      zones: {},
    },
    updatedAt: 1777291097184,
  },
  lumiere: {
    slug: 'lumiere',
    name: 'Lumière',
    description:
      'A polished dark fine-dining template with menu, gallery, and reservation sections.',
    templateId: 'lumiere',
    data: {
      root: {
        props: {
          theme: {
            primary: '#cd9c34',
            secondary: '#cd9c34',
            text: '#958e82',
            background: '#000000',
            headingFont: 'cormorant',
            bodyFont: 'jost',
          },
        },
      },
      content: [
        {
          type: 'Navbar',
          props: {
            id: 'Navbar-lumiere',
            position: 'fixed',
            fixedSide: 'top',
            zIndex: 50,
            background: {
              mode: 'theme',
              customHex: '#000000',
              themeToken: 'background',
            },
            padding: {
              mobile: {
                top: 12,
                right: 16,
                bottom: 12,
                left: 16,
              },
              tablet: {
                top: 16,
                right: 24,
                bottom: 16,
                left: 24,
              },
              desktop: {
                top: 16,
                right: 0,
                bottom: 16,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            borderRadius: {
              topLeft: 0,
              topRight: 0,
              bottomRight: 0,
              bottomLeft: 0,
            },
            customCSS:
              'background: linear-gradient(to bottom, oklch(5% 0.02 82 / 0.82), rgba(0,0,0,0.48)) !important; backdrop-filter: blur(12px) !important; border-bottom: 1px solid oklch(30% 0.04 82) !important;',
            brand: [
              {
                type: 'BrandHeading',
                props: {
                  id: 'BrandHeading-lumiere',
                  text: 'Lumière',
                  level: 'h3',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'cormorant',
                    themeToken: 'heading',
                  },
                  fontSize: {
                    mobile: 22,
                    desktop: 26,
                  },
                  fontWeight: '600',
                  lineHeight: {
                    mobile: 1.2,
                  },
                  letterSpacing: {
                    mobile: 0,
                  },
                  textAlign: {
                    mobile: 'left',
                  },
                  textTransform: 'uppercase',
                  color: {
                    mode: 'custom',
                    customHex: '#ffffff',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  display: 'block',
                  padding: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                },
              },
            ],
            links: [
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-ali-home',
                  text: 'Home',
                  href: '#hero',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#958e82',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#cd9c34',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-ali-menu',
                  text: 'Menu',
                  href: '#menu',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#958e82',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#cd9c34',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-ali-gallery',
                  text: 'Gallery',
                  href: '#gallery',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#958e82',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#cd9c34',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-ali-contact',
                  text: 'Contact',
                  href: '#contact',
                  openInNewTab: false,
                  variant: 'text',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'theme',
                    customHex: '#958e82',
                    themeToken: 'text',
                  },
                  backgroundColor: {
                    mode: 'custom',
                    customHex: 'transparent',
                  },
                  hoverColor: {
                    mode: 'theme',
                    customHex: '#cd9c34',
                    themeToken: 'primary',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 4,
                      right: 4,
                      bottom: 4,
                      left: 4,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'custom',
                      customHex: 'transparent',
                    },
                  },
                  borderRadius: {
                    topLeft: 0,
                    topRight: 0,
                    bottomRight: 0,
                    bottomLeft: 0,
                  },
                  display: 'inline-block',
                  textAlign: 'left',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
            ],
            actions: [
              {
                type: 'NavLink',
                props: {
                  id: 'NavLink-ali-reserve',
                  text: 'Reserve',
                  href: '#contact',
                  openInNewTab: false,
                  variant: 'solid',
                  fontFamily: {
                    mode: 'theme',
                    customId: 'jost',
                    themeToken: 'body',
                  },
                  fontSize: {
                    mobile: 16,
                    tablet: 14,
                    desktop: 14,
                  },
                  fontWeight: '500',
                  color: {
                    mode: 'custom',
                    customHex: '#111111',
                  },
                  backgroundColor: {
                    mode: 'theme',
                    customHex: '#cd9c34',
                    themeToken: 'primary',
                  },
                  hoverColor: {
                    mode: 'custom',
                    customHex: '#1f2937',
                  },
                  padding: {
                    mobile: {
                      top: 8,
                      right: 16,
                      bottom: 8,
                      left: 16,
                    },
                    desktop: {
                      top: 10,
                      right: 24,
                      bottom: 10,
                      left: 24,
                    },
                  },
                  margin: {
                    mobile: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                  },
                  border: {
                    width: {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    },
                    color: {
                      mode: 'theme',
                      customHex: '#cd9c34',
                      themeToken: 'primary',
                    },
                  },
                  borderRadius: {
                    topLeft: 6,
                    topRight: 6,
                    bottomRight: 6,
                    bottomLeft: 6,
                  },
                  display: 'inline-block',
                  textAlign: 'center',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                },
              },
            ],
          },
        },
        {
          type: 'Section',
          props: {
            id: 'Section-ali-hero',
            sectionId: 'hero',
            padding: {
              mobile: {
                top: 90,
                right: 16,
                bottom: 90,
                left: 16,
              },
              tablet: {
                top: 120,
                right: 16,
                bottom: 100,
                left: 16,
              },
              desktop: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'theme',
              customHex: '#000000',
              themeToken: 'background',
            },
            backgroundImage: {
              enabled: true,
              src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: true,
              color: '#000000b3',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            content: [
              {
                type: 'Container',
                props: {
                  id: 'Container-ali-hero',
                  width: 'contained',
                  content: [
                    {
                      type: 'Block',
                      props: {
                        id: 'Block-ali-hero-copy',
                        display: {
                          mobile: 'block',
                        },
                        direction: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 0,
                        gridColumns: 1,
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                          desktop: '640px',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        position: 'static',
                        top: '',
                        right: '',
                        bottom: '',
                        left: '',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 150,
                            right: 0,
                            bottom: 120,
                            left: 0,
                          },
                          tablet: {
                            top: 170,
                            right: 0,
                            bottom: 130,
                            left: 65,
                          },
                          desktop: {
                            top: 300,
                            right: 0,
                            bottom: 230,
                            left: 100,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                        content: [
                          {
                            type: 'Heading',
                            props: {
                              id: 'Heading-ali-eyebrow',
                              text: 'Fine Dining Experience',
                              level: 'h4',
                              fontFamily: {
                                mode: 'theme',
                                customId: 'jost',
                                themeToken: 'body',
                              },
                              fontSize: {
                                mobile: 14,
                                tablet: 14,
                                desktop: 14,
                              },
                              fontWeight: '400',
                              fontStyle: 'normal',
                              lineHeight: {
                                mobile: 1.2,
                                desktop: 1,
                              },
                              letterSpacing: {
                                mobile: 2,
                              },
                              whiteSpace: 'normal',
                              textAlign: {
                                mobile: 'left',
                              },
                              textTransform: 'uppercase',
                              color: {
                                mode: 'theme',
                                customHex: '#cd9c34',
                                themeToken: 'secondary',
                              },
                              backgroundColor: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              display: 'block',
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 20,
                                  left: 0,
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                          {
                            type: 'Heading',
                            props: {
                              id: 'Heading-ali-hero-title',
                              text: 'Experience Fine Dining Like Never Before',
                              level: 'h1',
                              fontFamily: {
                                mode: 'theme',
                                customId: 'cormorant',
                                themeToken: 'heading',
                              },
                              fontSize: {
                                mobile: 42,
                                tablet: 62,
                                desktop: 76,
                              },
                              fontWeight: '400',
                              fontStyle: 'normal',
                              lineHeight: {
                                mobile: 1.1,
                              },
                              letterSpacing: {
                                mobile: 0,
                              },
                              whiteSpace: 'normal',
                              textAlign: {
                                mobile: 'left',
                              },
                              textTransform: 'none',
                              color: {
                                mode: 'custom',
                                customHex: '#ffffff',
                              },
                              backgroundColor: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              display: 'block',
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 24,
                                  left: 0,
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                          {
                            type: 'Text',
                            props: {
                              id: 'Text-ali-hero',
                              tag: 'p',
                              text: 'A refined culinary journey where exquisite flavors, elegant ambiance, and exceptional service come together.',
                              fontFamily: {
                                mode: 'theme',
                                customId: 'jost',
                                themeToken: 'body',
                              },
                              fontSize: {
                                mobile: 16,
                                tablet: 16,
                                desktop: 16,
                              },
                              fontWeight: '400',
                              fontStyle: 'normal',
                              lineHeight: {
                                mobile: 1.6,
                              },
                              letterSpacing: {
                                mobile: 0,
                              },
                              textAlign: {
                                mobile: 'left',
                              },
                              whiteSpace: 'normal',
                              textTransform: 'none',
                              color: {
                                mode: 'theme',
                                customHex: '#958e82',
                                themeToken: 'text',
                              },
                              backgroundColor: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              display: 'block',
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 40,
                                  left: 0,
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-ali-hero-actions',
                              display: {
                                mobile: 'flex',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'wrap',
                              gap: 16,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'visible',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 0,
                                topRight: 0,
                                bottomRight: 0,
                                bottomLeft: 0,
                              },
                              customCSS: '',
                              content: [
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-ali-reserve',
                                    text: 'Reserve Your Table',
                                    href: '#contact',
                                    openInNewTab: false,
                                    variant: 'solid',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 14,
                                      desktop: 14,
                                    },
                                    fontWeight: '500',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#000000',
                                    },
                                    backgroundColor: {
                                      mode: 'theme',
                                      customHex: '#cd9c34',
                                      themeToken: 'primary',
                                    },
                                    hoverColor: {
                                      mode: 'custom',
                                      customHex: '#00000099',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 10,
                                        right: 16,
                                        bottom: 10,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 12,
                                        right: 20,
                                        bottom: 12,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#cd9c34',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'left',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                  },
                                },
                                {
                                  type: 'Link',
                                  props: {
                                    id: 'Link-ali-menu',
                                    text: 'View Menu',
                                    href: '#menu',
                                    openInNewTab: false,
                                    variant: 'outline',
                                    fontFamily: {
                                      mode: 'theme',
                                      customId: 'jost',
                                      themeToken: 'body',
                                    },
                                    fontSize: {
                                      mobile: 14,
                                      tablet: 14,
                                      desktop: 14,
                                    },
                                    fontWeight: '500',
                                    color: {
                                      mode: 'custom',
                                      customHex: '#ffffff',
                                    },
                                    backgroundColor: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    hoverColor: {
                                      mode: 'theme',
                                      customHex: '#958e82',
                                      themeToken: 'text',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 10,
                                        right: 16,
                                        bottom: 10,
                                        left: 16,
                                      },
                                      desktop: {
                                        top: 12,
                                        right: 20,
                                        bottom: 12,
                                        left: 20,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 1,
                                        right: 1,
                                        bottom: 1,
                                        left: 1,
                                      },
                                      color: {
                                        mode: 'theme',
                                        customHex: '#cd9c34',
                                        themeToken: 'primary',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 6,
                                      topRight: 6,
                                      bottomRight: 6,
                                      bottomLeft: 6,
                                    },
                                    display: 'inline-block',
                                    textAlign: 'left',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase',
                                  },
                                },
                              ],
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        {
          type: 'Section',
          props: {
            id: 'Section-ali-menu',
            sectionId: 'menu',
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 16,
                bottom: 100,
                left: 16,
              },
              desktop: {
                top: 120,
                right: 0,
                bottom: 120,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#0e0c09',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            content: [
              {
                type: 'Container',
                props: {
                  id: 'Container-ali-menu',
                  width: 'contained',
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-ali-menu-title',
                        text: 'Our Signature Creations',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 32,
                          tablet: 44,
                          desktop: 50,
                        },
                        fontWeight: '500',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'left',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 40,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        id: 'Grid-ali-menu',
                        columns: {
                          mobile: 1,
                          tablet: 2,
                          desktop: 3,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                          desktop: {
                            horizontal: 40,
                            vertical: 40,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'stretch',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                        children: [
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-menu-truffle-mushroom-risotto',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover { border: 1px solid oklch(55% 0.10 82) !important; }',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-truffle-mushroom-risotto',
                                    src: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
                                    alt: 'Truffle Mushroom Risotto',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: '220px',
                                      desktop: '250px',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS: '',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    id: 'Block-copy-truffle-mushroom-risotto',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'row',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    position: 'static',
                                    top: '',
                                    right: '',
                                    bottom: '',
                                    left: '',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-label-truffle-mushroom-risotto',
                                          tag: 'div',
                                          text: "Chef's Pick",
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#cd9c34',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-truffle-mushroom-risotto',
                                          text: 'Truffle Mushroom Risotto',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-truffle-mushroom-risotto',
                                          tag: 'p',
                                          text: 'Creamy arborio rice infused with black truffle and roasted seasonal vegetables.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#958e82',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-truffle-mushroom-risotto',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#cd9c34',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-menu-herb-crusted-lamb-rack',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover { border: 1px solid oklch(55% 0.10 82) !important; }',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-herb-crusted-lamb-rack',
                                    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
                                    alt: 'Herb-Crusted Lamb Rack',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: '220px',
                                      desktop: '250px',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS: '',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    id: 'Block-copy-herb-crusted-lamb-rack',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'row',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    position: 'static',
                                    top: '',
                                    right: '',
                                    bottom: '',
                                    left: '',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-label-herb-crusted-lamb-rack',
                                          tag: 'div',
                                          text: 'Signature',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#cd9c34',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-herb-crusted-lamb-rack',
                                          text: 'Herb-Crusted Lamb Rack',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-herb-crusted-lamb-rack',
                                          tag: 'p',
                                          text: 'Perfectly roasted lamb served with mint jus and glazed root vegetables.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#958e82',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-herb-crusted-lamb-rack',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#cd9c34',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-menu-lobster-thermidor',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 1,
                                  right: 1,
                                  bottom: 1,
                                  left: 1,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#382c15',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS:
                                '&:hover { border: 1px solid oklch(55% 0.10 82) !important; }',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-lobster-thermidor',
                                    src: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80',
                                    alt: 'Lobster Thermidor',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: '220px',
                                      desktop: '250px',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS: '',
                                  },
                                },
                                {
                                  type: 'Block',
                                  props: {
                                    id: 'Block-copy-lobster-thermidor',
                                    display: {
                                      mobile: 'block',
                                    },
                                    direction: 'row',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    flexWrap: 'nowrap',
                                    gap: 0,
                                    gridColumns: 1,
                                    width: {
                                      mobile: 'auto',
                                    },
                                    maxWidth: {
                                      mobile: 'none',
                                    },
                                    height: {
                                      mobile: 'auto',
                                    },
                                    overflow: 'visible',
                                    position: 'static',
                                    top: '',
                                    right: '',
                                    bottom: '',
                                    left: '',
                                    background: {
                                      mode: 'custom',
                                      customHex: 'transparent',
                                    },
                                    padding: {
                                      mobile: {
                                        top: 24,
                                        right: 24,
                                        bottom: 24,
                                        left: 24,
                                      },
                                    },
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    border: {
                                      width: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                      color: {
                                        mode: 'custom',
                                        customHex: '#000000',
                                      },
                                    },
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    customCSS: '',
                                    content: [
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-label-lobster-thermidor',
                                          tag: 'div',
                                          text: 'Seasonal',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 10,
                                            desktop: 10,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 2,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'uppercase',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#cd9c34',
                                            themeToken: 'primary',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 8,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Heading',
                                        props: {
                                          id: 'Heading-lobster-thermidor',
                                          text: 'Lobster Thermidor',
                                          level: 'h4',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'cormorant',
                                            themeToken: 'heading',
                                          },
                                          fontSize: {
                                            mobile: 24,
                                            desktop: 24,
                                          },
                                          fontWeight: '600',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.2,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          whiteSpace: 'normal',
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          textTransform: 'none',
                                          color: {
                                            mode: 'custom',
                                            customHex: '#ffffff',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Text',
                                        props: {
                                          id: 'Text-lobster-thermidor',
                                          tag: 'p',
                                          text: 'Classic French preparation with cognac cream sauce and fresh herbs.',
                                          fontFamily: {
                                            mode: 'theme',
                                            customId: 'jost',
                                            themeToken: 'body',
                                          },
                                          fontSize: {
                                            mobile: 14,
                                            desktop: 16,
                                          },
                                          fontWeight: '400',
                                          fontStyle: 'normal',
                                          lineHeight: {
                                            mobile: 1.6,
                                          },
                                          letterSpacing: {
                                            mobile: 0,
                                          },
                                          textAlign: {
                                            mobile: 'left',
                                          },
                                          whiteSpace: 'normal',
                                          textTransform: 'none',
                                          color: {
                                            mode: 'theme',
                                            customHex: '#958e82',
                                            themeToken: 'text',
                                          },
                                          backgroundColor: {
                                            mode: 'custom',
                                            customHex: 'transparent',
                                          },
                                          display: 'block',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 16,
                                              left: 0,
                                            },
                                          },
                                          borderRadius: {
                                            topLeft: 0,
                                            topRight: 0,
                                            bottomRight: 0,
                                            bottomLeft: 0,
                                          },
                                        },
                                      },
                                      {
                                        type: 'Rating',
                                        props: {
                                          id: 'Rating-lobster-thermidor',
                                          value: 5,
                                          maxStars: 5,
                                          activeColor: {
                                            mode: 'theme',
                                            customHex: '#cd9c34',
                                            themeToken: 'primary',
                                          },
                                          inactiveColor: {
                                            mode: 'custom',
                                            customHex: '#e5e7eb',
                                          },
                                          starSize: {
                                            mobile: 16,
                                            desktop: 20,
                                          },
                                          label: '',
                                          showValue: false,
                                          alignment: 'left',
                                          padding: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                          margin: {
                                            mobile: {
                                              top: 0,
                                              right: 0,
                                              bottom: 0,
                                              left: 0,
                                            },
                                          },
                                        },
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        {
          type: 'Section',
          props: {
            id: 'Section-ali-gallery',
            sectionId: 'gallery',
            padding: {
              mobile: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              tablet: {
                top: 100,
                right: 0,
                bottom: 100,
                left: 0,
              },
              desktop: {
                top: 125,
                right: 0,
                bottom: 125,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#141108',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            content: [
              {
                type: 'Container',
                props: {
                  id: 'Container-ali-gallery',
                  width: 'contained',
                  content: [
                    {
                      type: 'Heading',
                      props: {
                        id: 'Heading-ali-gallery',
                        text: 'Dining Gallery',
                        level: 'h2',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        fontSize: {
                          mobile: 32,
                          tablet: 44,
                          desktop: 50,
                        },
                        fontWeight: '500',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.2,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        whiteSpace: 'normal',
                        textAlign: {
                          mobile: 'center',
                        },
                        textTransform: 'none',
                        color: {
                          mode: 'custom',
                          customHex: '#ffffff',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 40,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Grid',
                      props: {
                        id: 'Grid-ali-gallery',
                        columns: {
                          mobile: 1,
                          tablet: 2,
                          desktop: 3,
                        },
                        gap: {
                          mobile: {
                            horizontal: 24,
                            vertical: 24,
                          },
                        },
                        autoRows: {
                          mobile: 'auto',
                        },
                        alignItems: 'stretch',
                        width: {
                          mobile: 'auto',
                        },
                        maxWidth: {
                          mobile: 'none',
                        },
                        height: {
                          mobile: 'auto',
                        },
                        overflow: 'visible',
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                          color: {
                            mode: 'custom',
                            customHex: '#000000',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                        customCSS: '',
                        children: [
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-gallery-photo-1424847651672-bf20a4b0982b',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-gallery-photo-1424847651672-bf20a4b0982b',
                                    src: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease; &:hover { transform: scale(1.04); filter: grayscale(0%); }',
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-gallery-photo-1414235077428-338989a2e8c0',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-gallery-photo-1414235077428-338989a2e8c0',
                                    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease; &:hover { transform: scale(1.04); filter: grayscale(0%); }',
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-gallery-photo-1550966871-3ed3cdb5ed0c',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-gallery-photo-1550966871-3ed3cdb5ed0c',
                                    src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease; &:hover { transform: scale(1.04); filter: grayscale(0%); }',
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-gallery-photo-1466978913421-dad2ebd01d17',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-gallery-photo-1466978913421-dad2ebd01d17',
                                    src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease; &:hover { transform: scale(1.04); filter: grayscale(0%); }',
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-gallery-photo-1600891964092-4316c288032e',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-gallery-photo-1600891964092-4316c288032e',
                                    src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease; &:hover { transform: scale(1.04); filter: grayscale(0%); }',
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'Block',
                            props: {
                              id: 'Block-gallery-photo-1517248135467-4c7edcad34c4',
                              display: {
                                mobile: 'block',
                              },
                              direction: 'row',
                              justifyContent: 'flex-start',
                              alignItems: 'center',
                              flexWrap: 'nowrap',
                              gap: 0,
                              gridColumns: 1,
                              width: {
                                mobile: 'auto',
                              },
                              maxWidth: {
                                mobile: 'none',
                              },
                              height: {
                                mobile: 'auto',
                                desktop: '220px',
                              },
                              overflow: 'hidden',
                              position: 'static',
                              top: '',
                              right: '',
                              bottom: '',
                              left: '',
                              background: {
                                mode: 'custom',
                                customHex: 'transparent',
                              },
                              padding: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              margin: {
                                mobile: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              border: {
                                width: {
                                  top: 0,
                                  right: 0,
                                  bottom: 0,
                                  left: 0,
                                },
                                color: {
                                  mode: 'custom',
                                  customHex: '#000000',
                                },
                              },
                              borderRadius: {
                                topLeft: 12,
                                topRight: 12,
                                bottomRight: 12,
                                bottomLeft: 12,
                              },
                              customCSS: '',
                              content: [
                                {
                                  type: 'Image',
                                  props: {
                                    id: 'Image-gallery-photo-1517248135467-4c7edcad34c4',
                                    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80',
                                    alt: '',
                                    width: {
                                      mobile: '100%',
                                    },
                                    height: {
                                      mobile: 'auto',
                                      desktop: '100%',
                                    },
                                    maxWidth: {
                                      mobile: '100%',
                                    },
                                    objectFit: 'cover',
                                    borderRadius: {
                                      topLeft: 0,
                                      topRight: 0,
                                      bottomRight: 0,
                                      bottomLeft: 0,
                                    },
                                    display: 'block',
                                    margin: {
                                      mobile: {
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                      },
                                    },
                                    customCSS:
                                      'transition: transform 0.5s ease; &:hover { transform: scale(1.04); filter: grayscale(0%); }',
                                  },
                                },
                              ],
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        {
          type: 'Section',
          props: {
            id: 'Section-ali-contact',
            sectionId: 'contact',
            padding: {
              mobile: {
                top: 100,
                right: 16,
                bottom: 100,
                left: 16,
              },
              desktop: {
                top: 120,
                right: 0,
                bottom: 120,
                left: 0,
              },
            },
            margin: {
              mobile: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              },
            },
            background: {
              mode: 'custom',
              customHex: '#0e0c09',
            },
            backgroundImage: {
              enabled: false,
              src: '',
              size: 'cover',
              position: 'center',
              repeat: 'no-repeat',
            },
            overlay: {
              enabled: false,
              color: '#00000080',
            },
            heightConfig: {
              fullHeight: false,
              value: {
                mobile: 0,
              },
            },
            content: [
              {
                type: 'Container',
                props: {
                  id: 'Container-ali-contact',
                  width: 'contained',
                  content: [
                    {
                      type: 'Quotation',
                      props: {
                        id: 'Quotation-ali-chef',
                        variant: 'simple',
                        quote:
                          '"Every dish we serve is a conversation between tradition and imagination - a story told through flavor."',
                        authorName: '',
                        authorRole: '',
                        authorImage: '',
                        quoteFontFamily: {
                          mode: 'theme',
                          customId: 'cormorant',
                          themeToken: 'heading',
                        },
                        quoteFontSize: {
                          mobile: 22,
                          tablet: 26,
                          desktop: 30,
                        },
                        quoteFontWeight: '500',
                        quoteLineHeight: {
                          mobile: 1.6,
                        },
                        quoteColor: {
                          mode: 'theme',
                          customHex: '#cd9c34',
                          themeToken: 'primary',
                        },
                        quoteTextAlign: 'center',
                        authorFontFamily: {
                          mode: 'theme',
                          customId: 'jost',
                          themeToken: 'body',
                        },
                        authorFontSize: {
                          mobile: 14,
                        },
                        authorColor: {
                          mode: 'theme',
                          customHex: '#958e82',
                          themeToken: 'text',
                        },
                        accentColor: {
                          mode: 'theme',
                          customHex: '#cd9c34',
                          themeToken: 'primary',
                        },
                        iconSize: 40,
                        barWidth: 4,
                        barRadius: 2,
                        avatarSize: 48,
                        background: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        padding: {
                          mobile: {
                            top: 24,
                            right: 24,
                            bottom: 24,
                            left: 24,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        border: {
                          width: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 4,
                          },
                          color: {
                            mode: 'theme',
                            customHex: '#cd9c34',
                            themeToken: 'primary',
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                    {
                      type: 'Text',
                      props: {
                        id: 'Text-ali-contact',
                        tag: 'p',
                        text: 'Reserve an intimate table for dinner service, private tastings, or special celebrations.',
                        fontFamily: {
                          mode: 'theme',
                          customId: 'jost',
                          themeToken: 'body',
                        },
                        fontSize: {
                          mobile: 16,
                          tablet: 18,
                          desktop: 18,
                        },
                        fontWeight: '400',
                        fontStyle: 'normal',
                        lineHeight: {
                          mobile: 1.6,
                        },
                        letterSpacing: {
                          mobile: 0,
                        },
                        textAlign: {
                          mobile: 'center',
                        },
                        whiteSpace: 'normal',
                        textTransform: 'none',
                        color: {
                          mode: 'theme',
                          customHex: '#958e82',
                          themeToken: 'text',
                        },
                        backgroundColor: {
                          mode: 'custom',
                          customHex: 'transparent',
                        },
                        display: 'block',
                        padding: {
                          mobile: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        margin: {
                          mobile: {
                            top: 24,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          },
                        },
                        borderRadius: {
                          topLeft: 0,
                          topRight: 0,
                          bottomRight: 0,
                          bottomLeft: 0,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
      zones: {},
    },
    updatedAt: 1777291917850,
  },
};
void object;
