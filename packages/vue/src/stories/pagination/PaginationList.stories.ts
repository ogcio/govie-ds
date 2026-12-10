import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { computed } from 'vue';
import { getPaginationList, type PaginationListProps } from '../../atoms/pagination/utils';
import * as stories from '../../atoms/storybook/PaginationList.meta';
import Pagination from '../../pagination/Pagination.vue';
import PaginationButton from '../../pagination/PaginationButton.vue';
import PaginationEllipsis from '../../pagination/PaginationEllipsis.vue';

const meta: Meta<PaginationListProps> = {
  ...stories.meta,
  title: 'Navigation/Pagination/getPaginationList',
};

export default meta;
type Story = StoryObj<PaginationListProps>;

export const Default: Story = {
  ...stories.Default,
  tags: ['skip-playwright'],
  render: (args) => ({
    components: { Pagination, PaginationButton, PaginationEllipsis },
    setup: () => ({ args, pages: computed(() => getPaginationList(args)) }),
    template: `
      <Pagination :aria-label="'Page ' + args.current + ' of ' + args.total">
        <template v-for="(page, index) in pages" :key="page === -1 ? 'ellipsis-' + index : page">
          <PaginationEllipsis v-if="page === -1" />
          <PaginationButton v-else :current="page === args.current">{{ page }}</PaginationButton>
        </template>
      </Pagination>
    `,
  }),
};

export const Tests: Story = {
  ...stories.TestPaginationList,
  tags: ['!autodocs', '!dev', 'skip-playwright'],
  render: () => ({ template: '' }),
};
