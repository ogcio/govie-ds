import type { StoryObj } from '@storybook/angular-vite';
import * as stories from '@/atoms/storybook/HeaderNav.meta';
import { GiHeaderNav } from '@/header/HeaderNav';
import { GiHeaderNavItemLink } from '@/header/HeaderNavItemLink';
import { GiHeaderSection } from '@/header/HeaderSection';

const meta = {
  ...stories.meta,
  title: 'Layout/Header/HeaderNav',
  component: GiHeaderNav,
  parameters: {
    ...stories.meta.parameters,
    docs: { ...stories.meta.parameters.docs, controls: { sort: 'requiredFirst' } },
  },
};

export default meta;

export const Default: StoryObj = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (props) => ({
    props,
    moduleMetadata: {
      imports: [GiHeaderNav, GiHeaderNavItemLink, GiHeaderSection],
    },
    template: `
      <gi-header-section>
        <gi-header-nav
          [label]="label"
          [id]="id"
          [dataTestId]="dataTestId"
        >
          <gi-header-nav-item-link href="#">Departments</gi-header-nav-item-link>
          <gi-header-nav-item-link href="#">Services</gi-header-nav-item-link>
        </gi-header-nav>
      </gi-header-section>
    `,
  }),
};
