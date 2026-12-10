import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import * as stories from '../../atoms/storybook/PaginationLink.meta';
import argTypes from '../../atoms/storybook/argTypes';
import Pagination from '../../pagination/Pagination.vue';
import PaginationLink from '../../pagination/PaginationLink.vue';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Pagination/PaginationLink',
  component: PaginationLink,
  decorators: [withPreventNavigation],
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
      description: 'This component also supports all native `<a>` HTML attributes.',
      table: { type: { summary: 'AnchorHTMLAttributes' } },
    },
    // Native attributes on the `<a>`, covered by the "Attributes" row.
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
    components: { Pagination, PaginationLink },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationLink
          :id="args.id"
          :href="args.href"
          :current="args.current"
          :aria-label="args.ariaLabel"
          :data-testid="args.dataTestId"
        >
          5
        </PaginationLink>
      </Pagination>
    `,
  }),
};

export const Current: Story = {
  ...stories.Current,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Pagination, PaginationLink },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationLink
          :id="args.id"
          :href="args.href"
          :current="args.current"
          :aria-label="args.ariaLabel"
          :data-testid="args.dataTestId"
        >
          5
        </PaginationLink>
      </Pagination>
    `,
  }),
};

export const Tests: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: { onClick: fn(), onFocus: fn(), onBlur: fn(), onKeyDown: fn(), onKeyUp: fn() },
  render: (args) => ({
    components: { Pagination, PaginationLink },
    setup: () => ({ args }),
    template: `
      <Pagination>
        <PaginationLink
          href="#"
          @click="args.onClick"
          @focus="args.onFocus"
          @blur="args.onBlur"
          @keydown="args.onKeyDown"
          @keyup="args.onKeyUp"
        >
          5
        </PaginationLink>
      </Pagination>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const { onClick, onFocus, onBlur, onKeyDown, onKeyUp } = args as Record<string, Mock>;
    const canvas = within(canvasElement);
    const element = canvas.getByRole('link', { name: '5' });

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
