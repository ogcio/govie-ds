import type { ArgTypes, StoryContext, Renderer } from 'storybook/internal/types';
import { within } from 'storybook/test';
import type { Props } from '../sidenav/SideNavHeading.lite';
import argTypes from './argTypes';
import { boxMeta } from './Box.meta';
import { checker } from './utilities';

export const meta = {
  title: 'Navigation/SideNav/SideNavHeading',
  args: {
    children: 'Section heading',
    id: 'side-nav-heading-id',
    dataTestId: 'side-nav-heading',
  },
  argTypes: {
    id: argTypes.id,
    dataTestId: boxMeta.argTypes.dataTestId,
  } satisfies ArgTypes<Props>,
  parameters: {
    docs: {
      description: {
        component:
          'Non-interactive heading that labels the items and groups following it in a SideNav. It separates sections visually but does not contain them: to nest items, use a group.',
      },
    },
  },
};

export const Default = {
  play: async ({ canvasElement, step, args }: StoryContext<Renderer>) => {
    const canvas = within(canvasElement as HTMLElement);
    const check = checker(args.dataTestId, canvas, step);

    await check.is('h5');
    await check.attributes({ id: args.id });
    await check.children();
  },
};
