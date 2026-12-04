<template>
  <CoreHeaderNav v-bind="coreAttrs" :label="label">
    <slot />
  </CoreHeaderNav>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreHeaderNav from '../atoms/header/HeaderNav.vue';
import type { Props as CoreProps } from '../atoms/header/HeaderNav.vue';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes & {
  /** Accessible name of the navigation landmark, rendered as `aria-label`. */
  label: CoreProps['label'];
};

defineProps<Props>();

const coreAttrs = useCoreAttrs();
</script>
