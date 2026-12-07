import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import * as itemStories from '../../atoms/storybook/HeaderNavItem.meta';
import * as stories from '../../atoms/storybook/HeaderNavItemButton.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { HeaderNav, HeaderNavItem, type HeaderNavItemProps, HeaderSection } from '../../index';
import { SearchIcon } from '../../icons';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Header/HeaderNavItem',
  component: HeaderNavItem,
  args: {
    ...stories.meta.args,
    visible: itemStories.meta.args.visible,
  },
  argTypes: {
    ...stories.meta.argTypes,
    visible: itemStories.meta.argTypes.visible,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the `<button>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the `<button>` element.',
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
    ariaExpanded: { table: { disable: true } },
    ariaControls: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
    // Rendered as the default slot.
    children: { table: { disable: true } },
    // Emitted as a Vue event.
    onClick: { table: { disable: true } },
  },
};

export default meta;
type ItemArgs = HeaderNavItemProps & { dataTestId: string };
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
    components: { HeaderNav, HeaderNavItem, HeaderSection, SearchIcon },
    setup: () => ({ args }),
    template: `
      <HeaderSection>
        <HeaderNav label="Primary navigation">
          <HeaderNavItem
            :visible="args.visible"
            :id="args.id"
            :class="args.class"
            :style="args.style"
            :data-testid="args.dataTestId"
          >
            {{ args.children }}
            <SearchIcon />
          </HeaderNavItem>
        </HeaderNav>
      </HeaderSection>
    `,
  }),
};

export const TestEvents: TestStory = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: { onClick: fn(), onFocus: fn(), onBlur: fn(), onKeydown: fn(), onKeyup: fn() },
  render: (args) => ({
    components: { HeaderNav, HeaderNavItem, SearchIcon },
    setup: () => ({ args }),
    template: `
      <HeaderNav label="Primary navigation">
        <HeaderNavItem
          :data-testid="args.dataTestId"
          @click="args.onClick"
          @focus="args.onFocus"
          @blur="args.onBlur"
          @keydown="args.onKeydown"
          @keyup="args.onKeyup"
        >
          Search <SearchIcon />
        </HeaderNavItem>
      </HeaderNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const item = within(canvasElement).getByTestId(args.dataTestId);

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
