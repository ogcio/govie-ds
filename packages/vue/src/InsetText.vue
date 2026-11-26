<template>
  <CoreInsetText v-bind="coreAttrs">
    <slot />
  </CoreInsetText>
</template>

<script setup lang="ts">
import type { BlockquoteHTMLAttributes } from 'vue';
import CoreInsetText from './atoms/InsetText.vue';
import { useCoreAttrs } from './attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ BlockquoteHTMLAttributes;

defineProps<Props>();

const coreAttrs = useCoreAttrs();
</script>
