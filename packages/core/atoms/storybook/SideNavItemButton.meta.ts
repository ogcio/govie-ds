import type { StoryContext, Renderer } from 'storybook/internal/types';
import { within } from 'storybook/test';
import type { Props } from '../sidenav/SideNavItemButton.lite';
import { boxMeta } from './Box.meta';
import { checker } from './utilities';
import { meta as buttonMeta } from './Button.meta';
import type { Meta, Story } from './types';
import argTypes from './argTypes';

export const meta = {
  title: 'Navigation/SideNav/SideNavItemButton',
  args: {
    selected: false,
    disabled: false,
    id: 'side-nav-item-id',
    dataTestId: 'side-nav-item',
  },
  argTypes: {
    selected: {
      control: 'boolean',
      description:
        'Shows the item as selected, with an accent bar on the left and a selected background. This is visual only: assistive technologies are not told the item is current. To mark the page the user is on, set `ariaCurrent` to `"page"` instead, which applies the same style and announces the item as the current page.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    actions: {
      control: {
        disable: true,
      },
      description:
        'Optional slot - positioned to the right of the navigational item. Use for quick actions in the items context.',
      table: { type: { summary: 'slot' } },
    },
    disabled: buttonMeta.argTypes.disabled,
    id: argTypes.id,
    ariaLabel: {
      control: 'text',
      description: 'Accessible label for the item button. Maps to `aria-label`.',
      table: { type: { summary: 'string' } },
    },
    ariaCurrent: {
      control: false,
      description:
        'Marks the item as current for ARIA purposes. Maps to `aria-current`. When set to `"page"`, applies an accent bar on the left and a selected background to visually distinguish the active item.',
      table: {
        type: { summary: "'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' | boolean" },
        defaultValue: { summary: 'undefined' },
      },
    },
    ariaHidden: {
      control: { disable: true },
      description: 'Hides the item from assistive technology. Maps to `aria-hidden` on the button and its list item.',
      table: { type: { summary: "boolean | 'true' | 'false'" } },
    },
    tabIndex: {
      control: { disable: true },
      description: 'Overrides the default tab order. Automatically set to `-1` when `ariaHidden` is true.',
      table: { type: { summary: 'number' } },
    },
    dataTestId: boxMeta.argTypes.dataTestId,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Button-style item for SideNav, for destinations that select in place rather than navigating to a URL. It can sit at the top level or inside a group.',
      },
    },
  },
} satisfies Meta<Props & { actions?: any }>;

export const Default = {
  play: async ({ canvasElement, step, args }: StoryContext<Renderer>) => {
    const canvas = within(canvasElement as HTMLElement);
    const check = checker(args.dataTestId, canvas, step);

    await check.is('button');
    await check.attributes({ id: args.id });
    await check.children();
  },
} satisfies Story<Props>;

export const Selected = {
  args: {
    selected: true,
    ariaCurrent: 'page' as const,
    dataTestId: 'side-nav-item-selected',
    id: 'side-nav-item-selected-id',
  },
  parameters: {
    docs: {
      description: {
        story:
          'The selected appearance, which applies both to a selected item and to the item marked as the current page.',
      },
    },
  },
  play: async ({ canvasElement, step, args }: StoryContext<Renderer>) => {
    const canvas = within(canvasElement as HTMLElement);
    const check = checker(args.dataTestId, canvas, step);

    await check.is('button');
    await check.attributes({ 'aria-current': 'page' });
    await check.children();
  },
} satisfies Story<Props>;
