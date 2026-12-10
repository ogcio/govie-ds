import type { Meta, StoryObj } from '@storybook/vue3-vite';
import clamp from 'lodash/clamp';
import { computed, ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import * as stories from '../../atoms/storybook/Pagination.meta';
import argTypes from '../../atoms/storybook/argTypes';
import Pagination from '../../pagination/Pagination.vue';
import PaginationButton from '../../pagination/PaginationButton.vue';
import PaginationEllipsis from '../../pagination/PaginationEllipsis.vue';
import PaginationLink from '../../pagination/PaginationLink.vue';
import Stack from '../../Stack.vue';
import { getPaginationList } from '../../atoms/pagination/utils';
import { ArrowBackwardIcon, ArrowForwardIcon } from '../../icons';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Pagination/Pagination',
  component: Pagination,
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<nav>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the `<nav>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaLabelledBy: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

const TOTAL = 10;

export const Default: Story = {
  ...stories.Default,
  render: (args) => ({
    components: { ArrowBackwardIcon, ArrowForwardIcon, Pagination, PaginationButton, PaginationEllipsis },
    setup() {
      const current = ref(5);
      const pages = computed(() => getPaginationList({ current: current.value, total: TOTAL }));
      return { args, current, pages, total: TOTAL };
    },
    template: `
      <Pagination
        :id="args.id"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        :data-testid="args.dataTestId"
      >
        <PaginationButton class="gi-flex gi-gap-2" :disabled="current === 1" @click="current--">
          <ArrowBackwardIcon />
          Previous
        </PaginationButton>
        <template v-for="(page, index) in pages" :key="page === -1 ? 'ellipsis-' + index : page">
          <PaginationEllipsis v-if="page === -1" />
          <PaginationButton v-else :current="page === current" @click="current = page">{{ page }}</PaginationButton>
        </template>
        <PaginationButton class="gi-flex gi-gap-2" :disabled="current === total" @click="current++">
          Next
          <ArrowForwardIcon />
        </PaginationButton>
      </Pagination>
    `,
  }),
};

export const PaginationList: Story = {
  ...stories.PaginationList,
  decorators: [withPreventNavigation],
  render: () => ({
    components: {
      ArrowBackwardIcon,
      ArrowForwardIcon,
      Pagination,
      PaginationButton,
      PaginationEllipsis,
      PaginationLink,
      Stack,
    },
    setup() {
      const lists = [1, 5, TOTAL].map((current) => ({ current, pages: getPaginationList({ current, total: TOTAL }) }));
      return { lists, total: TOTAL };
    },
    template: `
      <Stack align="center" :gap="2">
        <Pagination v-for="list in lists" :key="list.current" :aria-label="'Page ' + list.current + ' of ' + total">
          <PaginationButton v-if="list.current === 1" class="gi-flex gi-gap-2" disabled>
            <ArrowBackwardIcon />
            Previous
          </PaginationButton>
          <PaginationLink v-else class="gi-flex gi-gap-2" href="#">
            <ArrowBackwardIcon />
            Previous
          </PaginationLink>
          <template v-for="(page, index) in list.pages" :key="page === -1 ? 'ellipsis-' + index : page">
            <PaginationEllipsis v-if="page === -1" />
            <PaginationLink v-else href="#" :current="page === list.current">{{ page }}</PaginationLink>
          </template>
          <PaginationButton v-if="list.current === total" class="gi-flex gi-gap-2" disabled>
            Next
            <ArrowForwardIcon />
          </PaginationButton>
          <PaginationLink v-else class="gi-flex gi-gap-2" href="#">
            Next
            <ArrowForwardIcon />
          </PaginationLink>
        </Pagination>
      </Stack>
    `,
  }),
};

export const WithRouter: Story = {
  tags: ['skip-playwright'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`PaginationLink` works with Vue Router through `RouterLink custom`: the slot hands `href` and `navigate` to the design system link. Here the page lives in the `page` query parameter.',
      },
    },
  },
  render: () => ({
    components: {
      ArrowBackwardIcon,
      ArrowForwardIcon,
      Pagination,
      PaginationButton,
      PaginationEllipsis,
      PaginationLink,
      RouterLink,
    },
    setup() {
      const route = useRoute();
      const current = computed(() => {
        const page = Number(route.query.page);
        return Number.isInteger(page) ? clamp(page, 1, TOTAL) : 1;
      });
      const pages = computed(() => getPaginationList({ current: current.value, total: TOTAL }));
      return { current, pages, total: TOTAL };
    },
    template: `
      <Pagination aria-label="Search results pages">
        <PaginationButton v-if="current === 1" class="gi-flex gi-gap-2" disabled>
          <ArrowBackwardIcon />
          Previous
        </PaginationButton>
        <RouterLink v-else :to="{ query: { page: current - 1 } }" custom v-slot="{ href, navigate }">
          <PaginationLink class="gi-flex gi-gap-2" :href="href" @click="navigate">
            <ArrowBackwardIcon />
            Previous
          </PaginationLink>
        </RouterLink>
        <template v-for="(page, index) in pages" :key="page === -1 ? 'ellipsis-' + index : page">
          <PaginationEllipsis v-if="page === -1" />
          <RouterLink v-else :to="{ query: { page } }" custom v-slot="{ href, navigate }">
            <PaginationLink :href="href" :current="page === current" @click="navigate">{{ page }}</PaginationLink>
          </RouterLink>
        </template>
        <PaginationButton v-if="current === total" class="gi-flex gi-gap-2" disabled>
          Next
          <ArrowForwardIcon />
        </PaginationButton>
        <RouterLink v-else :to="{ query: { page: current + 1 } }" custom v-slot="{ href, navigate }">
          <PaginationLink class="gi-flex gi-gap-2" :href="href" @click="navigate">
            Next
            <ArrowForwardIcon />
          </PaginationLink>
        </RouterLink>
      </Pagination>
    `,
  }),
};

export const Tests: Story = {
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  render: WithRouter.render,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('the design system links carry the router hrefs', async () => {
      expect(canvas.getByRole('link', { name: '2' }).getAttribute('href')).toBe('/?page=2');
      expect(canvas.getByRole('link', { name: 'Next' }).getAttribute('href')).toBe('/?page=2');
    });

    await step('clicking a page link navigates through the router and moves the current page', async () => {
      await userEvent.click(canvas.getByRole('link', { name: '5' }));
      await waitFor(() => expect(canvas.getByRole('link', { name: '5' })).toHaveAttribute('aria-current', 'page'));
      expect(canvas.getByRole('link', { name: '1' })).not.toHaveAttribute('aria-current');
      expect(canvas.getByRole('link', { name: 'Previous' }).getAttribute('href')).toBe('/?page=4');
    });
  },
};
