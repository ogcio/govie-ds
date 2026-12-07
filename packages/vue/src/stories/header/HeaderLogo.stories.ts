import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/HeaderLogo.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { HeaderLogo, type HeaderLogoProps, HeaderSection } from '../../index';
import { LogoWhite } from '../../logos';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/HeaderLogo',
  component: HeaderLogo,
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
type Story = StoryObj<HeaderLogoProps>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { HeaderLogo, HeaderSection, LogoWhite },
    setup: () => ({ args }),
    template: `
      <HeaderSection>
        <HeaderLogo :id="args.id" :class="args.class" :style="args.style" :data-testid="args.dataTestId">
          <LogoWhite />
        </HeaderLogo>
      </HeaderSection>
    `,
  }),
};
