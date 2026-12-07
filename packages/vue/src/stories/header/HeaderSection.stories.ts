import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/HeaderSection.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { Box, HeaderSection, type HeaderSectionProps } from '../../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/HeaderSection',
  component: HeaderSection,
  decorators: [
    // Temporary measure: the utility variant is hidden below the `lg` breakpoint, so force every section visible
    // on small Storybook viewports. Kept in a decorator so the override stays out of the docs code snippet.
    (story) => ({
      components: { story, Box },
      template: '<Box class="[&_.gi-header-section]:!gi-block"><story /></Box>',
    }),
  ],
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the inner container that lays out the section content.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<div>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the outer `<div>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    role: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    // Rendered as the default slot.
    children: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<HeaderSectionProps>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { HeaderSection },
    setup: () => ({ args }),
    template: `
      <HeaderSection
        :variant="args.variant"
        :appearance="args.appearance"
        :max-width="args.maxWidth"
        :id="args.id"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        {{ args.children }}
      </HeaderSection>
    `,
  }),
};

export const Utility: Story = {
  ...stories.Utility,
  tags: ['skip-playwright'],
  parameters: {
    docs: {
      description: {
        story:
          'The `utility` variant, the thinner secondary bar above the main bar for actions such as language switching and sign out.',
      },
    },
  },
  render: (args) => ({
    components: { HeaderSection },
    setup: () => ({ args }),
    template: `
      <HeaderSection
        :variant="args.variant"
        :appearance="args.appearance"
        :max-width="args.maxWidth"
        :id="args.id"
        :role="args.role"
        :aria-label="args.ariaLabel"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        {{ args.children }}
      </HeaderSection>
    `,
  }),
};
