<template>
  <CoreFooterSection v-bind="coreAttrs" :variant="variant" :max-width="maxWidth">
    <slot />
  </CoreFooterSection>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreFooterSection from '../atoms/footer/FooterSection.vue';
import type { Props as CoreProps } from '../atoms/footer/FooterSection.vue';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes & {
  variant?: CoreProps['variant'];
  maxWidth?: CoreProps['maxWidth'];
};

defineProps<Props>();

const coreAttrs = useCoreAttrs();
</script>
