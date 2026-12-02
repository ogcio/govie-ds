import type { Meta, StoryObj } from '@storybook/react-vite';
import { MaxWidth } from '@/atoms/constants';
import { Container } from '@/container/container.js';
import { map } from 'lodash';
import * as stories from '@/atoms/storybook/Container.meta';
import argTypes from '@/atoms/storybook/argTypes';

const meta: Meta<typeof Container> = {
  ...stories.meta,
  title: 'Layout/Container',
  argTypes: {
    ...stories.meta.argTypes,
    className: argTypes.class,
    style: {
      control: { disable: true },
      description: 'Inline styles applied directly to the container element.',
      table: { type: { summary: 'React.CSSProperties' } },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Default: Story = {
  ...stories.Default,
  render: (props) => <Container {...props} />,
};

export const WithInset: Story = {
  ...stories.WithInset,
  render: (props) => <Container {...props} />,
};

export const GuttersOnAndOff: Story = {
  ...stories.GuttersOnAndOff,
  render: () => (
    <div className="gi-flex gi-flex-col gi-gap-8">
      <p>Try scaling the viewport to see the responsive gutters in action.</p>
      <div className="gi-flex gi-flex-col gi-gap-2">
        <span className="gi-font-bold gi-font-primary">gutters: true</span>
        <Container gutters>Sample content with horizontal gutters.</Container>
      </div>
      <div className="gi-flex gi-flex-col gi-gap-2">
        <span className="gi-font-bold gi-font-primary">gutters: false</span>
        <Container gutters={false}>Sample content without horizontal gutters.</Container>
      </div>
    </div>
  ),
};

export const AllMaxWidths: Story = {
  ...stories.AllMaxWidths,
  render: () => (
    <div className="gi-flex gi-flex-col gi-gap-8">
      {map(MaxWidth, (maxWidth) => (
        <div key={maxWidth} className="gi-flex gi-flex-col gi-gap-2">
          <span className="gi-font-bold gi-font-primary">{maxWidth}</span>
          <Container
            maxWidth={maxWidth}
            className="gi-border-sm gi-border-solid gi-border-color-border-system-neutral-subtle"
          >
            Sample content for max width {maxWidth}.
          </Container>
        </div>
      ))}
    </div>
  ),
};
