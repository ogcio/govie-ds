import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import * as stories from '@/atoms/storybook/SideNavItemButton.meta';
import argTypes from '@/atoms/storybook/argTypes';
import { MoreVerticalIcon } from '@/icons';
import { GiIconButtonDirective } from '@/IconButton';
import { GiSideNav } from '@/sidenav/SideNav';
import { GiSideNavActionDirective } from '@/sidenav/SideNavAction';
import { GiSideNavItemDirective } from '@/sidenav/SideNavItem';
import { GiSideNavButtonDirective, GiSideNavItemButton } from '@/sidenav/SideNavItemButton';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavItemButton',
  component: GiSideNavItemButton,
  args: {
    ...stories.meta.args,
    itemClick: fn(),
  },
  argTypes: {
    ...stories.meta.argTypes,
    actions: { table: { disable: true } },
    itemClick: {
      control: false,
      description: 'Emits the native click event when the item button is activated.',
      table: { type: { summary: 'EventEmitter<MouseEvent>' } },
    },
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the item button.',
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the button element.',
      table: { type: { summary: 'string | Record<string, string | number | null | undefined>' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe item takes its text as content, and an \`[actions]\` slot holds a trailing action beside it. The \`giSideNavItem\` and \`giSideNavButton\` directives give your own \`button\` the same styling (see [Directive](#directive)).`,
      },
    },
  },
};

export default meta;

type Story = StoryObj;

const imports = [GiSideNav, GiSideNavItemButton];

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  play: async (context) => {
    await stories.Default.play(context);

    await context.step('itemClick emits when the item is clicked', async () => {
      await userEvent.click(within(context.canvasElement).getByTestId(context.args.dataTestId));
      expect(context.args.itemClick).toHaveBeenCalledOnce();
    });
  },
  render: (props) => ({
    props,
    moduleMetadata: { imports },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <gi-side-nav-item-button
          [id]="id"
          [selected]="selected"
          [disabled]="disabled"
          [class]="class"
          [style]="style"
          [ariaCurrent]="ariaCurrent"
          [ariaLabel]="ariaLabel"
          [ariaHidden]="ariaHidden"
          [tabIndex]="tabIndex"
          [dataTestId]="dataTestId"
          (itemClick)="itemClick($event)"
        >
          Overview
        </gi-side-nav-item-button>
      </gi-side-nav>
    `,
  }),
};

export const Selected: Story = {
  ...stories.Selected,
  tags: ['skip-playwright'],
  render: (props) => ({
    props,
    moduleMetadata: { imports },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <gi-side-nav-item-button
          [id]="id"
          [selected]="selected"
          [disabled]="disabled"
          [class]="class"
          [style]="style"
          [ariaCurrent]="ariaCurrent"
          [ariaLabel]="ariaLabel"
          [ariaHidden]="ariaHidden"
          [tabIndex]="tabIndex"
          [dataTestId]="dataTestId"
          (itemClick)="itemClick($event)"
        >
          Overview
        </gi-side-nav-item-button>
      </gi-side-nav>
    `,
  }),
};

export const Directive: Story = {
  tags: ['skip-playwright'],
  args: { itemClick: fn() },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'An item built from your own `button` with `giSideNavButton`, inside an `li` with `giSideNavItem`. `giSideNavButton` takes `selected` and `disabled`. The directive doesn\'t set `aria-current`, so the active item needs `aria-current="page"`. A sibling with `giSideNavAction` is the trailing action.',
      },
    },
  },
  render: (props) => ({
    props: { ...props, current: 'overview' },
    moduleMetadata: {
      imports: [
        GiSideNav,
        GiSideNavItemDirective,
        GiSideNavButtonDirective,
        GiSideNavActionDirective,
        GiIconButtonDirective,
        MoreVerticalIcon,
      ],
    },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <li giSideNavItem>
          <button
            giSideNavButton
            [attr.aria-current]="current === 'overview' ? 'page' : null"
            (click)="current = 'overview'; itemClick($event)"
          >
            Overview
          </button>
        </li>
        <li giSideNavItem>
          <button
            giSideNavButton
            [attr.aria-current]="current === 'reports' ? 'page' : null"
            (click)="current = 'reports'; itemClick($event)"
          >
            Reports
          </button>
          <div giSideNavAction>
            <button giIconButton variant="flat" appearance="dark" size="sm" aria-label="Reports action">
              <gi-more-vertical-icon />
            </button>
          </div>
        </li>
        <li giSideNavItem>
          <button giSideNavButton disabled>Archived</button>
        </li>
      </gi-side-nav>
    `,
  }),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole('button', { name: 'Overview' });
    const reports = canvas.getByRole('button', { name: 'Reports' });

    await step('the consumer buttons render as plain buttons', async () => {
      expect(overview).toHaveAttribute('type', 'button');
      expect(overview).toHaveAttribute('aria-current', 'page');
      expect(canvas.getByRole('button', { name: 'Archived' })).toBeDisabled();
    });

    await step('native click moves aria-current', async () => {
      await userEvent.click(reports);
      expect(args.itemClick).toHaveBeenCalledOnce();
      expect(reports).toHaveAttribute('aria-current', 'page');
      expect(overview).not.toHaveAttribute('aria-current');
    });

    await step('the action renders beside the button, outside it', async () => {
      const action = canvas.getByRole('button', { name: 'Reports action' });
      expect(reports).not.toContainElement(action);
      expect(action).toBeVisible();
    });
  },
};
