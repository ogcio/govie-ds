export type CatalogueEntry = {
  name: string;
  description: string;
  /** Selectors the inspector recognises the component by: `gi-header` or `a[giLink]` in Angular, `[data-gi-header]` in Vue and React. */
  selectors: string[];
  /** Where "Documentation" leads, such as the framework's Storybook or the Design System website. */
  docsUrl?: string;
  /** Layout components nest deeply, so only the outermost one of its kind is inspected. */
  kind?: 'layout';
};

export type ComponentDescription = {
  name: string;
  /** The selector the component was recognised by: `gi-header`, `a[giLink]` or `[data-gi-header]`. */
  selector: string;
  description?: string;
  docsUrl?: string;
};

/** The design page of a component on the Design System website. */
export function toDocs(slug: string): string {
  return `https://ds.services.gov.ie/components/library/${slug}/design/`;
}

/** Icons, logos and other components missing from the catalogue, named after their selector: `gi-arrow-right-icon` or `[data-gi-arrow-right-icon]`. */
export function describe(selector: string): ComponentDescription {
  const tag = selector.replace(/^\[data-(.+)\]$/, '$1');
  if (tag.startsWith('gi-logo-')) {
    return { name: 'Logo', selector, description: 'An official Government of Ireland logo.' };
  }
  const name = sentenceCase(tag.replace(/^gi-/, ''));
  if (tag.endsWith('-icon')) {
    return {
      name,
      selector,
      description: 'An icon from the Design System icon set.',
      docsUrl: toDocs('icon'),
    };
  }
  return { name, selector };
}

/** Shows a `data-gi-*` attribute as the tag the template writes, `[data-gi-link-button]` as `<LinkButton>`, and other selectors as they are. */
export function toTag(selector: string): string {
  const name = /^\[data-gi-(.+)\]$/.exec(selector)?.[1];
  return name ? `<${name.replaceAll(/(?:^|-)([a-z0-9])/g, (_, letter: string) => letter.toUpperCase())}>` : selector;
}

/** `arrow-right-icon` → `Arrow right icon`. */
function sentenceCase(slug: string): string {
  const words = slug.replaceAll('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}
