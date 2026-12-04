import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import * as stories from '../../atoms/storybook/BreadcrumbLink.meta';
import argTypes from '../../atoms/storybook/argTypes';
import BreadcrumbLink from '../../breadcrumbs/BreadcrumbLink.vue';
import Breadcrumbs from '../../breadcrumbs/Breadcrumbs.vue';
import { HomeIcon, PersonIcon, SettingsIcon } from '../../icons';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Breadcrumbs/BreadcrumbLink',
  component: BreadcrumbLink,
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
      description: 'This component also supports all native `<a>` HTML attributes.',
      table: { type: { summary: 'AnchorHTMLAttributes' } },
    },
    // Native attributes on the `<a>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { BreadcrumbLink, Breadcrumbs },
    setup: () => ({ args }),
    template: `
      <Breadcrumbs>
        <BreadcrumbLink
          :id="args.id"
          :href="args.href"
          :current="args.current"
          :aria-label="args.ariaLabel"
          :data-testid="args.dataTestId"
        >
          Home
        </BreadcrumbLink>
      </Breadcrumbs>
    `,
  }),
};

export const CurrentLink: Story = {
  ...stories.CurrentLink,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { BreadcrumbLink, Breadcrumbs },
    setup: () => ({ args }),
    template: `
      <Breadcrumbs>
        <BreadcrumbLink
          :id="args.id"
          :href="args.href"
          :current="args.current"
          :aria-label="args.ariaLabel"
          :data-testid="args.dataTestId"
        >
          Current
        </BreadcrumbLink>
      </Breadcrumbs>
    `,
  }),
};

const [homeLabel, settingsLabel, accountsLabel] = stories.ICON_BREADCRUMB_LABELS;

export const WithIcons: Story = {
  ...stories.WithIcons,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { BreadcrumbLink, Breadcrumbs, HomeIcon, PersonIcon, SettingsIcon },
    setup: () => ({ args, homeLabel, settingsLabel, accountsLabel }),
    template: `
      <Breadcrumbs>
        <BreadcrumbLink :href="args.href" :current="args.current" :aria-label="homeLabel">
          <HomeIcon />
        </BreadcrumbLink>
        <BreadcrumbLink :href="args.href" :current="args.current" :aria-label="settingsLabel">
          <SettingsIcon />
        </BreadcrumbLink>
        <BreadcrumbLink :href="args.href" current :aria-label="accountsLabel">
          <PersonIcon />
        </BreadcrumbLink>
      </Breadcrumbs>
    `,
  }),
};

export const Tests: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: { onClick: fn(), onKeyDown: fn(), onKeyUp: fn() },
  render: (args) => ({
    components: { BreadcrumbLink, Breadcrumbs },
    setup: () => ({ args }),
    template: `
      <Breadcrumbs>
        <BreadcrumbLink href="#" @click="args.onClick" @keydown="args.onKeyDown" @keyup="args.onKeyUp">
          Home
        </BreadcrumbLink>
      </Breadcrumbs>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const { onClick, onKeyDown, onKeyUp } = args as Record<string, Mock>;
    const canvas = within(canvasElement);
    const element = canvas.getByRole('link', { name: 'Home' });

    await step('emits click', async () => {
      await userEvent.click(element);
      expect(onClick).toHaveBeenCalledOnce();
    });

    await step('emits keydown and keyup', async () => {
      await userEvent.keyboard('a');
      expect(onKeyDown).toHaveBeenCalledOnce();
      expect(onKeyUp).toHaveBeenCalledOnce();
    });
  },
};
