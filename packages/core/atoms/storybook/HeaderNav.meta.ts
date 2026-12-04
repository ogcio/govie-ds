import type { StoryContext, Renderer } from 'storybook/internal/types';
import { within } from 'storybook/test';
import argTypes from './argTypes';
import { boxMeta } from './Box.meta';
import { checker } from './utilities';

export const meta = {
  title: 'Layout/Header/HeaderNav',
  args: {
    children: 'Nav items',
    id: 'header-nav-id',
    label: 'Primary navigation',
    dataTestId: 'header-nav',
  },
  argTypes: {
    id: argTypes.id,
    label: {
      control: 'text',
      type: { name: 'string', required: true },
      description:
        'Accessible name of the navigation landmark, rendered as `aria-label`.\n\nRequired: a page usually has several navigation landmarks, and screen reader users tell them apart by name. Give each navigation on the page a unique label.',
      table: { type: { summary: 'string' } },
    },
    dataTestId: boxMeta.argTypes.dataTestId,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Navigation landmark for header menus. Renders a semantic `<nav>` with a list wrapper for HeaderNavItem and HeaderNavItemLink children.',
      },
    },
  },
};

export const Default = {
  play: async ({ canvasElement, step, args }: StoryContext<Renderer>) => {
    const canvas = within(canvasElement as HTMLElement);
    const check = checker(args.dataTestId, canvas, step);

    await check.is('nav');
    await check.attributes({ id: args.id, 'aria-label': args.label });
    await check.children();
  },
};
