import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { onMounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import * as stories from '../../atoms/storybook/SideNavItemLink.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { SideNav, SideNavItemLink, type SideNavItemLinkProps } from '../../index';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavItemLink',
  component: SideNavItemLink,
  decorators: [withPreventNavigation],
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the anchor element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the anchor element.',
      table: { type: { summary: 'string | object | array' } },
    },
    actions: {
      control: false,
      description: 'A trailing action beside the link, such as an `IconButton`.',
      table: { category: 'slots', type: { summary: 'VNode[]' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<a>` HTML attributes.',
      table: { type: { summary: 'AnchorHTMLAttributes' } },
    },
    // Native attributes on the `<a>`, covered by the "Attributes" row.
    ariaHidden: { table: { disable: true } },
    target: { table: { disable: true } },
    rel: { table: { disable: true } },
    id: { table: { disable: true } },
    download: { table: { disable: true } },
    ariaCurrent: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaLabelledBy: { table: { disable: true } },
    ariaDescribedBy: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    lang: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type LinkArgs = SideNavItemLinkProps & { dataTestId: string };
type LinkTestArgs = LinkArgs & { onClick: Mock<(event: MouseEvent) => void> };
type Story = StoryObj<LinkArgs>;
type TestStory = StoryObj<LinkTestArgs>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { SideNav, SideNavItemLink },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavItemLink
          :href="args.href"
          :id="args.id"
          :selected="args.selected"
          :external="args.external"
          :class="args.class"
          :style="args.style"
          :data-testid="args.dataTestId"
        >
          Homepage
        </SideNavItemLink>
      </SideNav>
    `,
  }),
};

export const Selected: Story = {
  ...stories.Selected,
  tags: ['skip-playwright'],
  parameters: { ...stories.Selected.parameters, controls: { disable: true } },
  render: (args) => ({
    components: { SideNav, SideNavItemLink },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavItemLink
          :href="args.href"
          selected
          aria-current="page"
          :data-testid="args.dataTestId"
        >
          Homepage
        </SideNavItemLink>
      </SideNav>
    `,
  }),
};

export const TestClick: TestStory = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: {
    onClick: fn(),
  },
  render: (args) => ({
    components: { SideNav, SideNavItemLink },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavItemLink :href="args.href" :data-testid="args.dataTestId" @click="args.onClick">Homepage</SideNavItemLink>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    await step('click emits when the link is clicked', async () => {
      await userEvent.click(within(canvasElement).getByTestId(args.dataTestId));
      expect(args.onClick).toHaveBeenCalledOnce();
    });
  },
};

export const WithRouter: Story = {
  tags: ['skip-playwright'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Link items that navigate with Vue Router, through `RouterLink custom`. The link for the current route is marked as the current page.',
      },
    },
  },
  render: () => ({
    components: { RouterLink, SideNav, SideNavItemLink },
    setup() {
      const router = useRouter();
      onMounted(() => router.replace('/overview'));
    },
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <RouterLink to="/overview" custom v-slot="{ href, navigate, isExactActive }">
          <SideNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Overview</SideNavItemLink>
        </RouterLink>
        <RouterLink to="/reports" custom v-slot="{ href, navigate, isExactActive }">
          <SideNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Reports</SideNavItemLink>
        </RouterLink>
        <RouterLink to="/settings" custom v-slot="{ href, navigate, isExactActive }">
          <SideNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Settings</SideNavItemLink>
        </RouterLink>
      </SideNav>
    `,
  }),
};

export const TestWithRouter: Story = {
  ...WithRouter,
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole('link', { name: 'Overview' });
    const reports = canvas.getByRole('link', { name: 'Reports' });

    await step('the design system anchors carry the router href', async () => {
      expect(overview).toHaveAttribute('href', '/overview');
      expect(reports).toHaveAttribute('href', '/reports');
    });

    await step('the initial route is current', async () => {
      await waitFor(() => expect(overview).toHaveAttribute('aria-current', 'page'));
    });

    await step('clicking navigates through the router and moves aria-current', async () => {
      await userEvent.click(reports);
      await waitFor(() => expect(reports).toHaveAttribute('aria-current', 'page'));
      expect(overview).not.toHaveAttribute('aria-current');
      expect(canvas.getAllByRole('link', { current: 'page' })).toHaveLength(1);
    });

    await step('pressing Enter on a focused link navigates and moves aria-current', async () => {
      const settings = canvas.getByRole('link', { name: 'Settings' });
      settings.focus();
      expect(settings).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(settings).toHaveAttribute('aria-current', 'page'));
      expect(canvas.getAllByRole('link', { current: 'page' })).toHaveLength(1);
    });
  },
};
