import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../atoms/storybook/SideNavHeading.meta';
import argTypes from '../atoms/storybook/argTypes';
import { SideNav, SideNavHeading, SideNavItem } from '../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavHeading',
  component: SideNavHeading,
  argTypes: {
    ...stories.meta.argTypes,
    // Native attributes on the `<h5>`, covered by the "HTML attributes" row.
    id: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the heading element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the heading element.',
      table: { type: { summary: 'string | object | array' } },
    },
    htmlAttributes: {
      name: 'HTML attributes',
      control: false,
      description: 'Any other attribute, such as `id` or `data-testid`, is passed to the `<h5>` element.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe heading takes its text in the default slot.`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { SideNav, SideNavHeading, SideNavItem },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavHeading :id="args.id" :class="args.class" :style="args.style" :data-testid="args.dataTestId">Section heading</SideNavHeading>
        <SideNavItem>Overview</SideNavItem>
        <SideNavItem>Reports</SideNavItem>
      </SideNav>
    `,
  }),
};
