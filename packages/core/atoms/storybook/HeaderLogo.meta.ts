import type { StoryContext, Renderer } from 'storybook/internal/types';
import { within, expect } from 'storybook/test';
import argTypes from './argTypes';
import type { Props } from '../header/HeaderLogo.lite';
import type { Meta, Story } from './types';

export const meta = {
  title: 'Layout/Header/HeaderLogo',
  args: {
    id: 'header-logo-id',
    dataTestId: 'header-logo',
  },
  argTypes: {
    id: argTypes.id,
    dataTestId: argTypes.dataTestId,
  },
  parameters: {
    docs: {
      description: {
        component: 'Container for the site logo within a header layout.',
      },
    },
  },
} satisfies Meta<Props>;

export const Default = {
  play: async ({ canvasElement, step, args }: StoryContext<Renderer>) => {
    const canvas = within(canvasElement as HTMLElement);

    await step('passes dataTestId through', async () => {
      expect(canvas.getByTestId(args.dataTestId)).toBeInTheDocument();
    });
  },
} satisfies Story<Props>;
