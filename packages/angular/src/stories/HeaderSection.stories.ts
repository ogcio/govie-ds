import { componentWrapperDecorator, type StoryObj } from '@storybook/angular-vite';
import * as stories from '@/atoms/storybook/HeaderSection.meta';
import { GiHeaderSection } from '@/header/HeaderSection';

const meta = {
  ...stories.meta,
  title: 'Layout/Header/HeaderSection',
  component: GiHeaderSection,
  // Temporary measure: the utility variant is hidden below the `lg` breakpoint, so force every section visible
  // on small Storybook viewports. Kept in a decorator so the override stays out of the docs code snippet.
  decorators: [componentWrapperDecorator((story) => `<div class="[&_.gi-header-section]:!gi-block">${story}</div>`)],
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      source: { excludeDecorators: true },
    },
  },
};

export default meta;

export const Default: StoryObj = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (props) => ({
    props,
    moduleMetadata: {
      imports: [GiHeaderSection],
    },
    template: `
      <gi-header-section
        [variant]="variant"
        [appearance]="appearance"
        [maxWidth]="maxWidth"
        [id]="id"
        [dataTestId]="dataTestId"
        [role]="role"
        [ariaLabel]="ariaLabel"
      >
        {{ children }}
      </gi-header-section>
    `,
  }),
};

export const Utility: StoryObj = {
  ...stories.Utility,
  tags: ['skip-playwright'],
  render: (props) => ({
    props,
    moduleMetadata: {
      imports: [GiHeaderSection],
    },
    template: `
      <gi-header-section
        [variant]="variant"
        [appearance]="appearance"
        [maxWidth]="maxWidth"
        [id]="id"
        [dataTestId]="dataTestId"
        [role]="role"
        [ariaLabel]="ariaLabel"
      >
        {{ children }}
      </gi-header-section>
    `,
  }),
};
