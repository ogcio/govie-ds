import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/HeaderNav.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { HeaderNav, type HeaderNavProps, HeaderNavItemLink, HeaderSection } from '../../index';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/HeaderNav',
  component: HeaderNav,
  decorators: [withPreventNavigation],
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
      description: 'This component also supports all native `<nav>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the `<nav>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    // Rendered as the default slot.
    children: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<HeaderNavProps>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { HeaderNav, HeaderNavItemLink, HeaderSection },
    setup: () => ({ args }),
    template: `
      <HeaderSection>
        <HeaderNav
          :id="args.id"
          :label="args.label"
          :class="args.class"
          :style="args.style"
          :data-testid="args.dataTestId"
        >
          <HeaderNavItemLink href="#">Departments</HeaderNavItemLink>
          <HeaderNavItemLink href="#">Services</HeaderNavItemLink>
        </HeaderNav>
      </HeaderSection>
    `,
  }),
};
