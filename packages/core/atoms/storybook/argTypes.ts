import type { InputType } from 'storybook/internal/types';

export default {
  class: {
    control: false,
    description: 'Additional CSS classes, merged with the classes of the root element.',
    table: { type: { summary: 'string' } },
  },
  style: {
    control: false,
    description: 'Inline styles applied to the root element.',
    table: { type: { summary: 'Record<string, string>' } },
  },
  id: {
    control: { disable: true },
    description: 'Optional id for linking/targeting and aria references.',
    table: { type: { summary: 'string' } },
  },
  dataTestId: {
    control: { disable: true },
    description: 'Test id for targeting the element in automated tests.',
    table: { type: { summary: 'string' } },
  },
} satisfies Record<string, InputType>;
