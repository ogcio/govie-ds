<template>
  <CoreContainer v-bind="coreAttrs" :inset="inset" :gutters="gutters" :max-width="maxWidth">
    <slot />
  </CoreContainer>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreContainer from './atoms/Container.vue';
import type { Props as CoreProps } from './atoms/Container.vue';
import { useCoreAttrs } from './attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes & {
  inset?: CoreProps['inset'];
  gutters?: CoreProps['gutters'];
  maxWidth?: CoreProps['maxWidth'];
};

withDefaults(defineProps<Props>(), { inset: false, gutters: true, maxWidth: undefined });

const coreAttrs = useCoreAttrs();
</script>
