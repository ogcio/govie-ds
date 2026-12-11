import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, within } from 'storybook/test';
import { onMounted, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import * as stories from '../../atoms/storybook/Header.meta';
import argTypes from '../../atoms/storybook/argTypes';
import {
  Box,
  Divider,
  Header,
  type HeaderProps,
  HeaderLogo,
  HeaderNav,
  HeaderNavItem,
  HeaderNavItemLink,
  HeaderNavItemSeparator,
  HeaderSection,
  HeaderTitle,
  Link,
  Stack,
  Text,
} from '../../index';
import { InfoIcon, LogoutIcon, MenuIcon, MicIcon, SearchIcon } from '../../icons';
import { LogoBlack, LogoHarpBlack, LogoHarpWhite, LogoWhite } from '../../logos';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/Header',
  component: Header,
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
      description: 'This component also supports all native `<header>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the `<header>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaLabelledBy: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    // Rendered as the default slot.
    children: { table: { disable: true } },
  },
  parameters: {
    ...stories.meta.parameters,
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<HeaderProps & { dataTestId: string }>;

const components = {
  Divider,
  Header,
  HeaderLogo,
  HeaderNav,
  HeaderNavItem,
  HeaderNavItemLink,
  HeaderNavItemSeparator,
  HeaderSection,
  HeaderTitle,
  InfoIcon,
  Link,
  LogoBlack,
  LogoHarpBlack,
  LogoHarpWhite,
  LogoWhite,
  LogoutIcon,
  MenuIcon,
  MicIcon,
  SearchIcon,
  Stack,
  Text,
};

export const Default: Story = {
  ...stories.Default,
  render: (args) => ({
    components,
    setup: () => ({ args, menuOpen: ref(false) }),
    template: `
      <Header
        :id="args.id"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <HeaderSection variant="utility" appearance="default">
          <HeaderNav label="Utility navigation" class="gi-text-sm">
            <HeaderNavItemLink aria-label="Switch to Gaeilge" href="#">Gaeilge</HeaderNavItemLink>
            <HeaderNavItemLink aria-label="Switch to English" href="#">English</HeaderNavItemLink>
          </HeaderNav>
          <Stack direction="row" class="gi-text-center gi-items-center gi-py-1">
            <Text size="sm" class="gi-px-1">Hello Saoirse</Text>
            <Divider orientation="vertical" class="gi-my-1 gi-mx-1" />
            <Link
              appearance="light"
              class="gi-py-1 gi-px-2 hover:gi-bg-black hover:gi-bg-opacity-20"
              href="#"
              aria-label="Log out"
            >
              <LogoutIcon :size="16" />
            </Link>
          </Stack>
        </HeaderSection>
        <HeaderSection appearance="default">
          <HeaderLogo>
            <Link appearance="light" href="#" aria-label="Gov.ie home">
              <LogoWhite :size="132" class="gi-hidden md:gi-block" />
              <LogoHarpWhite :size="32" class="gi-block md:gi-hidden" />
            </Link>
          </HeaderLogo>
          <HeaderTitle>Title</HeaderTitle>
          <HeaderNav label="Primary navigation">
            <HeaderNavItemLink visible="lg" href="#">Departments</HeaderNavItemLink>
            <HeaderNavItemLink visible="lg" href="#">Services</HeaderNavItemLink>
            <HeaderNavItemSeparator visible="md" />
            <HeaderNavItem visible="md">FAQ <InfoIcon /></HeaderNavItem>
            <HeaderNavItem visible="md">Search <SearchIcon /></HeaderNavItem>
            <HeaderNavItem visible="md">Language <MicIcon /></HeaderNavItem>
            <HeaderNavItem
              :visible="{ base: true, md: false }"
              :aria-expanded="menuOpen"
              @click="menuOpen = !menuOpen"
            >
              Menu <MenuIcon />
            </HeaderNavItem>
          </HeaderNav>
        </HeaderSection>
      </Header>
    `,
  }),
};

export const Light: Story = {
  ...stories.Default,
  args: { ...stories.Default.args, id: 'header-light' },
  // Default's play checks structure only, which the light appearance doesn't change.
  play: undefined,
  parameters: {
    docs: {
      description: {
        story:
          'Same complete header layout rendered with the light section appearance. Sections use a light surface and dark text, paired with the dark Gov.ie logo, so the header can sit on pale page backgrounds.',
      },
    },
  },
  render: (args) => ({
    components,
    setup: () => ({ args, menuOpen: ref(false) }),
    template: `
      <Header
        :id="args.id"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <HeaderSection variant="utility" appearance="light">
          <HeaderNav label="Utility navigation" class="gi-text-sm">
            <HeaderNavItemLink aria-label="Switch to Gaeilge" href="#">Gaeilge</HeaderNavItemLink>
            <HeaderNavItemLink aria-label="Switch to English" href="#">English</HeaderNavItemLink>
          </HeaderNav>
          <Stack direction="row" class="gi-text-center gi-items-center gi-py-1">
            <Text size="sm" class="gi-px-1">Hello Saoirse</Text>
            <Divider orientation="vertical" class="gi-my-1 gi-mx-1" />
            <Link
              class="gi-py-1 gi-px-2 hover:gi-bg-black hover:gi-bg-opacity-10"
              href="#"
              aria-label="Log out"
            >
              <LogoutIcon :size="16" />
            </Link>
          </Stack>
        </HeaderSection>
        <HeaderSection appearance="light">
          <HeaderLogo>
            <Link href="#" aria-label="Gov.ie home">
              <LogoBlack :size="132" class="gi-hidden md:gi-block" />
              <LogoHarpBlack :size="32" class="gi-block md:gi-hidden" />
            </Link>
          </HeaderLogo>
          <HeaderTitle>Light Mode Title</HeaderTitle>
          <HeaderNav label="Primary navigation">
            <HeaderNavItemLink visible="lg" href="#">Departments</HeaderNavItemLink>
            <HeaderNavItemLink visible="lg" href="#">Services</HeaderNavItemLink>
            <HeaderNavItemSeparator visible="md" />
            <HeaderNavItem visible="md">FAQ <InfoIcon /></HeaderNavItem>
            <HeaderNavItem visible="md">Search <SearchIcon /></HeaderNavItem>
            <HeaderNavItem visible="md">Language <MicIcon /></HeaderNavItem>
            <HeaderNavItem
              :visible="{ base: true, md: false }"
              :aria-expanded="menuOpen"
              @click="menuOpen = !menuOpen"
            >
              Menu <MenuIcon />
            </HeaderNavItem>
          </HeaderNav>
        </HeaderSection>
      </Header>
    `,
  }),
};

export const TitleAndLogoAsLinks: Story = {
  tags: ['skip-playwright'],
  args: { id: 'header-title-and-logo-as-links' },
  parameters: {
    docs: {
      description: {
        story:
          '`HeaderLogo` and `HeaderTitle` each wrap a `Link`, so the branding and the service name both lead back to the service home page.',
      },
    },
  },
  render: (args) => ({
    components,
    setup: () => ({ args }),
    template: `
      <Header
        :id="args.id"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <HeaderSection class="!gi-justify-start">
          <HeaderLogo>
            <Link href="#" appearance="light" aria-label="Gov.ie home">
              <LogoWhite :size="132" />
            </Link>
          </HeaderLogo>
          <HeaderTitle>
            <Link href="#" appearance="light">Title as a link</Link>
          </HeaderTitle>
        </HeaderSection>
      </Header>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('logo and title are links', async () => {
      expect(canvas.getByRole('link', { name: /gov\.ie home/i })).toBeInTheDocument();
      expect(canvas.getByRole('link', { name: /title as a link/i })).toBeInTheDocument();
    });
  },
};

export const Desktop: Story = {
  args: { id: 'header-desktop' },
  tags: ['skip-playwright'],
  decorators: [
    // Keeps the full desktop layout, utility bar included, at any preview width.
    (story) => ({
      components: { story, Box },
      template: `
        <Box class="gi-w-full gi-overflow-x-scroll [&_.gi-header-section]:!gi-block">
          <Box class="gi-min-w-[1024px]"><story /></Box>
        </Box>
      `,
    }),
  ],
  parameters: {
    docs: {
      description: {
        story:
          'The full desktop layout at any preview width. The utility bar stays visible and every nav item shows, with none collapsed into a Menu control.',
      },
    },
  },
  render: (args) => ({
    components,
    setup: () => ({ args }),
    template: `
      <Header
        :id="args.id"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <HeaderSection variant="utility">
          <HeaderNav label="Utility navigation" class="gi-text-sm">
            <HeaderNavItemLink aria-label="Switch to Gaeilge" href="#">Gaeilge</HeaderNavItemLink>
            <HeaderNavItemLink aria-label="Switch to English" href="#">English</HeaderNavItemLink>
          </HeaderNav>
          <Stack direction="row" class="gi-text-center gi-items-center gi-py-1">
            <Text size="sm" class="gi-px-1">Hello Saoirse</Text>
            <Divider orientation="vertical" class="gi-my-1 gi-mx-1" />
            <Link
              appearance="light"
              class="gi-py-1 gi-px-2 hover:gi-bg-black hover:gi-bg-opacity-20"
              href="#"
              aria-label="Log out"
            >
              <LogoutIcon :size="16" />
            </Link>
          </Stack>
        </HeaderSection>
        <HeaderSection>
          <HeaderLogo>
            <Link appearance="light" href="#" aria-label="Gov.ie home">
              <LogoWhite :size="132" />
            </Link>
          </HeaderLogo>
          <HeaderTitle>Title</HeaderTitle>
          <HeaderNav label="Primary navigation">
            <HeaderNavItemLink href="#">Departments</HeaderNavItemLink>
            <HeaderNavItemLink href="#">Services</HeaderNavItemLink>
            <HeaderNavItemSeparator />
            <HeaderNavItem>FAQ <InfoIcon /></HeaderNavItem>
            <HeaderNavItem>Search <SearchIcon /></HeaderNavItem>
            <HeaderNavItem>Language <MicIcon /></HeaderNavItem>
          </HeaderNav>
        </HeaderSection>
      </Header>
    `,
  }),
};

export const MobileView: Story = {
  args: { id: 'header-mobile-view' },
  tags: ['skip-playwright'],
  globals: { viewport: { value: 'mobile2' } },
  decorators: [
    // Hides the utility bar and narrows the header to a phone width, whatever the preview width.
    (story) => ({
      components: { story, Box },
      template: `
        <Box class="gi-w-full [&_.gi-header-section.gi-hidden]:!gi-hidden">
          <Box class="gi-max-w-[414px] gi-mx-auto"><story /></Box>
        </Box>
      `,
    }),
  ],
  parameters: {
    docs: {
      description: {
        story:
          'Compact mobile header for narrow viewports. The utility bar is hidden, and the primary actions collapse into a Menu control.',
      },
    },
  },
  render: (args) => ({
    components,
    setup: () => ({ args, menuOpen: ref(false) }),
    template: `
      <Header
        :id="args.id"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <HeaderSection variant="utility">
          <HeaderNav label="Utility navigation" class="gi-text-sm">
            <HeaderNavItemLink aria-label="Switch to Gaeilge" href="#">Gaeilge</HeaderNavItemLink>
            <HeaderNavItemLink aria-label="Switch to English" href="#">English</HeaderNavItemLink>
          </HeaderNav>
        </HeaderSection>
        <HeaderSection>
          <HeaderLogo>
            <Link appearance="light" href="#" aria-label="Gov.ie home">
              <LogoHarpWhite class="gi-h-10" />
            </Link>
          </HeaderLogo>
          <HeaderTitle>Title</HeaderTitle>
          <HeaderNav label="Primary navigation">
            <HeaderNavItem :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
              Menu <MenuIcon />
            </HeaderNavItem>
          </HeaderNav>
        </HeaderSection>
      </Header>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('the menu trigger is a button', async () => {
      expect(canvas.getByRole('button', { name: /menu/i })).toBeInTheDocument();
    });
  },
};

export const WithRouter: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Complete header whose logo and nav links navigate with Vue Router through `RouterLink custom`. The HeaderNavItemLink [With Router story](?path=/docs/navigation-header-headernavitemlink--docs#with-router) shows the wiring in detail.',
      },
    },
  },
  render: () => ({
    components: { ...components, RouterLink },
    setup() {
      const router = useRouter();
      onMounted(() => router.replace('/departments'));
      return { menuOpen: ref(false) };
    },
    template: `
      <Header aria-label="Site header">
        <HeaderSection variant="utility">
          <HeaderNav label="Utility navigation" class="gi-text-sm">
            <RouterLink :to="{ query: { lang: 'ga' } }" custom v-slot="{ href, navigate }">
              <HeaderNavItemLink :href="href" aria-label="Switch to Gaeilge" @click="navigate">Gaeilge</HeaderNavItemLink>
            </RouterLink>
            <RouterLink :to="{ query: { lang: 'en' } }" custom v-slot="{ href, navigate }">
              <HeaderNavItemLink :href="href" aria-label="Switch to English" @click="navigate">English</HeaderNavItemLink>
            </RouterLink>
          </HeaderNav>
        </HeaderSection>
        <HeaderSection>
          <HeaderLogo>
            <RouterLink to="/" custom v-slot="{ href, navigate }">
              <Link appearance="light" :href="href" aria-label="Gov.ie home" @click="navigate">
                <LogoWhite :size="132" class="gi-hidden md:gi-block" />
                <LogoHarpWhite :size="32" class="gi-block md:gi-hidden" />
              </Link>
            </RouterLink>
          </HeaderLogo>
          <HeaderTitle>Title</HeaderTitle>
          <HeaderNav label="Primary navigation">
            <RouterLink to="/departments" custom v-slot="{ href, navigate, isExactActive }">
              <HeaderNavItemLink visible="lg" :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">
                Departments
              </HeaderNavItemLink>
            </RouterLink>
            <RouterLink to="/services" custom v-slot="{ href, navigate, isExactActive }">
              <HeaderNavItemLink visible="lg" :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="navigate">
                Services
              </HeaderNavItemLink>
            </RouterLink>
            <HeaderNavItemSeparator visible="md" />
            <HeaderNavItem visible="md">FAQ <InfoIcon /></HeaderNavItem>
            <HeaderNavItem visible="md">Search <SearchIcon /></HeaderNavItem>
            <HeaderNavItem visible="md">Language <MicIcon /></HeaderNavItem>
            <HeaderNavItem
              :visible="{ base: true, md: false }"
              :aria-expanded="menuOpen"
              @click="menuOpen = !menuOpen"
            >
              Menu <MenuIcon />
            </HeaderNavItem>
          </HeaderNav>
        </HeaderSection>
      </Header>
    `,
  }),
};
