import { RouterLink, RouterLinkActive } from '@angular/router';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import * as stories from '@/atoms/storybook/SideNavItemLink.meta';
import argTypes from '@/atoms/storybook/argTypes';
import { MoreVerticalIcon } from '@/icons';
import { GiIconButtonDirective } from '@/IconButton';
import { GiSideNav } from '@/sidenav/SideNav';
import { GiSideNavActionDirective } from '@/sidenav/SideNavAction';
import { GiSideNavItemDirective } from '@/sidenav/SideNavItem';
import { GiSideNavItemLink, GiSideNavLinkDirective } from '@/sidenav/SideNavItemLink';
import { withRouter } from '@/stories/router';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavItemLink',
  component: GiSideNavItemLink,
  args: {
    ...stories.meta.args,
    // preventDefault stops the click navigating the Storybook iframe
    itemClick: fn((event: MouseEvent) => event.preventDefault()),
  },
  argTypes: {
    ...stories.meta.argTypes,
    itemClick: {
      control: false,
      description: 'Emits the native click event when the link is activated.',
      table: { type: { summary: 'EventEmitter<MouseEvent>' } },
    },
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the anchor element.',
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the anchor element.',
      table: { type: { summary: 'string | Record<string, string | number | null | undefined>' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe link takes its text as content, and an \`[actions]\` slot holds a trailing action beside it. The \`giSideNavItem\` and \`giSideNavLink\` directives give your own anchor the same styling, for example one with \`routerLink\` (see [Directive](#directive) and [With Router](#with-router)).`,
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  play: async (context) => {
    await stories.Default.play(context);

    await context.step('itemClick emits when the link is clicked', async () => {
      await userEvent.click(within(context.canvasElement).getByTestId(context.args.dataTestId));
      expect(context.args.itemClick).toHaveBeenCalledOnce();
    });
  },
  render: (props) => ({
    props,
    moduleMetadata: { imports: [GiSideNav, GiSideNavItemLink] },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <gi-side-nav-item-link
          [href]="href"
          [id]="id"
          [selected]="selected"
          [external]="external"
          [target]="target"
          [rel]="rel"
          [download]="download"
          [class]="class"
          [style]="style"
          [ariaCurrent]="ariaCurrent"
          [ariaLabel]="ariaLabel"
          [ariaLabelledBy]="ariaLabelledBy"
          [ariaDescribedBy]="ariaDescribedBy"
          [ariaHidden]="ariaHidden"
          [tabIndex]="tabIndex"
          [lang]="lang"
          [dataTestId]="dataTestId"
          (itemClick)="itemClick($event)"
        >
          Homepage
        </gi-side-nav-item-link>
      </gi-side-nav>
    `,
  }),
};

export const Selected: Story = {
  ...stories.Selected,
  tags: ['skip-playwright'],
  parameters: { ...stories.Selected.parameters, controls: { disable: true } },
  render: (props) => ({
    props,
    moduleMetadata: { imports: [GiSideNav, GiSideNavItemLink] },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <gi-side-nav-item-link
          [href]="href"
          [id]="id"
          [selected]="selected"
          [ariaCurrent]="ariaCurrent"
          [dataTestId]="dataTestId"
        >
          Homepage
        </gi-side-nav-item-link>
      </gi-side-nav>
    `,
  }),
};

export const Directive: Story = {
  tags: ['skip-playwright'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'An item built from your own `a` with `giSideNavLink`, inside an `li` with `giSideNavItem`. The directive doesn\'t set `aria-current`, so the current link needs `aria-current="page"`. A sibling with `giSideNavAction` is the trailing action.',
      },
    },
  },
  render: (_props) => ({
    moduleMetadata: {
      imports: [
        GiSideNav,
        GiSideNavItemDirective,
        GiSideNavLinkDirective,
        GiSideNavActionDirective,
        GiIconButtonDirective,
        MoreVerticalIcon,
      ],
    },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <li giSideNavItem>
          <a giSideNavLink href="#" (click)="$event.preventDefault()" aria-current="page">Homepage</a>
        </li>
        <li giSideNavItem>
          <a giSideNavLink href="#" (click)="$event.preventDefault()">Services</a>
          <div giSideNavAction>
            <button giIconButton variant="flat" appearance="dark" size="sm" aria-label="Services action">
              <gi-more-vertical-icon />
            </button>
          </div>
        </li>
        <li giSideNavItem>
          <a giSideNavLink href="#" (click)="$event.preventDefault()">Contact</a>
        </li>
      </gi-side-nav>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const services = canvas.getByRole('link', { name: 'Services' });

    await step('the consumer anchors render inside list items', async () => {
      for (const name of ['Homepage', 'Services', 'Contact']) {
        expect(canvas.getByRole('link', { name }).parentElement?.tagName).toBe('LI');
      }
    });

    await step('aria-current marks the current page', async () => {
      expect(canvas.getByRole('link', { current: 'page' })).toHaveAccessibleName('Homepage');
    });

    await step('the action renders beside the link, outside it', async () => {
      const action = canvas.getByRole('button', { name: 'Services action' });
      expect(services).not.toContainElement(action);
      expect(action).toBeVisible();
    });
  },
};

export const WithRouter: Story = {
  tags: ['skip-playwright'],
  decorators: [withRouter(['', 'overview', 'reports', 'settings'], { initialUrl: 'overview' })],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`giSideNavLink` works on the same `a` as `routerLink`, inside an `li` with `giSideNavItem`. `routerLinkActive` with `ariaCurrentWhenActive="page"` lets the router set `aria-current="page"` on the active link.',
      },
    },
  },
  render: (_props) => ({
    moduleMetadata: {
      imports: [GiSideNav, GiSideNavItemDirective, GiSideNavLinkDirective, RouterLink, RouterLinkActive],
    },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <li giSideNavItem>
          <a giSideNavLink routerLink="/overview" routerLinkActive ariaCurrentWhenActive="page">Overview</a>
        </li>
        <li giSideNavItem>
          <a giSideNavLink routerLink="/reports" routerLinkActive ariaCurrentWhenActive="page">Reports</a>
        </li>
        <li giSideNavItem>
          <a giSideNavLink routerLink="/settings" routerLinkActive ariaCurrentWhenActive="page">Settings</a>
        </li>
      </gi-side-nav>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole('link', { name: 'Overview' });
    const reports = canvas.getByRole('link', { name: 'Reports' });

    await step('the consumer anchors carry the router href', async () => {
      expect(overview).toHaveAttribute('href', '#/overview');
      expect(reports).toHaveAttribute('href', '#/reports');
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
