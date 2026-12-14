import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, within } from 'storybook/test';
import * as stories from '../../atoms/storybook/HeaderNavItemSeparator.meta';
import argTypes from '../../atoms/storybook/argTypes';
import {
  HeaderNav,
  HeaderNavItemLink,
  HeaderNavItemSeparator,
  type HeaderNavItemSeparatorProps,
  HeaderSection,
} from '../../index';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/HeaderNavItemSeparator',
  component: HeaderNavItemSeparator,
  decorators: [withPreventNavigation],
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the `<hr>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the list item that holds the `<hr>`.',
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<li>` HTML attributes.',
      table: { type: { summary: 'LiHTMLAttributes' } },
    },
    // Native attributes, covered by the "Attributes" row.
    id: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<HeaderNavItemSeparatorProps & { dataTestId: string }>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  // The shared play expects `data-testid` on the `<hr>`, but in Vue it lands on the list item that holds it.
  play: async ({ canvasElement, step, args }) => {
    const listItem = within(canvasElement).getByTestId(args.dataTestId);
    const separator = listItem.querySelector('hr');

    await step('renders a vertical hr inside a hidden list item', async () => {
      expect(listItem.tagName).toBe('LI');
      expect(listItem).toHaveAttribute('aria-hidden', 'true');
      expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    });

    await step('renders the id on the hr', async () => {
      expect(separator).toHaveAttribute('id', args.id);
    });
  },
  render: (args) => ({
    components: { HeaderNav, HeaderNavItemLink, HeaderNavItemSeparator, HeaderSection },
    setup: () => ({ args }),
    template: `
      <HeaderSection>
        <HeaderNav label="Primary navigation">
          <HeaderNavItemLink href="#">Departments</HeaderNavItemLink>
          <HeaderNavItemSeparator
            :visible="args.visible"
            :id="args.id"
            :class="args.class"
            :style="args.style"
            :data-testid="args.dataTestId"
          />
          <HeaderNavItemLink href="#">Services</HeaderNavItemLink>
        </HeaderNav>
      </HeaderSection>
    `,
  }),
};

export const Light: Story = {
  tags: ['skip-playwright'],
  args: {
    id: 'header-nav-item-separator-light-id',
    dataTestId: 'header-nav-item-separator-light',
  },
  parameters: {
    docs: {
      description: {
        story: 'The separator inside a light section, where it takes the dark text colour.',
      },
    },
  },
  render: (args) => ({
    components: { HeaderNav, HeaderNavItemLink, HeaderNavItemSeparator, HeaderSection },
    setup: () => ({ args }),
    template: `
      <HeaderSection appearance="light">
        <HeaderNav label="Primary navigation">
          <HeaderNavItemLink href="#">Departments</HeaderNavItemLink>
          <HeaderNavItemSeparator
            :visible="args.visible"
            :id="args.id"
            :class="args.class"
            :style="args.style"
            :data-testid="args.dataTestId"
          />
          <HeaderNavItemLink href="#">Services</HeaderNavItemLink>
        </HeaderNav>
      </HeaderSection>
    `,
  }),
};
