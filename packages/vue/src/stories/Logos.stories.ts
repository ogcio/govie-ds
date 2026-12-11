import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, within } from 'storybook/test';
import argTypes from '../atoms/storybook/argTypes';
import * as stories from '../atoms/storybook/Logos.meta';
import { Box, Divider, Text } from '../index';
import { LogoBlack, LogoGoldGreen, LogoGoldWhite, LogoHarpBlack, LogoHarpWhite, LogoWhite } from '../logos';

const meta: Meta = {
  ...stories.meta,
  title: 'Foundation/Logos',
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
        component: `${stories.meta.parameters.docs.description.component}\n\nLogos are exported from the \`@ogcio/design-system-vue/logos\` entry point:\n\n\`\`\`ts\nimport { LogoBlack } from '@ogcio/design-system-vue/logos';\n\`\`\``,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  render: (args) => ({
    components: {
      Box,
      Divider,
      Text,
      LogoBlack,
      LogoGoldGreen,
      LogoGoldWhite,
      LogoHarpBlack,
      LogoHarpWhite,
      LogoWhite,
    },
    setup: () => ({ args }),
    template: `
      <Box class="gi-flex gi-flex-col gi-gap-10">
        <Box class="gi-flex gi-flex-wrap gi-gap-8">
          <Box class="gi-flex gi-w-48 gi-flex-col gi-items-center gi-gap-3">
            <Box class="gi-flex gi-min-h-16 gi-items-center gi-justify-center">
              <LogoBlack :size="args.size" :label="args.label" :class="args.class" :style="args.style" data-testid="logo-black" />
            </Box>
            <Text size="sm" class="gi-min-h-6 gi-text-center">LogoBlack</Text>
          </Box>

          <Box class="gi-flex gi-w-48 gi-flex-col gi-items-center gi-gap-3">
            <Box class="gi-flex gi-min-h-16 gi-items-center gi-justify-center">
              <LogoGoldGreen :size="args.size" :label="args.label" :class="args.class" :style="args.style" data-testid="logo-gold-green" />
            </Box>
            <Text size="sm" class="gi-min-h-6 gi-text-center">LogoGoldGreen</Text>
          </Box>

          <Box class="gi-flex gi-w-48 gi-flex-col gi-items-center gi-gap-3">
            <Box class="gi-flex gi-min-h-16 gi-items-center gi-justify-center gi-rounded gi-bg-color-surface-system-primary-default gi-p-1">
              <LogoWhite :size="args.size" :label="args.label" :class="args.class" :style="args.style" data-testid="logo-white" />
            </Box>
            <Text size="sm" class="gi-min-h-6 gi-text-center">LogoWhite</Text>
          </Box>
        </Box>

        <Divider />

        <Box class="gi-flex gi-flex-wrap gi-gap-8">
          <Box class="gi-flex gi-w-48 gi-flex-col gi-items-center gi-gap-3">
            <Box class="gi-flex gi-min-h-16 gi-items-center gi-justify-center gi-p-1">
              <LogoHarpBlack :size="args.size" :label="args.label" :class="args.class" :style="args.style" data-testid="logo-harp-black" />
            </Box>
            <Text size="sm" class="gi-min-h-6 gi-text-center">LogoHarpBlack</Text>
          </Box>

          <Box class="gi-flex gi-w-48 gi-flex-col gi-items-center gi-gap-3">
            <Box class="gi-flex gi-min-h-16 gi-items-center gi-justify-center gi-rounded gi-bg-color-surface-system-primary-default gi-p-1">
              <LogoHarpWhite :size="args.size" :label="args.label" :class="args.class" :style="args.style" data-testid="logo-harp-white" />
            </Box>
            <Text size="sm" class="gi-min-h-6 gi-text-center">LogoHarpWhite</Text>
          </Box>
        </Box>

        <Divider />

        <Box class="gi-flex gi-flex-wrap gi-gap-8">
          <Box class="gi-flex gi-w-48 gi-flex-col gi-items-center gi-gap-3">
            <Box class="gi-flex gi-min-h-16 gi-items-center gi-justify-center gi-rounded gi-bg-color-surface-system-primary-default gi-p-1">
              <LogoGoldWhite :size="args.size" :label="args.label" :class="args.class" :style="args.style" data-testid="logo-gold-white" />
            </Box>
            <Text size="sm" class="gi-min-h-6 gi-text-center">LogoGoldWhite</Text>
          </Box>
        </Box>
      </Box>
    `,
  }),
};

const allLogos = [
  { Component: LogoBlack, name: 'Logo Black', testId: 'logo-black' },
  { Component: LogoGoldGreen, name: 'Logo Gold Green', testId: 'logo-gold-green' },
  { Component: LogoGoldWhite, name: 'Logo Gold White', testId: 'logo-gold-white' },
  { Component: LogoHarpBlack, name: 'Logo Harp Black', testId: 'logo-harp-black' },
  { Component: LogoHarpWhite, name: 'Logo Harp White', testId: 'logo-harp-white' },
  { Component: LogoWhite, name: 'Logo White', testId: 'logo-white' },
];

// Renders every logo once with its defaults and once with every prop set, so each logo's props are checked.
export const TestProps: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  render: () => ({
    components: { Box },
    setup: () => ({ logos: allLogos }),
    template: `
      <Box class="gi-flex gi-flex-wrap gi-gap-4">
        <Box v-for="logo in logos" :key="logo.testId">
          <Box :data-testid="logo.testId + '-defaults'">
            <component :is="logo.Component" />
          </Box>
          <component
            :is="logo.Component"
            :id="logo.testId + '-id'"
            :size="100"
            :label="logo.name"
            :data-testid="logo.testId"
          />
        </Box>
      </Box>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    for (const { name, testId } of allLogos) {
      await step(`${name} is hidden from assistive technology by default`, async () => {
        const logo = canvas.getByTestId(`${testId}-defaults`).querySelector('svg');
        expect(logo).toHaveAttribute('aria-hidden', 'true');
        expect(logo).not.toHaveAttribute('role');
      });

      await step(`${name} takes a label, size and id`, async () => {
        const logo = canvas.getByTestId(testId);
        expect(logo).toBe(canvas.getByRole('img', { name }));
        expect(logo).not.toHaveAttribute('aria-hidden', 'true');
        expect(logo).toHaveAttribute('id', `${testId}-id`);
        expect(logo).toHaveAttribute('width', '100');
      });
    }
  },
};
