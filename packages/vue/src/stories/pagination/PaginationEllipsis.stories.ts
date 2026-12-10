import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/PaginationEllipsis.meta';
import argTypes from '../../atoms/storybook/argTypes';
import Pagination from '../../pagination/Pagination.vue';
import PaginationButton from '../../pagination/PaginationButton.vue';
import PaginationEllipsis from '../../pagination/PaginationEllipsis.vue';
import { ArrowBackwardIcon, ArrowForwardIcon } from '../../icons';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Pagination/PaginationEllipsis',
  component: PaginationEllipsis,
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<svg>` attributes.',
      table: { type: { summary: 'SVGAttributes' } },
    },
    // Native attributes on the `<svg>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { ArrowBackwardIcon, ArrowForwardIcon, Pagination, PaginationButton, PaginationEllipsis },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationButton>
          <ArrowBackwardIcon label="Go back" />
        </PaginationButton>
        <PaginationButton>1</PaginationButton>
        <PaginationEllipsis />
        <PaginationButton>5</PaginationButton>
        <PaginationEllipsis
          :id="args.id"
          :label="args.label"
          :size="args.size"
          :color="args.color"
          :data-testid="args.dataTestId"
        />
        <PaginationButton>10</PaginationButton>
        <PaginationButton>
          <ArrowForwardIcon label="Go forward" />
        </PaginationButton>
      </Pagination>
    `,
  }),
};
