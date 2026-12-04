import type { Meta, StoryObj } from '@storybook/vue3-vite';
import omit from 'lodash/omit';
import Box from '../Box.vue';
import Paragraph from '../Paragraph.vue';
import Stack from '../Stack.vue';
import Text from '../Text.vue';
import { Align, Size, Whitespace } from '../atoms/constants';
import * as stories from '../atoms/storybook/Paragraph.meta';
import argTypes from '../atoms/storybook/argTypes';

const meta: Meta = {
  ...stories.paragraphMeta,
  title: 'Typography/Paragraph',
  component: Paragraph,
  args: omit(stories.paragraphMeta.args, ['dataTestId']),
  argTypes: {
    ...omit(stories.paragraphMeta.argTypes, ['ariaHidden', 'dataTestId']),
    // Native attribute, passed through to the element.
    id: { table: { disable: true } },
    // Rendered as the default slot.
    children: { table: { disable: true } },
    class: {
      ...argTypes.class,
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      table: { type: { summary: 'string | object | array' } },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Paragraph },
    setup: () => ({ args }),
    template:
      '<Paragraph :id="args.id" :size="args.size" :align="args.align" :whitespace="args.whitespace" data-testid="paragraph-default">{{ args.children }}</Paragraph>',
  }),
};

export const AllParagraphSizes: Story = {
  ...stories.AllParagraphSizes,
  render: () => ({
    components: { Box, Paragraph },
    setup: () => ({ sizes: Object.values(Size) }),
    template: `
      <Box>
        <Paragraph v-for="size in sizes" :key="size" :size="size" :data-testid="'paragraph-' + size">
          Paragraph {{ size }}
        </Paragraph>
      </Box>
    `,
  }),
};

export const AllWhitespaces: Story = {
  ...stories.AllWhitespaces,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Paragraph, Stack, Text },
    setup: () => ({ whitespaces: Object.values(Whitespace), content: stories.paragraphMeta.loremIpsum }),
    template: `
      <Stack :gap="6">
        <Stack v-for="ws in whitespaces" :key="ws" :gap="2">
          <Text class="gi-font-bold">{{ ws }}</Text>
          <Paragraph :whitespace="ws" :data-testid="'paragraph-ws-' + ws">{{ content }}</Paragraph>
        </Stack>
      </Stack>
    `,
  }),
};

export const AllAlignments: Story = {
  ...stories.AllAlignments,
  tags: ['skip-playwright'],
  render: () => ({
    components: { Paragraph, Stack, Text },
    setup: () => ({ alignments: Object.values(Align), content: stories.paragraphMeta.loremIpsum }),
    template: `
      <Stack :gap="6">
        <Stack v-for="align in alignments" :key="align" :gap="2">
          <Text class="gi-font-bold">{{ align }}</Text>
          <Paragraph :align="align" :data-testid="'paragraph-align-' + align">{{ content }}</Paragraph>
        </Stack>
      </Stack>
    `,
  }),
};
