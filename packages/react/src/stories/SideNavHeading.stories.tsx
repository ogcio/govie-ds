import type { Meta, StoryObj } from '@storybook/react-vite';
import SideNav from '@/SideNav/SideNav';
import SideNavHeading from '@/SideNav/SideNavHeading';
import SideNavItem from '@/SideNav/SideNavItem';
import * as stories from '@/atoms/storybook/SideNavHeading.meta';
import argTypes from '@/atoms/storybook/argTypes';
import { importNext } from './helpers';

const meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavHeading',
  component: SideNavHeading,
  args: {
    ...stories.meta.args,
    children: 'Section heading',
  },
  argTypes: {
    ...stories.meta.argTypes,
    children: {
      control: 'text',
      description: 'Heading text.',
      table: { type: { summary: 'React.ReactNode' } },
    },
    className: argTypes.class,
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}${importNext('SideNavHeading')}`,
      },
    },
  },
} satisfies Meta<typeof SideNavHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (props) => (
    <SideNav className="gi-max-w-xs" ariaLabel="Side navigation">
      <SideNavHeading {...props}>{props.children}</SideNavHeading>
      <SideNavItem>Overview</SideNavItem>
      <SideNavItem>Reports</SideNavItem>
    </SideNav>
  ),
};
