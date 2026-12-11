import type { StoryContext, Renderer } from 'storybook/internal/types';
import { within } from 'storybook/test';
import argTypes from './argTypes';
import { checker } from './utilities';
import type { Props } from '../header/HeaderNav.lite';
import type { Meta, Story } from './types';

export const meta = {
  title: 'Layout/Header/HeaderNav',
  args: {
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
    dataTestId: argTypes.dataTestId,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Navigation landmark for header menus. Renders a semantic `<nav>` with a list wrapper for HeaderNavItem and HeaderNavItemLink children.',
      },
    },
  },
} satisfies Meta<Props>;

export const Default = {
  play: async ({ canvasElement, step, args }: StoryContext<Renderer>) => {
    const canvas = within(canvasElement as HTMLElement);
    const check = checker(args.dataTestId, canvas, step);

    await check.is('nav');
    await check.attributes({ id: args.id, 'aria-label': args.label });
    await check.children();
  },
} satisfies Story<Props>;
