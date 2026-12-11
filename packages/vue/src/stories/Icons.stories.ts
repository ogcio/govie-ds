import type { Meta, StoryObj } from '@storybook/vue3-vite';
import flatMap from 'lodash/flatMap';
import map from 'lodash/map';
import startCase from 'lodash/startCase';
import { expect, within } from 'storybook/test';
import argTypes from '../atoms/storybook/argTypes';
import * as stories from '../atoms/storybook/Icons.meta';
import { Box, H2, Text } from '../index';

const meta: Meta = {
  ...stories.meta,
  title: 'Foundation/Icons',
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      description: 'Additional CSS classes applied to the `<svg>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      description: 'Inline styles applied to the `<svg>` element.',
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<svg>` attributes.',
      table: { type: { summary: 'SVGAttributes' } },
    },
    // Replaced by the native `class` attribute.
    className: { table: { disable: true } },
  },
  parameters: {
    ...stories.meta.parameters,
    docs: {
      ...stories.meta.parameters.docs,
      description: {
        component: `${stories.meta.parameters.docs.description.component}\n\nIcons are exported from the \`@ogcio/design-system-vue/icons\` entry point:\n\n\`\`\`ts\nimport { HomeIcon } from '@ogcio/design-system-vue/icons';\n\`\`\``,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const allIcons = flatMap(stories.iconList);

export const Default: Story = {
  ...stories.Default,
  render: (args) => ({
    components: { Box, H2, Text },
    setup: () => ({
      args,
      groups: map(stories.iconList, (icons, key) => ({ key, title: startCase(key), icons })),
    }),
    template: `
      <Box class="gi-flex gi-flex-col gi-gap-8">
        <Box v-for="group in groups" :key="group.key" class="gi-border-b gi-pb-4">
          <H2 size="sm" class="gi-mb-8 gi-underline gi-text-center">{{ group.title }}</H2>
          <Box class="gi-flex gi-flex-wrap gi-gap-8">
            <Box
              v-for="icon in group.icons"
              :key="icon.selector"
              class="gi-w-32 gi-flex gi-flex-col gi-items-center gi-gap-2"
            >
              <component
                :is="icon.Component"
                :size="args.size"
                :color="args.color"
                :label="args.label"
                :class="args.class"
                :style="args.style"
                :data-testid="icon.selector"
              />
              <Text size="sm" class="gi-text-center gi-whitespace-nowrap">{{ icon.name }}</Text>
            </Box>
          </Box>
        </Box>
      </Box>
    `,
  }),
};

// Renders every icon once with its defaults and once with every prop set, so each icon's props are checked.
export const TestProps: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  render: () => ({
    components: { Box },
    setup: () => ({ icons: allIcons }),
    template: `
      <Box class="gi-flex gi-flex-wrap gi-gap-4">
        <Box v-for="icon in icons" :key="icon.selector">
          <Box :data-testid="icon.selector + '-defaults'">
            <component :is="icon.Component" />
          </Box>
          <component
            :is="icon.Component"
            :id="icon.selector + '-id'"
            :size="32"
            color="red"
            :label="icon.name"
            :data-testid="icon.selector"
          />
        </Box>
      </Box>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    for (const { selector, name } of allIcons) {
      await step(`${selector} is hidden from assistive technology by default`, async () => {
        const icon = canvas.getByTestId(`${selector}-defaults`).querySelector('svg');
        expect(icon).toHaveAttribute('aria-hidden', 'true');
        expect(icon).not.toHaveAttribute('role');
        expect(icon).toHaveAttribute('width', '24');
        expect(icon).toHaveAttribute('fill', 'currentColor');
      });

      await step(`${selector} takes a label, size, colour and id`, async () => {
        const icon = canvas.getByTestId(selector);
        expect(icon).toBe(canvas.getByRole('img', { name }));
        expect(icon).not.toHaveAttribute('aria-hidden', 'true');
        expect(icon).toHaveAttribute('id', `${selector}-id`);
        expect(icon).toHaveAttribute('width', '32');
        expect(icon).toHaveAttribute('fill', 'red');
      });
    }
  },
};
