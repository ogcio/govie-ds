import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { MaxWidth } from '../atoms/constants';
import * as stories from '../atoms/storybook/Container.meta';
import argTypes from '../atoms/storybook/argTypes';
import { Container, Paragraph, Stack, Text } from '../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Layout/Container',
  component: Container,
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
        component: `${stories.meta.parameters.docs.description.component}\n\nThe container takes its content in the default slot.`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  render: (args) => ({
    components: { Container },
    setup: () => ({ args }),
    template: `
      <Container
        :inset="args.inset"
        :gutters="args.gutters"
        :max-width="args.maxWidth"
        :id="args.id"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        {{ args.children }}
      </Container>
    `,
  }),
};

export const WithInset: Story = {
  ...stories.WithInset,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Container },
    setup: () => ({ args }),
    template: `
      <Container
        :inset="args.inset"
        :gutters="args.gutters"
        :max-width="args.maxWidth"
        :id="args.id"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        {{ args.children }}
      </Container>
    `,
  }),
};

export const GuttersOnAndOff: Story = {
  ...stories.GuttersOnAndOff,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Container, Paragraph, Stack, Text },
    template: `
      <Stack :gap="8">
        <Paragraph>Try scaling the viewport to see the responsive gutters in action.</Paragraph>
        <Stack :gap="2">
          <Text class="gi-font-bold">gutters: true</Text>
          <Container :gutters="true">Sample content with horizontal gutters.</Container>
        </Stack>
        <Stack :gap="2">
          <Text class="gi-font-bold">gutters: false</Text>
          <Container :gutters="false">Sample content without horizontal gutters.</Container>
        </Stack>
      </Stack>
    `,
  }),
};

export const AllMaxWidths: Story = {
  ...stories.AllMaxWidths,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Container, Stack, Text },
    setup: () => ({ maxWidths: Object.values(MaxWidth) }),
    template: `
      <Stack :gap="8">
        <Stack v-for="maxWidth in maxWidths" :key="maxWidth" :gap="2">
          <Text class="gi-font-bold">{{ maxWidth }}</Text>
          <Container
            :max-width="maxWidth"
            class="gi-border-sm gi-border-solid gi-border-color-border-system-neutral-subtle"
          >
            Sample content for max width {{ maxWidth }}.
          </Container>
        </Stack>
      </Stack>
    `,
  }),
};
