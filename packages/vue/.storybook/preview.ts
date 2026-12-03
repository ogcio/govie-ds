import '@ogcio/theme-govie/theme.css';
import { setup, type Preview, type StoryContext } from '@storybook/vue3-vite';
import { createMemoryHistory, createRouter } from 'vue-router';
import '../fonts.css';
import '../styles.css';
import PageTemplate from './PageTemplate.mdx';

const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/:path(.*)*', component: { render: () => null } }],
});

setup((app) => {
  app.use(router);
});

const preview: Preview = {
  parameters: {
    a11y: { test: 'error' },
    docs: {
      page: PageTemplate,
      source: { transform: transformSource },
    },
  },

  tags: ['autodocs'],

  beforeEach: async () => {
    await router.replace('/');
  },
};

export default preview;

function transformSource(code: string, context: StoryContext): string {
  if (context.parameters.docs?.source?.code) {
    return code;
  }

  const { template } = context.originalStoryFn(context.args, context) as { template?: unknown };
  return typeof template === 'string' ? dedent(template) : code;
}

function dedent(text: string): string {
  const lines = text.replace(/^\n+/, '').trimEnd().split('\n');
  const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return lines.map((line) => line.slice(indent)).join('\n');
}
