import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { Orientation } from '../atoms/constants';
import * as stories from '../atoms/storybook/Divider.meta';
import argTypes from '../atoms/storybook/argTypes';
import { Divider, Link, Stack, Text } from '../index';
import { withPreventNavigation } from './utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Layout/Divider',
  component: Divider,
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the `<hr>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the `<hr>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<hr>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the `<hr>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Horizontal: Story = {
  ...stories.Horizontal,
  render: (args) => ({
    components: { Divider, Stack, Text },
    setup: () => ({ args, vertical: Orientation.VERTICAL }),
    template: `
      <Stack :gap="2" :direction="args.orientation === vertical ? 'row' : 'column'">
        <Text size="sm">Content</Text>
        <Divider
          :orientation="args.orientation"
          :id="args.id"
          :class="args.class"
          :style="args.style"
          :data-testid="args.dataTestId"
        />
        <Text size="sm">Content</Text>
      </Stack>
    `,
  }),
};

export const Vertical: Story = {
  ...stories.Vertical,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Divider, Stack, Text },
    setup: () => ({ args }),
    template: `
      <Stack direction="row" :gap="2">
        <Text size="sm">Left</Text>
        <Divider
          :orientation="args.orientation"
          :id="args.id"
          :class="args.class"
          :style="args.style"
          :data-testid="args.dataTestId"
        />
        <Text size="sm">Right</Text>
      </Stack>
    `,
  }),
};

export const RichText: Story = {
  ...stories.RichText,
  tags: ['skip-playwright'],
  decorators: [withPreventNavigation],
  render: (args) => ({
    components: { Divider, Link, Stack, Text },
    setup: () => ({ args }),
    template: `
      <Stack direction="row" :gap="2">
        <Text size="sm"><Link href="#" variant="inline">Left</Link></Text>
        <Divider
          :orientation="args.orientation"
          :id="args.id"
          :class="args.class"
          :style="args.style"
          :data-testid="args.dataTestId"
        />
        <Text size="sm"><Link href="#" variant="inline">Right</Link></Text>
      </Stack>
    `,
  }),
};
