import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import * as stories from '../../atoms/storybook/PaginationButton.meta';
import argTypes from '../../atoms/storybook/argTypes';
import Pagination from '../../pagination/Pagination.vue';
import PaginationButton from '../../pagination/PaginationButton.vue';
import { ArrowBackwardIcon, ArrowForwardIcon } from '../../icons';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Pagination/PaginationButton',
  component: PaginationButton,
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
      description: 'This component also supports all native `<button>` HTML attributes.',
      table: { type: { summary: 'ButtonHTMLAttributes' } },
    },
    // Native attributes on the `<button>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Pagination, PaginationButton },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationButton
          :id="args.id"
          :current="args.current"
          :disabled="args.disabled"
          :aria-label="args.ariaLabel"
          :data-testid="args.dataTestId"
        >
          5
        </PaginationButton>
      </Pagination>
    `,
  }),
};

export const Current: Story = {
  ...stories.Current,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Pagination, PaginationButton },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationButton
          :id="args.id"
          :current="args.current"
          :disabled="args.disabled"
          :aria-label="args.ariaLabel"
          :data-testid="args.dataTestId"
        >
          5
        </PaginationButton>
      </Pagination>
    `,
  }),
};

export const Disabled: Story = {
  ...stories.Disabled,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { ArrowBackwardIcon, ArrowForwardIcon, Pagination, PaginationButton },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationButton
          class="gi-flex gi-gap-2"
          :id="args.id"
          :current="args.current"
          :disabled="args.disabled"
          :aria-label="args.ariaLabel"
          :data-testid="args.dataTestId"
        >
          <ArrowBackwardIcon />
          Previous
        </PaginationButton>
        <PaginationButton current>1</PaginationButton>
        <PaginationButton class="gi-flex gi-gap-2" disabled>
          Next
          <ArrowForwardIcon />
        </PaginationButton>
      </Pagination>
    `,
  }),
};

export const Tests: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: { onClick: fn(), onFocus: fn(), onBlur: fn(), onKeyDown: fn(), onKeyUp: fn() },
  render: (args) => ({
    components: { Pagination, PaginationButton },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationButton
          @click="args.onClick"
          @focus="args.onFocus"
          @blur="args.onBlur"
          @keydown="args.onKeyDown"
          @keyup="args.onKeyUp"
        >
          5
        </PaginationButton>
      </Pagination>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const { onClick, onFocus, onBlur, onKeyDown, onKeyUp } = args as Record<string, Mock>;
    const canvas = within(canvasElement);
    const element = canvas.getByRole('button', { name: '5' });

    await step('emits click and focus', async () => {
      await userEvent.click(element);
      expect(onClick).toHaveBeenCalledOnce();
      expect(onFocus).toHaveBeenCalledOnce();
    });

    await step('emits keydown and keyup', async () => {
      await userEvent.keyboard('a');
      expect(onKeyDown).toHaveBeenCalledOnce();
      expect(onKeyUp).toHaveBeenCalledOnce();
    });

    await step('emits blur', async () => {
      await userEvent.tab();
      expect(onBlur).toHaveBeenCalledOnce();
    });
  },
};
