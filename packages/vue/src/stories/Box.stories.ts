import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../atoms/storybook/Box.meta';
import argTypes from '../atoms/storybook/argTypes';
import { Box, Container, Stack } from '../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Layout/Box',
  component: Box,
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
        component: `${stories.meta.parameters.docs.description.component}\n\nThe box takes its content in the default slot.`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  render: (args) => ({
    components: { Box },
    setup: () => ({ args }),
    template: `
      <Box
        :id="args.id"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        class="gi-p-4"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        {{ args.children }}
      </Box>
    `,
  }),
};

export const WithContainerAndStack: Story = {
  ...stories.WithContainerAndStack,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Box, Container, Stack },
    template: `
      <Container>
        <Stack direction="row" :gap="4">
          <Box class="gi-p-4 gi-bg-gray-300 gi-flex-1">Box 1</Box>
          <Box class="gi-p-4 gi-bg-gray-300 gi-flex-1">Box 2</Box>
          <Box class="gi-p-4 gi-bg-gray-300 gi-flex-1">Box 3</Box>
        </Stack>
      </Container>
    `,
  }),
};
