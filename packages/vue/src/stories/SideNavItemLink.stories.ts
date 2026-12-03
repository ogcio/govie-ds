import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { onMounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import * as stories from '../atoms/storybook/SideNavItemLink.meta';
import argTypes from '../atoms/storybook/argTypes';
import { SideNav, SideNavItemLink } from '../index';
import { withPreventNavigation } from './utils';

// The rows shown, by displayed name: the props of the Vue wrapper. Other shared args are native attributes or test spies.
const rows = ['href', 'selected', 'external', 'target', 'rel', 'aria-hidden', 'class', 'style', 'HTML attributes'];

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavItemLink',
  component: SideNavItemLink,
  decorators: [withPreventNavigation],
  args: {
    ...stories.meta.args,
    onClick: fn(),
  },
  argTypes: {
    ...stories.meta.argTypes,
    // Written in templates as the kebab-case attribute, which Vue maps to this prop.
    ariaHidden: { ...stories.meta.argTypes.ariaHidden, name: 'aria-hidden' },
    // Vue templates write `aria-current` as the kebab-case attribute.
    selected: {
      ...stories.meta.argTypes.selected,
      description: stories.meta.argTypes.selected.description.replace('`ariaCurrent`', '`aria-current`'),
    },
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
    htmlAttributes: {
      name: 'HTML attributes',
      control: false,
      description:
        'Any other attribute, such as `id`, `aria-current`, `download` or `data-testid`, is passed to the `<a>` element.',
      table: { type: { summary: 'AnchorHTMLAttributes' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    controls: { include: rows },
    docs: {
      ...stories.meta.parameters.docs,
      controls: { include: rows },
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe link takes its text in the default slot, and an \`#actions\` slot holds a trailing action beside it. It works with Vue Router through \`RouterLink custom\` (see [With Router](#with-router)).`,
      },
    },
  },
};

export default meta;
type LinkArgs = {
  dataTestId: string;
  href: string;
  onClick: Mock<(event: MouseEvent) => void>;
} & Record<string, unknown>;
type Story = StoryObj<LinkArgs>;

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
          :target="args.target"
          :rel="args.rel"
          :aria-hidden="args.ariaHidden"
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

export const TestClick: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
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
          'Link items that navigate with Vue Router. The link for the current route has `aria-current="page"`, which shows it as selected and tells assistive technologies it is the current page. The `selected` prop on its own only changes how the link looks.',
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
  },
};

export const TestWithRouter: Story = {
  ...WithRouter,
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole('link', { name: 'Overview' });
    const reports = canvas.getByRole('link', { name: 'Reports' });

    await waitFor(() => expect(overview).toHaveAttribute('aria-current', 'page'));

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
