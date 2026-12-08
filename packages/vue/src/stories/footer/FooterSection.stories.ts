import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/FooterSection.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { FooterSection, type FooterSectionProps } from '../../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Footer/FooterSection',
  component: FooterSection,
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
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<FooterSectionProps>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { FooterSection },
    setup: () => ({ args }),
    template: `
      <FooterSection
        :variant="args.variant"
        :max-width="args.maxWidth"
        :id="args.id"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        Footer section content
      </FooterSection>
    `,
  }),
};
