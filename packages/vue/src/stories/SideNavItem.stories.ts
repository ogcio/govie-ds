import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import * as stories from '../atoms/storybook/SideNavItemButton.meta';
import argTypes from '../atoms/storybook/argTypes';
import { SideNav, SideNavItem } from '../index';

// The rows shown, by displayed name: the props of the Vue wrapper. Other shared args are native attributes or test spies.
const rows = ['selected', 'disabled', 'aria-hidden', 'class', 'style', 'HTML attributes'];

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavItem',
  component: SideNavItem,
  args: {
    ...stories.meta.args,
    onClick: fn(),
    onFocus: fn(),
    onBlur: fn(),
    onKeydown: fn(),
    onKeyup: fn(),
  },
  argTypes: {
    ...stories.meta.argTypes,
    // Written in templates as the kebab-case attribute, which Vue maps to this prop.
    ariaHidden: { ...stories.meta.argTypes.ariaHidden, name: 'aria-hidden' },
    // Vue templates write `aria-current` as the kebab-case attribute.
    selected: {
      ...stories.meta.argTypes.selected,
      description: stories.meta.argTypes.selected.description.replace('`ariaCurrent`', '`aria-current`'),
    },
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
    htmlAttributes: {
      name: 'HTML attributes',
      control: false,
      description:
        'Any other attribute, such as `id`, `aria-current`, `aria-label` or `data-testid`, is passed to the `<button>` element.',
      table: { type: { summary: 'ButtonHTMLAttributes' } },
    },
  },
  parameters: {
    ...stories.meta.parameters,
    controls: { include: rows },
    docs: {
      ...stories.meta.parameters.docs,
      controls: { include: rows },
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nThe item takes its text in the default slot, and an \`#actions\` slot holds a trailing action beside it.`,
      },
    },
  },
};

export default meta;
type ItemArgs = {
  dataTestId: string;
  id?: string;
  selected?: boolean;
  disabled?: boolean;
  ariaCurrent?: string;
  ariaLabel?: string;
  ariaHidden?: boolean | 'true' | 'false';
  tabIndex?: number;
  class?: string;
  style?: string;
  onClick: Mock<(event: MouseEvent) => void>;
  onFocus: Mock<(event: FocusEvent) => void>;
  onBlur: Mock<(event: FocusEvent) => void>;
  onKeydown: Mock<(event: KeyboardEvent) => void>;
  onKeyup: Mock<(event: KeyboardEvent) => void>;
};
type Story = StoryObj<ItemArgs>;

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
          :aria-hidden="args.ariaHidden"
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

export const TestEvents: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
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

export const TestDisabled: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: { disabled: true },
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
