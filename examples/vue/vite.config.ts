import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { inspector, showcaseVueOptions } from './showcase';

export default defineConfig(({ mode }) => ({
  plugins: mode === 'showcase' ? [vue(showcaseVueOptions), inspector] : [vue()],
}));
