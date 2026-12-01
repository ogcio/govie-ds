import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn } from 'storybook/test';
import * as stories from '@/atoms/storybook/SideNavGroup.meta';
import argTypes from '@/atoms/storybook/argTypes';
import { GiSideNav } from '@/sidenav/SideNav';
import { GiSideNavGroup } from '@/sidenav/SideNavGroup';
import { GiSideNavItemButton } from '@/sidenav/SideNavItemButton';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavGroup',
  component: GiSideNavGroup,
  args: {
    ...stories.meta.args,
    openChange: fn(),
  },
  argTypes: {
    ...stories.meta.argTypes,
    label: {
      ...stories.meta.argTypes.label,
      description: 'Text of the group header button.',
      table: { type: { summary: 'string' } },
    },
    openChange: {
      control: false,
      description: 'Emits the new `open` value when the header button is activated.',
      table: { type: { summary: 'EventEmitter<boolean>' } },
    },
    actions: { table: { disable: true } },
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the group header button.',
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the group header button.',
      table: { type: { summary: 'string | Record<string, string | number | null | undefined>' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe group takes \`gi-side-nav-item-button\` and \`gi-side-nav-item-link\` entries as content. A \`[label]\` slot replaces the \`label\` text, for example with an icon or a counter, and an \`[actions]\` slot holds a trailing action beside the header.`,
      },
    },
  },
};

export default meta;

type Story = StoryObj;

const imports = [GiSideNav, GiSideNavGroup, GiSideNavItemButton];

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (props) => ({
    props,
    moduleMetadata: { imports },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <gi-side-nav-group
          [open]="open"
          (openChange)="openChange($event)"
          [label]="label"
          [disabled]="disabled"
          [id]="id"
          [class]="class"
          [style]="style"
          [ariaLabel]="ariaLabel"
          [ariaControls]="ariaControls"
          [ariaHidden]="ariaHidden"
          [tabIndex]="tabIndex"
          [dataTestId]="dataTestId"
        >
          <gi-side-nav-item-button>Primary</gi-side-nav-item-button>
          <gi-side-nav-item-button>Social</gi-side-nav-item-button>
        </gi-side-nav-group>
      </gi-side-nav>
    `,
  }),
};

export const ControlledOpen: Story = {
  ...stories.ControlledOpen,
  tags: ['skip-playwright'],
  parameters: {
    docs: {
      description: {
        story: 'Group that starts open. Activating the header hides and then shows its items.',
      },
    },
  },
  render: (props) => ({
    props,
    moduleMetadata: { imports },
    template: `
      <gi-side-nav class="gi-max-w-xs" ariaLabel="Side navigation">
        <gi-side-nav-group
          [label]="label"
          [disabled]="disabled"
          [id]="id"
          [class]="class"
          [style]="style"
          [ariaLabel]="ariaLabel"
          [ariaControls]="ariaControls"
          [ariaHidden]="ariaHidden"
          [tabIndex]="tabIndex"
          [dataTestId]="dataTestId"
          [open]="open"
          (openChange)="open = $event; openChange($event)"
        >
          <gi-side-nav-item-button>Primary</gi-side-nav-item-button>
          <gi-side-nav-item-button>Social</gi-side-nav-item-button>
        </gi-side-nav-group>
      </gi-side-nav>
    `,
  }),
  play: async (context) => {
    await stories.ControlledOpen.play(context);

    await context.step('openChange emits the requested state on each toggle', async () => {
      expect(context.args.openChange).toHaveBeenNthCalledWith(1, false);
      expect(context.args.openChange).toHaveBeenNthCalledWith(2, true);
    });
  },
};
