import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { AlignItems, Direction, Justify } from '../atoms/constants';
import * as stories from '../atoms/storybook/Stack.meta';
import argTypes from '../atoms/storybook/argTypes';
import { Box, Stack, Text } from '../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Layout/Stack',
  component: Stack,
  argTypes: {
    ...stories.meta.argTypes,
    // Rendered as the default slot.
    children: { table: { disable: true } },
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
        component: `${stories.meta.parameters.docs.description.component}\n\nThe stack takes its content in the default slot.`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const ITEM_CLASSES =
  'gi-bg-gray-300 gi-p-2 gi-h-[50px] gi-w-[100px] gi-flex gi-items-center gi-justify-center gi-font-primary';
const TALL_ITEM_CLASSES =
  'gi-bg-gray-300 gi-p-2 gi-h-[80px] gi-w-[100px] gi-flex gi-items-center gi-justify-center gi-font-primary';

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Box, Stack },
    setup: () => ({ args }),
    template: `
      <Stack
        :direction="args.direction"
        :gap="args.gap"
        :align="args.align"
        :justify="args.justify"
        :wrap="args.wrap"
        :id="args.id"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <Box class="${ITEM_CLASSES}">Item 1</Box>
        <Box class="${ITEM_CLASSES}">Item 2</Box>
        <Box class="${ITEM_CLASSES}">Item 3</Box>
      </Stack>
    `,
  }),
};

export const Directions: Story = {
  ...stories.Directions,
  render: () => ({
    components: { Box, Stack, Text },
    setup: () => ({ directions: Object.values(Direction) }),
    template: `
      <Stack :gap="6">
        <Stack v-for="direction in directions" :key="direction" :gap="2">
          <Text class="gi-font-bold">{{ direction }}</Text>
          <Stack :direction="direction" :gap="2" :data-testid="'stack-direction-' + direction">
            <Box class="${ITEM_CLASSES}">Item 1</Box>
            <Box class="${ITEM_CLASSES}">Item 2</Box>
            <Box class="${ITEM_CLASSES}">Item 3</Box>
          </Stack>
        </Stack>
      </Stack>
    `,
  }),
};

export const Alignments: Story = {
  ...stories.Alignments,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Box, Stack, Text },
    setup: () => ({ alignments: Object.values(AlignItems) }),
    template: `
      <Stack :gap="6">
        <Stack v-for="align in alignments" :key="align" :gap="2">
          <Text class="gi-font-bold">{{ align }}</Text>
          <Stack direction="row" :gap="2" :align="align" class="gi-h-[120px]" :data-testid="'stack-align-' + align">
            <Box class="${ITEM_CLASSES}">Item 1</Box>
            <Box class="${TALL_ITEM_CLASSES}">Tall</Box>
            <Box class="${ITEM_CLASSES}">Item 3</Box>
          </Stack>
        </Stack>
      </Stack>
    `,
  }),
};

export const Justifications: Story = {
  ...stories.Justifications,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Box, Stack, Text },
    setup: () => ({ justifications: Object.values(Justify) }),
    template: `
      <Stack :gap="6">
        <Stack v-for="justify in justifications" :key="justify" :gap="2">
          <Text class="gi-font-bold">{{ justify }}</Text>
          <Stack direction="row" :gap="2" :justify="justify" :data-testid="'stack-justify-' + justify">
            <Box class="${ITEM_CLASSES}">Item 1</Box>
            <Box class="${ITEM_CLASSES}">Item 2</Box>
            <Box class="${ITEM_CLASSES}">Item 3</Box>
          </Stack>
        </Stack>
      </Stack>
    `,
  }),
};

export const GapScale: Story = {
  ...stories.GapScale,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Box, Stack, Text },
    setup: () => ({ gaps: [0, 1, 2, 4, 6, 8] }),
    template: `
      <Stack :gap="6">
        <Stack v-for="gap in gaps" :key="gap" :gap="2">
          <Text class="gi-font-bold">gap={{ gap }}</Text>
          <Stack direction="row" :gap="gap" :data-testid="'stack-gap-' + gap">
            <Box class="${ITEM_CLASSES}">Item 1</Box>
            <Box class="${ITEM_CLASSES}">Item 2</Box>
            <Box class="${ITEM_CLASSES}">Item 3</Box>
          </Stack>
        </Stack>
      </Stack>
    `,
  }),
};

export const Responsive: Story = {
  ...stories.Responsive,
  render: (args) => ({
    components: { Box, Stack },
    setup: () => ({ args }),
    template: `
      <Stack
        :direction="args.direction"
        :gap="args.gap"
        :align="args.align"
        :justify="args.justify"
        :wrap="args.wrap"
        :id="args.id"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <Box class="${ITEM_CLASSES}">Item 1</Box>
        <Box class="${ITEM_CLASSES}">Item 2</Box>
        <Box class="${ITEM_CLASSES}">Item 3</Box>
      </Stack>
    `,
  }),
};

export const Wrapped: Story = {
  ...stories.Wrapped,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Box, Stack },
    template: `
      <Stack direction="row" :gap="2" wrap data-testid="stack-wrap-test">
        <Box v-for="item in 12" :key="item" class="${ITEM_CLASSES}">Item {{ item }}</Box>
      </Stack>
    `,
  }),
};
