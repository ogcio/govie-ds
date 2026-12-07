import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { onMounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import * as itemStories from '../../atoms/storybook/HeaderNavItem.meta';
import * as stories from '../../atoms/storybook/HeaderNavItemLink.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { HeaderNav, HeaderNavItemLink, type HeaderNavItemLinkProps, HeaderSection } from '../../index';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/HeaderNavItemLink',
  component: HeaderNavItemLink,
  decorators: [withPreventNavigation],
  args: {
    ...stories.meta.args,
    visible: itemStories.meta.args.visible,
  },
  argTypes: {
    ...stories.meta.argTypes,
    visible: itemStories.meta.argTypes.visible,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the `<a>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the `<a>` element.',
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
    target: { table: { disable: true } },
    rel: { table: { disable: true } },
    download: { table: { disable: true } },
    ariaCurrent: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaLabelledBy: { table: { disable: true } },
    ariaDescribedBy: { table: { disable: true } },
    ariaHidden: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    lang: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    // Rendered as the default slot.
    children: { table: { disable: true } },
    // Emitted as Vue events.
    onClick: { table: { disable: true } },
    onKeyDown: { table: { disable: true } },
    onKeyUp: { table: { disable: true } },
  },
};

export default meta;
type LinkArgs = HeaderNavItemLinkProps & { dataTestId: string };
type LinkTestArgs = LinkArgs & {
  onClick: Mock<(event: MouseEvent) => void>;
  onKeydown: Mock<(event: KeyboardEvent) => void>;
  onKeyup: Mock<(event: KeyboardEvent) => void>;
};
type Story = StoryObj<LinkArgs>;
type TestStory = StoryObj<LinkTestArgs>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { HeaderNav, HeaderNavItemLink, HeaderSection },
    setup: () => ({ args }),
    template: `
      <HeaderSection>
        <HeaderNav label="Primary navigation">
          <HeaderNavItemLink
            :href="args.href"
            :external="args.external"
            :visible="args.visible"
            :id="args.id"
            :class="args.class"
            :style="args.style"
            :data-testid="args.dataTestId"
          >
            {{ args.children }}
          </HeaderNavItemLink>
        </HeaderNav>
      </HeaderSection>
    `,
  }),
};

export const WithRouter: Story = {
  tags: ['skip-playwright'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Nav links that navigate with Vue Router. `RouterLink custom` hands each `HeaderNavItemLink` the `href`, the `navigate` handler and whether its route is active, and the link for the current route has `aria-current="page"`.',
      },
    },
  },
  render: () => ({
    components: { HeaderNav, HeaderNavItemLink, HeaderSection, RouterLink },
    setup() {
      const router = useRouter();
      onMounted(() => router.replace('/home'));
    },
    template: `
      <HeaderSection>
        <HeaderNav label="Primary navigation">
          <RouterLink to="/home" custom v-slot="{ href, navigate, isExactActive }">
            <HeaderNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Home</HeaderNavItemLink>
          </RouterLink>
          <RouterLink to="/services" custom v-slot="{ href, navigate, isExactActive }">
            <HeaderNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Services</HeaderNavItemLink>
          </RouterLink>
          <RouterLink to="/contact" custom v-slot="{ href, navigate, isExactActive }">
            <HeaderNavItemLink visible="lg" :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Contact</HeaderNavItemLink>
          </RouterLink>
        </HeaderNav>
      </HeaderSection>
    `,
  }),
};

export const TestWithRouter: Story = {
  ...WithRouter,
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const home = canvas.getByRole('link', { name: 'Home' });
    const services = canvas.getByRole('link', { name: 'Services' });

    await step('the design system anchors carry the router href', async () => {
      expect(home).toHaveAttribute('href', '/home');
      expect(services).toHaveAttribute('href', '/services');
    });

    await step('the initial route is current', async () => {
      await waitFor(() => expect(home).toHaveAttribute('aria-current', 'page'));
    });

    await step('clicking navigates through the router and moves aria-current', async () => {
      await userEvent.click(services);
      await waitFor(() => expect(services).toHaveAttribute('aria-current', 'page'));
      expect(home).not.toHaveAttribute('aria-current');
      expect(canvas.getAllByRole('link', { current: 'page' })).toHaveLength(1);
    });

    await step('pressing Enter on a focused link navigates and moves aria-current', async () => {
      home.focus();
      expect(home).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(home).toHaveAttribute('aria-current', 'page'));
      expect(canvas.getAllByRole('link', { current: 'page' })).toHaveLength(1);
    });
  },
};

export const TestEvents: TestStory = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: { onClick: fn(), onKeydown: fn(), onKeyup: fn() },
  render: (args) => ({
    components: { HeaderNav, HeaderNavItemLink },
    setup: () => ({ args }),
    template: `
      <HeaderNav label="Primary navigation">
        <HeaderNavItemLink
          :href="args.href"
          :data-testid="args.dataTestId"
          @click="args.onClick"
          @keydown="args.onKeydown"
          @keyup="args.onKeyup"
        >
          Departments
        </HeaderNavItemLink>
      </HeaderNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const link = within(canvasElement).getByTestId(args.dataTestId);

    await step('click emits when the link is clicked', async () => {
      await userEvent.click(link);
      expect(args.onClick).toHaveBeenCalledOnce();
    });

    await step('keydown and keyup emit for a key press on the focused link', async () => {
      link.focus();
      await userEvent.keyboard('a');
      expect(args.onKeydown).toHaveBeenCalledWith(expect.objectContaining({ key: 'a' }));
      expect(args.onKeyup).toHaveBeenCalledWith(expect.objectContaining({ key: 'a' }));
    });
  },
};
