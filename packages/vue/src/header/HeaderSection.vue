<template>
  <CoreHeaderSection v-bind="coreAttrs" :variant="variant" :appearance="appearance" :max-width="maxWidth">
    <slot />
  </CoreHeaderSection>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreHeaderSection from '../atoms/header/HeaderSection.vue';
import type { Props as CoreProps } from '../atoms/header/HeaderSection.vue';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes & {
  /** `utility` is the slim bar above the main row, hidden below the `lg` breakpoint. */
  variant?: CoreProps['variant'];
  appearance?: CoreProps['appearance'];
  maxWidth?: CoreProps['maxWidth'];
};

defineProps<Props>();

const coreAttrs = useCoreAttrs();
</script>
