import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { onMounted, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import * as stories from '../atoms/storybook/SideNav.meta';
import argTypes from '../atoms/storybook/argTypes';
import { Box, H2, IconButton, SideNav, SideNavGroup, SideNavHeading, SideNavItem, SideNavItemLink } from '../index';
import { MailIcon, MoreVerticalIcon } from '../icons';
import { withPreventNavigation } from './utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNav',
  component: SideNav,
  decorators: [withPreventNavigation],
  argTypes: {
    ...stories.meta.argTypes,
    // Native attributes on the `<nav>`, covered by the "HTML attributes" row.
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaLabelledBy: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    class: {
      ...argTypes.class,
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      table: { type: { summary: 'string | object | array' } },
    },
    htmlAttributes: {
      name: 'HTML attributes',
      control: false,
      description:
        'Any other attribute, such as `aria-label`, `id` or `data-testid`, is passed to the `<nav>` element.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe navigation takes \`SideNavHeading\`, \`SideNavGroup\`, \`SideNavItem\` and \`SideNavItemLink\` as content. Link items work with Vue Router through \`RouterLink custom\` (see [With Router](#with-router)).`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  render: () => ({
    components: {
      Box,
      IconButton,
      MailIcon,
      MoreVerticalIcon,
      SideNav,
      SideNavGroup,
      SideNavHeading,
      SideNavItem,
      SideNavItemLink,
    },
    setup() {
      const current = ref('overview');
      const inboxOpen = ref(true);
      return { current, inboxOpen };
    },
    template: `
      <SideNav aria-label="Side navigation" data-testid="basic-nav" class="gi-max-w-xs">
        <SideNavHeading>Messages</SideNavHeading>
        <SideNavGroup v-model:open="inboxOpen">
          <template #label>
            <Box class="gi-flex gi-gap-1">
              <MailIcon />
              Inbox
            </Box>
          </template>
          <SideNavItem
            :aria-current="current === 'primary' ? 'page' : undefined"
            @click="current = 'primary'"
          >
            Primary
          </SideNavItem>
          <SideNavItem
            :aria-current="current === 'social' ? 'page' : undefined"
            @click="current = 'social'"
          >
            Social
          </SideNavItem>
          <SideNavItem disabled>Promotions</SideNavItem>
        </SideNavGroup>
        <SideNavHeading>Utilities</SideNavHeading>
        <SideNavItem
          :aria-current="current === 'overview' ? 'page' : undefined"
          @click="current = 'overview'"
        >
          Overview
        </SideNavItem>
        <SideNavItemLink
          href="#"
          :aria-current="current === 'homepage' ? 'page' : undefined"
          @click="current = 'homepage'"
        >
          Homepage
        </SideNavItemLink>
        <SideNavItem
          :aria-current="current === 'reports' ? 'page' : undefined"
          @click="current = 'reports'"
        >
          Reports
        </SideNavItem>
        <SideNavItem
          :aria-current="current === 'settings' ? 'page' : undefined"
          @click="current = 'settings'"
        >
          Settings
          <template #actions>
            <IconButton variant="flat" appearance="dark" size="sm" aria-label="Settings action">
              <MoreVerticalIcon />
            </IconButton>
          </template>
        </SideNavItem>
      </SideNav>
    `,
  }),
};

export const WithActions: Story = {
  ...stories.WithActions,
  tags: ['skip-playwright'],
  render: () => ({
    components: {
      IconButton,
      MoreVerticalIcon,
      SideNav,
      SideNavGroup,
      SideNavItem,
      SideNavItemLink,
    },
    setup() {
      const current = ref('');
      const inboxOpen = ref(true);
      return { current, inboxOpen };
    },
    template: `
      <SideNav aria-label="Side navigation" data-testid="sidenav-with-actions" class="gi-max-w-xs">
        <SideNavGroup v-model:open="inboxOpen">
          <template #label>Inbox</template>
          <template #actions>
            <IconButton
              variant="flat"
              appearance="dark"
              size="sm"
              aria-label="Inbox action"
            >
              <MoreVerticalIcon />
            </IconButton>
          </template>
          <SideNavItem
            :aria-current="current === 'primary' ? 'page' : undefined"
            @click="current = 'primary'"
          >
            Primary
          </SideNavItem>
        </SideNavGroup>
        <SideNavItem
          :aria-current="current === 'overview' ? 'page' : undefined"
          @click="current = 'overview'"
        >
          Overview
          <template #actions>
            <IconButton
              variant="flat"
              appearance="dark"
              size="sm"
              aria-label="Overview action"
            >
              <MoreVerticalIcon />
            </IconButton>
          </template>
        </SideNavItem>
        <SideNavItemLink
          href="#"
          :aria-current="current === 'homepage' ? 'page' : undefined"
          @click="current = 'homepage'"
        >
          Homepage
          <template #actions>
            <IconButton
              variant="flat"
              appearance="dark"
              size="sm"
              aria-label="Homepage action"
            >
              <MoreVerticalIcon />
            </IconButton>
          </template>
        </SideNavItemLink>
      </SideNav>
    `,
  }),
};

export const WithRouter: Story = {
  tags: ['skip-playwright'],
  args: {
    dataTestId: 'sidenav-with-router',
    ariaLabel: undefined,
    ariaLabelledBy: 'sidenav-with-router-label',
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'A full navigation of router links, labelled by the visible heading above it. The link for the current route is marked as the current page.',
      },
    },
  },
  render: () => ({
    components: { H2, RouterLink, SideNav, SideNavItemLink },
    setup() {
      const router = useRouter();
      onMounted(() => router.replace('/inbox'));
    },
    template: `
      <H2 id="sidenav-with-router-label" size="sm">Service navigation</H2>
      <SideNav aria-labelledby="sidenav-with-router-label" data-testid="sidenav-with-router" class="gi-max-w-xs">
        <RouterLink to="/inbox" custom v-slot="{ href, navigate, isExactActive }">
          <SideNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Inbox</SideNavItemLink>
        </RouterLink>
        <RouterLink to="/sent" custom v-slot="{ href, navigate, isExactActive }">
          <SideNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Sent</SideNavItemLink>
        </RouterLink>
        <RouterLink to="/drafts" custom v-slot="{ href, navigate, isExactActive }">
          <SideNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Drafts</SideNavItemLink>
        </RouterLink>
        <RouterLink to="/promotions" custom v-slot="{ href, navigate, isExactActive }">
          <SideNavItemLink :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">Promotions</SideNavItemLink>
        </RouterLink>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('URLs from RouterLink match', () => {
      for (const name of ['Inbox', 'Sent', 'Drafts', 'Promotions']) {
        const link = canvas.getByRole('link', { name });
        expect(link).toHaveAttribute('href', `/${name.toLowerCase()}`);
      }
    });
    await step('aria-current set to initial url', async () => {
      await waitFor(() => expect(canvas.getByRole('link', { current: 'page' })).toHaveAccessibleName('Inbox'));
    });
  },
};

export const TestWithRouter: Story = {
  ...WithRouter,
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const nav = await canvas.findByRole('navigation', { name: 'Service navigation' });
    const scoped = within(nav);

    await waitFor(() => expect(scoped.getByRole('link', { name: 'Inbox' })).toHaveAttribute('aria-current', 'page'));

    await step('click moves aria-current', async () => {
      await userEvent.click(scoped.getByRole('link', { name: 'Sent' }));
      await waitFor(() => expect(scoped.getByRole('link', { name: 'Sent' })).toHaveAttribute('aria-current', 'page'));
      await expect(scoped.getByRole('link', { name: 'Inbox' })).not.toHaveAttribute('aria-current');
      await expect(scoped.getAllByRole('link', { current: 'page' })).toHaveLength(1);
    });
    await step('keyboard activation', async () => {
      const promotions = scoped.getByRole('link', { name: 'Promotions' });
      promotions.focus();
      await expect(promotions).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(promotions).toHaveAttribute('aria-current', 'page'));
    });
  },
};

export const Expandable: Story = {
  ...stories.Expandable,
  tags: ['skip-playwright'],
  render: () => ({
    components: {
      SideNav,
      SideNavGroup,
      SideNavItem,
    },
    setup() {
      const inboxOpen = ref(true);
      const projectsOpen = ref(false);
      return { inboxOpen, projectsOpen };
    },
    template: `
      <SideNav aria-label="Side navigation" data-testid="expandable-nav" class="gi-max-w-xs">
        <SideNavGroup v-model:open="inboxOpen">
          <template #label>Inbox</template>
          <SideNavItem>Primary</SideNavItem>
          <SideNavItem>Social</SideNavItem>
        </SideNavGroup>
        <SideNavGroup :open="projectsOpen" @update:open="projectsOpen = $event">
          <template #label>Projects</template>
          <SideNavItem>Active</SideNavItem>
          <SideNavItem>Archived</SideNavItem>
        </SideNavGroup>
      </SideNav>
    `,
  }),
};

export const WithHeadings: Story = {
  ...stories.WithHeadings,
  parameters: {
    ...stories.WithHeadings.parameters,
    docs: {
      description: {
        // Vue templates write these as the kebab-case attributes.
        story: stories.WithHeadings.parameters.docs.description.story
          .replace('`ariaLabelledBy`', '`aria-labelledby`')
          .replace('`ariaLabel`', '`aria-label`'),
      },
    },
  },
  render: () => ({
    components: {
      H2,
      SideNav,
      SideNavHeading,
      SideNavItem,
    },
    setup() {
      const current = ref('overview');
      return { current };
    },
    template: `
      <H2 id="sidenav-with-headings-label" size="sm">Service navigation</H2>
      <SideNav aria-labelledby="sidenav-with-headings-label" data-testid="sidenav-with-headings" class="gi-max-w-xs">
        <SideNavHeading>Messages</SideNavHeading>
        <SideNavItem
          :aria-current="current === 'inbox' ? 'page' : undefined"
          @click="current = 'inbox'"
        >
          Inbox
        </SideNavItem>
        <SideNavItem
          :aria-current="current === 'sent' ? 'page' : undefined"
          @click="current = 'sent'"
        >
          Sent
        </SideNavItem>
        <SideNavHeading>Workspace</SideNavHeading>
        <SideNavItem
          :aria-current="current === 'overview' ? 'page' : undefined"
          @click="current = 'overview'"
        >
          Overview
        </SideNavItem>
        <SideNavItem
          :aria-current="current === 'reports' ? 'page' : undefined"
          @click="current = 'reports'"
        >
          Reports
        </SideNavItem>
        <SideNavHeading>Account</SideNavHeading>
        <SideNavItem
          :aria-current="current === 'settings' ? 'page' : undefined"
          @click="current = 'settings'"
        >
          Settings
        </SideNavItem>
      </SideNav>
    `,
  }),
};

/**
 * The Vue wrappers set `inheritAttrs: false` and forward attributes to the interactive element, not its list item.
 * This checks where `class` and other attributes land on each member of the family.
 */
export const TestAttributeFallthrough: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  render: () => ({
    components: { SideNav, SideNavGroup, SideNavHeading, SideNavItem, SideNavItemLink },
    setup: () => ({ open: ref(true) }),
    template: `
      <SideNav aria-label="Side navigation" class="consumer-nav" data-testid="nav">
        <SideNavHeading class="consumer-heading" data-testid="heading">Messages</SideNavHeading>
        <SideNavGroup v-model:open="open" class="consumer-group" data-testid="group" data-extra="group">
          <template #label>Inbox</template>
          <SideNavItem class="consumer-item" data-testid="item" data-extra="item">
            Primary
          </SideNavItem>
        </SideNavGroup>
        <SideNavItemLink href="#" class="consumer-link" data-testid="link" data-extra="link">
          Homepage
        </SideNavItemLink>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('the class merges onto the nav', async () => {
      const nav = canvas.getByTestId('nav');
      expect(nav.tagName).toBe('NAV');
      expect(nav).toHaveClass('consumer-nav');
    });

    await step('the heading class lands on the heading, not its list item', async () => {
      const heading = canvas.getByTestId('heading');
      expect(heading.tagName).toBe('H5');
      expect(heading).toHaveClass('consumer-heading');
      expect(heading.closest('li')).not.toHaveClass('consumer-heading');
    });

    for (const [testId, tag, className] of [
      ['group', 'BUTTON', 'consumer-group'],
      ['item', 'BUTTON', 'consumer-item'],
      ['link', 'A', 'consumer-link'],
    ] as const) {
      await step(`${testId} attributes land on the ${tag.toLowerCase()}, not its list item`, async () => {
        const element = canvas.getByTestId(testId);
        const listItem = element.closest('li') as HTMLElement;
        expect(element.tagName).toBe(tag);
        expect(element).toHaveClass(className);
        expect(element).toHaveAttribute('data-extra', testId);
        expect(listItem).not.toHaveClass(className);
        expect(listItem).not.toHaveAttribute('data-extra');
      });
    }
  },
};
