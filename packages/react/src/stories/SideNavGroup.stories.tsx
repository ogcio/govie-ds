import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import SideNav from '@/SideNav/SideNav';
import SideNavGroup from '@/SideNav/SideNavGroup';
import SideNavItem from '@/SideNav/SideNavItem';
import * as stories from '@/atoms/storybook/SideNavGroup.meta';
import { importNext } from './helpers';
import argTypes from '@/atoms/storybook/argTypes';

const meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavGroup',
  component: SideNavGroup,
  argTypes: {
    ...stories.meta.argTypes,
    className: argTypes.class,
    style: {
      ...argTypes.style,
      table: { type: { summary: 'React.CSSProperties' } },
    },
    label: {
      control: 'text',
      description: 'Content of the expandable group header button.',
      table: { type: { summary: 'React.ReactNode' } },
      required: true,
    },
    actions: {
      control: { disable: true },
      description:
        'Content shown to the right of the group header, for quick actions in its context (for example an `IconButton`).',
      table: { type: { summary: 'React.ReactNode' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}${importNext('SideNavGroup')}`,
      },
    },
  },
} satisfies Meta<typeof SideNavGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (props) => (
    <SideNav className="gi-max-w-xs" ariaLabel="Side navigation">
      <SideNavGroup {...props}>
        <SideNavItem>Primary</SideNavItem>
        <SideNavItem>Social</SideNavItem>
      </SideNavGroup>
    </SideNav>
  ),
};

export const ControlledOpen: Story = {
  ...stories.ControlledOpen,
  tags: ['skip-playwright'],
  render: function Render(props) {
    const [open, setOpen] = useState(!!props.open);

    return (
      <SideNav className="gi-max-w-xs" ariaLabel="Side navigation">
        <SideNavGroup {...props} open={open} onClick={() => setOpen((value) => !value)}>
          <SideNavItem>Primary</SideNavItem>
          <SideNavItem>Social</SideNavItem>
        </SideNavGroup>
      </SideNav>
    );
  },
};
