import { within, expect } from 'storybook/test';
import type { Props } from '../pagination/PaginationEllipsis.lite';
import argTypes from './argTypes';
import { iconsMeta } from './Icons.meta';
import type { Meta, Story } from './types';

export const ELLIPSIS_TESTID = 'pagination-ellipsis';

export const meta = {
  title: 'Navigation/Pagination/PaginationEllipsis',
  args: {
    id: 'pagination-ellipsis-id',
    dataTestId: ELLIPSIS_TESTID,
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
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement);

    await step('renders a decorative icon inside a list item', async () => {
      const icon = canvas.getByTestId(ELLIPSIS_TESTID);
      expect(icon).toHaveAttribute('id', args.id);
      expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect(icon.closest('li')).toBeInTheDocument();
    });
  },
} satisfies Story<Props>;
