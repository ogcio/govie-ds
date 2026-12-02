import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { type Mock, expect, fn, userEvent, within } from 'storybook/test';
import { ref } from 'vue';
import * as stories from '../../atoms/storybook/SideNavGroup.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { SideNav, SideNavGroup, SideNavItem, type SideNavGroupProps } from '../../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/SideNav/SideNavGroup',
  component: SideNavGroup,
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component:
          'Expandable section of a SideNav. Its header button, marked with a chevron, shows and hides the button and link items nested inside it. Open state is optional: without `open`, the group toggles itself when its header is activated.',
      },
    },
  },
  argTypes: {
    ...stories.meta.argTypes,
    open: {
      ...stories.meta.argTypes.open,
      description: 'Whether nested items are visible.',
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
    label: {
      control: false,
      description: 'The header text, for example with an icon or a counter.',
      table: { category: 'slots', type: { summary: 'VNode[]' } },
    },
    actions: {
      control: false,
      description: 'A trailing action beside the header, such as an `IconButton`.',
      table: { category: 'slots', type: { summary: 'VNode[]' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<button>` HTML attributes.',
      table: { type: { summary: 'ButtonHTMLAttributes' } },
    },
    // Native attributes on the `<button>`, covered by the "Attributes" row.
    ariaControls: { table: { disable: true } },
    ariaHidden: { table: { disable: true } },
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type GroupArgs = SideNavGroupProps & { dataTestId: string };
type GroupTestArgs = GroupArgs & {
  onClick: Mock<(event: MouseEvent) => void>;
  'onUpdate:open': Mock<(value: boolean) => void>;
};
type Story = StoryObj<GroupArgs>;
type TestStory = StoryObj<GroupTestArgs>;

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
        story: 'Group bound with `v-model:open`, starting open.',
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
        story: 'Group with no `open` binding, starting closed.',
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

export const TestEvents: TestStory = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: {
    onClick: fn(),
    'onUpdate:open': fn(),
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

export const TestDisabled: TestStory = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  args: {
    onClick: fn(),
    'onUpdate:open': fn(),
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
