<template>
  <CoreGrid v-bind="coreAttrs" :container="container" :columns="columns" :gap="gap" :size="size">
    <slot />
  </CoreGrid>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreGrid from './atoms/Grid.vue';
import type { Props as CoreProps } from './atoms/Grid.vue';
import { useCoreAttrs } from './attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes & {
  container?: CoreProps['container'];
  columns?: CoreProps['columns'];
  gap?: CoreProps['gap'];
  size?: CoreProps['size'];
};

defineProps<Props>();

const coreAttrs = useCoreAttrs();
</script>
