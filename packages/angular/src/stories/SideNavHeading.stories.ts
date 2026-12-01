import type { Meta, StoryObj } from '@storybook/angular-vite';
import * as stories from '@/atoms/storybook/SideNavHeading.meta';
import argTypes from '@/atoms/storybook/argTypes';
import { GiSideNav } from '@/sidenav/SideNav';
import { GiSideNavHeading } from '@/sidenav/SideNavHeading';
import { GiSideNavItemButton } from '@/sidenav/SideNavItemButton';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavHeading',
  component: GiSideNavHeading,
  argTypes: {
    children: { table: { disable: true } },
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the heading element.',
    },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe heading takes its text as content.`,
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (props) => ({
    props,
    moduleMetadata: { imports: [GiSideNav, GiSideNavHeading, GiSideNavItemButton] },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <gi-side-nav-heading [id]="id" [class]="class" [dataTestId]="dataTestId">Section heading</gi-side-nav-heading>
        <gi-side-nav-item-button>Overview</gi-side-nav-item-button>
        <gi-side-nav-item-button>Reports</gi-side-nav-item-button>
      </gi-side-nav>
    `,
  }),
};
