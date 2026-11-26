<template>
  <CoreStack v-bind="coreAttrs" :direction="direction" :gap="gap" :align="align" :justify="justify" :wrap="wrap">
    <slot />
  </CoreStack>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreStack from './atoms/Stack.vue';
import type { Props as CoreProps } from './atoms/Stack.vue';
import { useCoreAttrs } from './attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes & {
  direction?: CoreProps['direction'];
  gap?: CoreProps['gap'];
  align?: CoreProps['align'];
  justify?: CoreProps['justify'];
  wrap?: CoreProps['wrap'];
};

defineProps<Props>();

const coreAttrs = useCoreAttrs();
</script>
