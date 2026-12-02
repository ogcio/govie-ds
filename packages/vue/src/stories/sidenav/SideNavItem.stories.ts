import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import * as stories from '../../atoms/storybook/SideNavItemButton.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { SideNav, SideNavItem, type SideNavItemProps } from '../../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavItem',
  component: SideNavItem,
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the item button.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the item button.',
      table: { type: { summary: 'string | object | array' } },
    },
    actions: {
      control: false,
      description: 'A trailing action beside the item, such as an `IconButton`.',
      table: { category: 'slots', type: { summary: 'VNode[]' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<button>` HTML attributes.',
      table: { type: { summary: 'ButtonHTMLAttributes' } },
    },
    // Native attributes on the `<button>`, covered by the "Attributes" row.
    ariaHidden: { table: { disable: true } },
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaCurrent: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type ItemArgs = SideNavItemProps & { dataTestId: string };
type ItemTestArgs = ItemArgs & {
  onClick: Mock<(event: MouseEvent) => void>;
  onFocus: Mock<(event: FocusEvent) => void>;
  onBlur: Mock<(event: FocusEvent) => void>;
  onKeydown: Mock<(event: KeyboardEvent) => void>;
  onKeyup: Mock<(event: KeyboardEvent) => void>;
};
type Story = StoryObj<ItemArgs>;
type TestStory = StoryObj<ItemTestArgs>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { SideNav, SideNavItem },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavItem
          :id="args.id"
          :selected="args.selected"
          :disabled="args.disabled"
          :class="args.class"
          :style="args.style"
          :data-testid="args.dataTestId"
        >
          Overview
        </SideNavItem>
      </SideNav>
    `,
  }),
};

export const Selected: Story = {
  ...stories.Selected,
  tags: ['skip-playwright'],
  parameters: { ...stories.Selected.parameters, controls: { disable: true } },
  render: (args) => ({
    components: { SideNav, SideNavItem },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavItem
          selected
          aria-current="page"
          :data-testid="args.dataTestId"
        >
          Overview
        </SideNavItem>
      </SideNav>
    `,
  }),
};

export const TestEvents: TestStory = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: {
    onClick: fn(),
    onFocus: fn(),
    onBlur: fn(),
    onKeydown: fn(),
    onKeyup: fn(),
  },
  render: (args) => ({
    components: { SideNav, SideNavItem },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavItem
          :data-testid="args.dataTestId"
          @click="args.onClick"
          @focus="args.onFocus"
          @blur="args.onBlur"
          @keydown="args.onKeydown"
          @keyup="args.onKeyup"
        >
          Overview
        </SideNavItem>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByTestId(args.dataTestId);

    await step('focus emits when the item is tabbed to', async () => {
      await userEvent.tab();
      expect(item).toHaveFocus();
      expect(args.onFocus).toHaveBeenCalledOnce();
    });

    await step('Enter emits keydown, keyup and click', async () => {
      await userEvent.keyboard('{Enter}');
      expect(args.onKeydown).toHaveBeenCalledWith(expect.objectContaining({ key: 'Enter' }));
      expect(args.onKeyup).toHaveBeenCalledWith(expect.objectContaining({ key: 'Enter' }));
      expect(args.onClick).toHaveBeenCalledOnce();
    });

    await step('blur emits when focus leaves the item', async () => {
      await userEvent.tab();
      expect(args.onBlur).toHaveBeenCalledOnce();
    });
  },
};

export const TestDisabled: TestStory = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: {
    disabled: true,
    onClick: fn(),
  },
  render: (args) => ({
    components: { SideNav, SideNavItem },
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavItem
          :disabled="args.disabled"
          :data-testid="args.dataTestId"
          @click="args.onClick"
        >
          Overview
        </SideNavItem>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const item = within(canvasElement).getByTestId(args.dataTestId);

    await step('a disabled item does not emit click', async () => {
      expect(item).toBeDisabled();
      await userEvent.click(item, { pointerEventsCheck: 0 });
      expect(args.onClick).not.toHaveBeenCalled();
    });
  },
};
