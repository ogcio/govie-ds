import type { CatalogueEntry } from './utils';
import { toDocs } from './utils';

/** The Design System components of the Vue library, with the selectors it declares and their documentation. */
export const VUE_COMPONENTS: CatalogueEntry[] = [
  {
    name: 'Header',
    description: 'Site-wide header with the logo, service title and primary navigation.',
    selectors: ['[data-gi-header]'],
    docsUrl: toStorybook('layout-header-header'),
  },
  {
    name: 'Header logo',
    description: 'Logo slot of the header, linked to the home page.',
    selectors: ['[data-gi-header-logo]'],
    docsUrl: toStorybook('layout-header-header'),
  },
  {
    name: 'Header title',
    description: 'Service or department name next to the logo.',
    selectors: ['[data-gi-header-title]'],
    docsUrl: toStorybook('layout-header-header'),
  },
  {
    name: 'Header navigation',
    description: 'Primary navigation inside the header.',
    selectors: ['[data-gi-header-nav]'],
    docsUrl: toStorybook('layout-header-header'),
  },
  {
    name: 'Header nav item',
    description: 'A header action such as the mobile menu toggle.',
    selectors: ['[data-gi-header-nav-item]'],
    docsUrl: toStorybook('layout-header-header'),
  },
  {
    name: 'Header nav link',
    description: 'A navigation link in the header that works with Vue Router.',
    selectors: ['[data-gi-header-nav-item-link]'],
    docsUrl: toStorybook('layout-header-header'),
  },
  {
    name: 'Header nav separator',
    description: 'A divider between groups of header navigation items.',
    selectors: ['[data-gi-header-nav-item-separator]'],
    docsUrl: toStorybook('layout-header-header'),
  },
  {
    name: 'Footer',
    description: 'Site-wide footer with secondary links, logo and legal information.',
    selectors: ['[data-gi-footer]'],
    docsUrl: toDocs('footer'),
  },
  {
    name: 'Footer logo',
    description: 'Logo slot of the footer.',
    selectors: ['[data-gi-footer-logo]'],
    docsUrl: toDocs('footer'),
  },
  {
    name: 'Side navigation',
    description: 'Navigation between the pages of a section.',
    selectors: ['[data-gi-side-nav]'],
    docsUrl: toDocs('side-nav'),
  },
  {
    name: 'Side nav item',
    description: 'A side navigation item that acts as a button.',
    selectors: ['[data-gi-side-nav-item]'],
    docsUrl: toDocs('side-nav'),
  },
  {
    name: 'Side nav link',
    description: 'A side navigation link that marks the current page.',
    selectors: ['[data-gi-side-nav-item-link]'],
    docsUrl: toDocs('side-nav'),
  },
  {
    name: 'Side nav heading',
    description: 'A heading that labels a group of side navigation items.',
    selectors: ['[data-gi-side-nav-heading]'],
    docsUrl: toDocs('side-nav'),
  },
  {
    name: 'Side nav group',
    description: 'A group of side navigation items that expands and collapses.',
    selectors: ['[data-gi-side-nav-group]'],
    docsUrl: toDocs('side-nav'),
  },
  {
    name: 'Breadcrumbs',
    description: 'Shows where the page sits in the site and links back up the hierarchy.',
    selectors: ['[data-gi-breadcrumbs]'],
    docsUrl: toStorybook('navigation-breadcrumbs-breadcrumbs'),
  },
  {
    name: 'Breadcrumb link',
    description: 'A link to a parent page, or the current page when marked as current.',
    selectors: ['[data-gi-breadcrumb-link]'],
    docsUrl: toStorybook('navigation-breadcrumbs-breadcrumbs'),
  },
  {
    name: 'Breadcrumb ellipsis',
    description: 'Stands in for the collapsed middle of a long breadcrumb trail.',
    selectors: ['[data-gi-breadcrumb-ellipsis]'],
    docsUrl: toStorybook('navigation-breadcrumbs-breadcrumbs'),
  },
  {
    name: 'Pagination',
    description: 'Moves between the pages of a long list of results.',
    selectors: ['[data-gi-pagination]'],
    docsUrl: toStorybook('navigation-pagination-pagination'),
  },
  {
    name: 'Pagination link',
    description: 'A link to another page of results.',
    selectors: ['[data-gi-pagination-link]'],
    docsUrl: toStorybook('navigation-pagination-pagination'),
  },
  {
    name: 'Pagination button',
    description: 'A button that moves to another page of results without a URL change.',
    selectors: ['[data-gi-pagination-button]'],
    docsUrl: toStorybook('navigation-pagination-pagination'),
  },
  {
    name: 'Pagination ellipsis',
    description: 'Stands in for the pages skipped in a long range.',
    selectors: ['[data-gi-pagination-ellipsis]'],
    docsUrl: toStorybook('navigation-pagination-pagination'),
  },
  {
    name: 'Button',
    description: 'Primary and secondary actions.',
    selectors: ['[data-gi-button]'],
    docsUrl: toStorybook('components-button'),
  },
  {
    name: 'Link',
    description: 'An inline or standalone text link.',
    selectors: ['[data-gi-link]'],
    docsUrl: toStorybook('navigation-link'),
  },
  {
    name: 'Link button',
    description: 'A link styled as a button, for navigation that reads as an action.',
    selectors: ['[data-gi-link-button]'],
    docsUrl: toStorybook('navigation-linkbutton'),
  },
  {
    name: 'Icon button',
    description: 'A compact action shown as an icon.',
    selectors: ['[data-gi-icon-button]'],
    docsUrl: toStorybook('components-iconbutton'),
  },
  {
    name: 'Heading',
    description: 'Page and section headings on the type scale.',
    selectors: ['[data-gi-h1]', '[data-gi-h2]', '[data-gi-h3]', '[data-gi-h4]', '[data-gi-h5]', '[data-gi-h6]'],
    docsUrl: toStorybook('typography-heading'),
  },
  {
    name: 'Paragraph',
    description: 'Body text with the standard size and spacing.',
    selectors: ['[data-gi-paragraph]'],
    docsUrl: toStorybook('typography-paragraph'),
  },
  {
    name: 'Text',
    description: 'Inline or block text with typography presets.',
    selectors: ['[data-gi-text]'],
    docsUrl: toStorybook('typography-text'),
  },
  {
    name: 'Divider',
    description: 'Separates groups of content.',
    selectors: ['[data-gi-divider]'],
    docsUrl: toDocs('divider'),
  },
  {
    name: 'Inset text',
    description: 'Highlights a piece of content the reader should notice.',
    selectors: ['[data-gi-inset-text]'],
    docsUrl: toStorybook('typography-insettext'),
  },
  {
    name: 'Container',
    description: 'Centres the content and limits its width.',
    selectors: ['[data-gi-container]'],
    docsUrl: toDocs('container'),
    kind: 'layout',
  },
  {
    name: 'Grid',
    description: 'Responsive column layout.',
    selectors: ['[data-gi-grid]'],
    docsUrl: toDocs('grid'),
    kind: 'layout',
  },
];

export const VUE_SKIPPED_TAGS: string[] = [];

/** A docs page of the Vue Storybook, served from the same host as the demo. */
function toStorybook(id: string): string {
  return `/storybook/vue/?path=/docs/${id}--docs`;
}
