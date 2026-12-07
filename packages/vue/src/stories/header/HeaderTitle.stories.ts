import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/HeaderTitle.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { HeaderSection, HeaderTitle, type HeaderTitleProps } from '../../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/HeaderTitle',
  component: HeaderTitle,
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
      description: 'This component also supports all native `<div>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the `<div>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    // Rendered as the default slot.
    children: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<HeaderTitleProps>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { HeaderSection, HeaderTitle },
    setup: () => ({ args }),
    template: `
      <HeaderSection>
        <HeaderTitle :id="args.id" :class="args.class" :style="args.style" :data-testid="args.dataTestId">
          {{ args.children }}
        </HeaderTitle>
      </HeaderSection>
    `,
  }),
};
