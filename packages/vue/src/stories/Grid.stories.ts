import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../atoms/storybook/Grid.meta';
import argTypes from '../atoms/storybook/argTypes';
import { Grid } from '../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Layout/Grid',
  component: Grid,
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the `<div>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the `<div>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<div>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the `<div>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    role: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaLabelledBy: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nA container grid takes \`Grid\` items, without \`container\`, in the default slot.`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const ITEM_CLASSES = 'gi-bg-gray-300 gi-p-1 gi-flex gi-items-center gi-justify-center gi-font-primary gi-rounded';

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Grid },
    setup: () => ({ args }),
    template: `
      <Grid
        :container="args.container"
        :columns="args.columns"
        :gap="args.gap"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <Grid v-for="item in 12" :key="item" :size="args.size" class="${ITEM_CLASSES}" :data-testid="'grid-item-' + item">
          {{ item }}
        </Grid>
      </Grid>
    `,
  }),
};

export const ResponsiveGap: Story = {
  ...stories.ResponsiveGap,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Grid },
    setup: () => ({ args }),
    template: `
      <Grid container :gap="args.gap" :data-testid="args.dataTestId">
        <Grid v-for="item in 8" :key="item" class="${ITEM_CLASSES}" :data-testid="'grid-gap-item-' + item">
          {{ item }}
        </Grid>
      </Grid>
    `,
  }),
};

export const ResponsiveColumns: Story = {
  ...stories.ResponsiveColumns,
  render: (args) => ({
    components: { Grid },
    setup: () => ({ args }),
    template: `
      <Grid container :columns="args.columns" :gap="args.gap" :data-testid="args.dataTestId">
        <Grid v-for="item in 12" :key="item" class="${ITEM_CLASSES}" :data-testid="'grid-rcol-' + item">
          {{ item }}
        </Grid>
      </Grid>
    `,
  }),
};

export const ResponsiveSize: Story = {
  ...stories.ResponsiveSize,
  render: (args) => ({
    components: { Grid },
    setup: () => ({
      args,
      contentSize: { base: 4, xs: 4, sm: 4, md: 6, lg: 8 },
      sidebarSize: { base: 4, xs: 4, sm: 2, md: 2, lg: 4 },
      footerSize: { base: 4, xs: 4, sm: 6, md: 8, lg: 12 },
    }),
    template: `
      <Grid container :gap="args.gap" :data-testid="args.dataTestId">
        <Grid :size="contentSize" class="${ITEM_CLASSES}" data-testid="grid-rsize-content">Content</Grid>
        <Grid :size="sidebarSize" class="${ITEM_CLASSES}" data-testid="grid-rsize-sidebar">Sidebar</Grid>
        <Grid :size="footerSize" class="${ITEM_CLASSES}" data-testid="grid-rsize-footer">Footer</Grid>
      </Grid>
    `,
  }),
};

export const Nested: Story = {
  ...stories.Nested,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Grid },
    setup: () => ({
      args,
      mainSize: { base: 4, lg: 8 },
      sidebarSize: { base: 4, lg: 4 },
    }),
    template: `
      <Grid container :gap="args.gap" :data-testid="args.dataTestId">
        <Grid container :size="mainSize" :gap="2" data-testid="grid-nested-inner">
          <Grid v-for="item in 4" :key="item" class="${ITEM_CLASSES}" :data-testid="'grid-nested-item-' + item">
            {{ item }}
          </Grid>
        </Grid>
        <Grid :size="sidebarSize" class="${ITEM_CLASSES}">5</Grid>
      </Grid>
    `,
  }),
};
