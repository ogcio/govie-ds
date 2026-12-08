import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/FooterLogo.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { FooterLogo, type FooterLogoProps } from '../../index';
import { LogoGoldGreen } from '../../logos';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Footer/FooterLogo',
  component: FooterLogo,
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
  },
};

export default meta;
type Story = StoryObj<FooterLogoProps>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { FooterLogo, LogoGoldGreen },
    setup: () => ({ args }),
    template: `
      <FooterLogo :id="args.id" :class="args.class" :style="args.style" :data-testid="args.dataTestId">
        <LogoGoldGreen :size="181" label="Gov.ie Logo" />
      </FooterLogo>
    `,
  }),
};
