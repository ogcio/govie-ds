import { within, expect } from 'storybook/test';
import type { Props } from '../pagination/PaginationEllipsis.lite';
import argTypes from './argTypes';
import { iconsMeta } from './Icons.meta';
import type { Meta, Story } from './types';

export const meta = {
  title: 'Navigation/Pagination/PaginationEllipsis',
  args: {
    id: 'pagination-ellipsis-id',
    dataTestId: 'pagination-ellipsis',
  },
  argTypes: {
    id: argTypes.id,
    size: iconsMeta.argTypes.size,
    color: iconsMeta.argTypes.color,
    label: iconsMeta.argTypes.label,
    dataTestId: argTypes.dataTestId,
  },
  parameters: {
    docs: {
      description: {
        component:
          'An ellipsis for Pagination. Use it in place of a range of skipped pages. Leave `label` empty to keep the icon decorative and hidden from assistive technology, or set it to describe the skipped range.',
      },
    },
  },
} satisfies Meta<Props>;

export const Default = {
  args: {
    label: 'Pages 6 to 9',
  },
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement);

    await step('names the icon from its label', async () => {
      const icon = canvas.getByRole('img', { name: args.label });
      expect(icon).toHaveAttribute('id', args.id);
      expect(icon).toHaveAttribute('aria-label', args.label);
      expect(icon.closest('li')).not.toHaveAttribute('aria-hidden');
    });
  },
} satisfies Story<Props>;
