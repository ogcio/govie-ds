import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import { ref } from 'vue';
import * as stories from '../atoms/storybook/SideNavGroup.meta';
import argTypes from '../atoms/storybook/argTypes';
import { SideNav, SideNavGroup, SideNavItem } from '../index';

// The rows shown, by displayed name: the props of the Vue wrapper. Other shared args are native attributes or test spies.
const rows = ['open', 'disabled', 'aria-controls', 'aria-hidden', 'class', 'style', 'HTML attributes'];

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavGroup',
  component: SideNavGroup,
  args: {
    ...stories.meta.args,
    onClick: fn(),
    'onUpdate:open': fn(),
  },
  argTypes: {
    ...stories.meta.argTypes,
    // Written in templates as the kebab-case attribute, which Vue maps to this prop.
    ariaControls: { ...stories.meta.argTypes.ariaControls, name: 'aria-controls' },
    ariaHidden: { ...stories.meta.argTypes.ariaHidden, name: 'aria-hidden' },
    open: {
      ...stories.meta.argTypes.open,
      description: `${stories.meta.argTypes.open.description} Bound with \`v-model:open\`, the parent holds the state and receives the new value each time the header is activated. Left unbound, the group opens and closes by itself.`,
    },
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the group header button.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the group header button.',
      table: { type: { summary: 'string | object | array' } },
    },
    htmlAttributes: {
      name: 'HTML attributes',
      control: false,
      description:
        'Any other attribute, such as `id`, `aria-label` or `data-testid`, is passed to the `<button>` element.',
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
        component: `${stories.meta.parameters.docs.description.component}\n\nThe group takes \`SideNavItem\` and \`SideNavItemLink\` entries as content. A \`#label\` slot holds the header text, for example with an icon or a counter, and an \`#actions\` slot holds a trailing action beside the header.`,
      },
    },
  },
};

export default meta;
type GroupArgs = {
  dataTestId: string;
  id?: string;
  open?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  ariaControls?: string;
  ariaHidden?: boolean | 'true' | 'false';
  tabIndex?: number;
  class?: string;
  style?: string;
  onClick: Mock<(event: MouseEvent) => void>;
  'onUpdate:open': Mock<(value: boolean) => void>;
};
type Story = StoryObj<GroupArgs>;

const components = { SideNav, SideNavGroup, SideNavItem };

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components,
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavGroup
          :disabled="args.disabled"
          :id="args.id"
          :aria-controls="args.ariaControls"
          :aria-hidden="args.ariaHidden"
          :class="args.class"
          :style="args.style"
          :data-testid="args.dataTestId"
          :open="args.open"
        >
          <template #label>Inbox</template>
          <SideNavItem>Primary</SideNavItem>
          <SideNavItem>Social</SideNavItem>
        </SideNavGroup>
      </SideNav>
    `,
  }),
};

export const ControlledOpen: Story = {
  ...stories.ControlledOpen,
  tags: ['skip-playwright'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Group that starts open. Activating the header hides and then shows its items.',
      },
    },
  },
  render: (args) => ({
    components,
    setup: () => ({ args, open: ref(!!args.open) }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavGroup
          v-model:open="open"
          :data-testid="args.dataTestId"
        >
          <template #label>Inbox</template>
          <SideNavItem>Primary</SideNavItem>
          <SideNavItem>Social</SideNavItem>
        </SideNavGroup>
      </SideNav>
    `,
  }),
};

export const Uncontrolled: Story = {
  tags: ['skip-playwright'],
  args: {
    dataTestId: 'side-nav-group-uncontrolled',
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Group that keeps track of its own open state. It starts closed, and activating the header shows and hides its items.',
      },
    },
  },
  render: (args) => ({
    components,
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavGroup :data-testid="args.dataTestId">
          <template #label>Inbox</template>
          <SideNavItem>Primary</SideNavItem>
          <SideNavItem>Social</SideNavItem>
        </SideNavGroup>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByTestId(args.dataTestId);

    await step('starts closed', async () => {
      expect(header).toHaveAttribute('aria-expanded', 'false');
      expect(canvas.getByText('Primary')).not.toBeVisible();
    });

    await step('clicking the header opens the group without a parent binding', async () => {
      await userEvent.click(header);
      expect(header).toHaveAttribute('aria-expanded', 'true');
      expect(canvas.getByText('Primary')).toBeVisible();
    });

    await step('clicking again closes it', async () => {
      await userEvent.click(header);
      expect(header).toHaveAttribute('aria-expanded', 'false');
      expect(canvas.getByText('Primary')).not.toBeVisible();
    });
  },
};

export const TestEvents: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: {
    dataTestId: 'side-nav-group-events',
  },
  render: (args) => ({
    components,
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavGroup :data-testid="args.dataTestId" @click="args.onClick" @update:open="args['onUpdate:open']">
          <template #label>Inbox</template>
          <SideNavItem>Primary</SideNavItem>
        </SideNavGroup>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const header = within(canvasElement).getByTestId(args.dataTestId);

    await step('update:open emits the new state on each toggle, even when open is unbound', async () => {
      await userEvent.click(header);
      expect(args['onUpdate:open']).toHaveBeenLastCalledWith(true);
      await userEvent.click(header);
      expect(args['onUpdate:open']).toHaveBeenLastCalledWith(false);
    });

    await step('click emits on each activation', async () => {
      expect(args.onClick).toHaveBeenCalledTimes(2);
    });
  },
};

export const TestDisabled: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: {
    disabled: true,
    dataTestId: 'side-nav-group-disabled',
  },
  render: (args) => ({
    components,
    setup: () => ({ args }),
    template: `
      <SideNav class="gi-max-w-xs" aria-label="Side navigation">
        <SideNavGroup
          :disabled="args.disabled"
          :data-testid="args.dataTestId"
          @click="args.onClick"
          @update:open="args['onUpdate:open']"
        >
          <template #label>Inbox</template>
          <SideNavItem>Primary</SideNavItem>
        </SideNavGroup>
      </SideNav>
    `,
  }),
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByTestId(args.dataTestId);

    await step('a disabled header neither toggles nor emits', async () => {
      expect(header).toBeDisabled();
      await userEvent.click(header, { pointerEventsCheck: 0 });
      expect(header).toHaveAttribute('aria-expanded', 'false');
      expect(args.onClick).not.toHaveBeenCalled();
      expect(args['onUpdate:open']).not.toHaveBeenCalled();
    });
  },
};
