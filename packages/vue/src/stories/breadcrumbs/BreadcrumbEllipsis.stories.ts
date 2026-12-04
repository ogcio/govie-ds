import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/BreadcrumbEllipsis.meta';
import argTypes from '../../atoms/storybook/argTypes';
import BreadcrumbEllipsis from '../../breadcrumbs/BreadcrumbEllipsis.vue';
import Breadcrumbs from '../../breadcrumbs/Breadcrumbs.vue';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Breadcrumbs/BreadcrumbEllipsis',
  component: BreadcrumbEllipsis,
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<svg>` attributes.',
      table: { type: { summary: 'SVGAttributes' } },
    },
    // Native attributes on the `<svg>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { BreadcrumbEllipsis, Breadcrumbs },
    setup: () => ({ args }),
    template: `
      <Breadcrumbs>
        <BreadcrumbEllipsis
          :id="args.id"
          :label="args.label"
          :size="args.size"
          :color="args.color"
          :data-testid="args.dataTestId"
        />
      </Breadcrumbs>
    `,
  }),
};
