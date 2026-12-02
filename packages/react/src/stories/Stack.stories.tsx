import type { Meta, StoryObj } from '@storybook/react-vite';
import _ from 'lodash';
import { Stack } from '@/stack/stack';
import { Direction, AlignItems, Justify } from '@/atoms/constants';
import type { SpacingScale } from '@/atoms/constants';
import * as stories from '@/atoms/storybook/Stack.meta';
import argTypes from '@/atoms/storybook/argTypes';

const meta: Meta<typeof Stack> = {
  ...stories.meta,
  title: 'Layout/Stack',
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
type Story = StoryObj<typeof meta>;

const itemClasses = 'gi-bg-gray-300 gi-p-2 gi-h-[50px] gi-w-[100px] gi-flex gi-items-center gi-justify-center';

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (props) => (
    <Stack {...props}>
      <div className={itemClasses}>Item 1</div>
      <div className={itemClasses}>Item 2</div>
      <div className={itemClasses}>Item 3</div>
    </Stack>
  ),
};

export const Directions: Story = {
  ...stories.Directions,
  render: () => (
    <div className="gi-flex gi-flex-col gi-gap-6">
      {_.map(Direction, (direction) => (
        <div key={direction}>
          <p className="gi-text-sm gi-font-bold gi-mb-2">{direction}</p>
          <Stack dataTestId={`stack-direction-${direction}`} direction={direction} gap={2}>
            <div className={itemClasses}>Item 1</div>
            <div className={itemClasses}>Item 2</div>
            <div className={itemClasses}>Item 3</div>
          </Stack>
        </div>
      ))}
    </div>
  ),
};

export const Alignments: Story = {
  ...stories.Alignments,
  render: () => (
    <div className="gi-flex gi-flex-col gi-gap-6">
      {_.map(AlignItems, (alignment) => (
        <div key={alignment}>
          <p className="gi-text-sm gi-font-bold gi-mb-2">{alignment}</p>
          <Stack
            dataTestId={`stack-align-${alignment}`}
            direction="row"
            gap={2}
            align={alignment}
            className="gi-h-[120px]"
          >
            <div className={itemClasses}>Item 1</div>
            <div className="gi-bg-gray-300 gi-p-2 gi-h-[80px] gi-w-[100px] gi-flex gi-items-center gi-justify-center">
              Tall
            </div>
            <div className={itemClasses}>Item 3</div>
          </Stack>
        </div>
      ))}
    </div>
  ),
};

export const Justifications: Story = {
  ...stories.Justifications,
  render: () => (
    <div className="gi-flex gi-flex-col gi-gap-6">
      {_.map(Justify, (justification) => (
        <div key={justification}>
          <p className="gi-text-sm gi-font-bold gi-mb-2">{justification}</p>
          <Stack dataTestId={`stack-justify-${justification}`} direction="row" gap={2} justify={justification}>
            <div className={itemClasses}>Item 1</div>
            <div className={itemClasses}>Item 2</div>
            <div className={itemClasses}>Item 3</div>
          </Stack>
        </div>
      ))}
    </div>
  ),
};

export const GapScale: Story = {
  ...stories.GapScale,
  render: () => (
    <div className="gi-flex gi-flex-col gi-gap-6">
      {_.map([0, 1, 2, 4, 6, 8] as SpacingScale[], (gap) => (
        <div key={gap}>
          <p className="gi-text-sm gi-font-bold gi-mb-2">gap={gap}</p>
          <Stack dataTestId={`stack-gap-${gap}`} direction="row" gap={gap}>
            <div className={itemClasses}>Item 1</div>
            <div className={itemClasses}>Item 2</div>
            <div className={itemClasses}>Item 3</div>
          </Stack>
        </div>
      ))}
    </div>
  ),
};

export const Responsive: Story = {
  ...stories.Responsive,
  render: (props) => (
    <Stack {...props}>
      <div className={itemClasses}>Item 1</div>
      <div className={itemClasses}>Item 2</div>
      <div className={itemClasses}>Item 3</div>
    </Stack>
  ),
};

export const Wrapped: Story = {
  ...stories.Wrapped,
  render: () => (
    <Stack dataTestId="stack-wrap-test" direction="row" gap={2} wrap>
      {_.map(_.range(1, 13), (index) => (
        <div key={index} className={itemClasses}>
          Item {index}
        </div>
      ))}
    </Stack>
  ),
};
