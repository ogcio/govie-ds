<template>
  <CoreSideNav v-bind="coreAttrs">
    <slot />
  </CoreSideNav>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreSideNav from '../atoms/sidenav/SideNav.vue';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes;

defineProps<Props>();

const coreAttrs = useCoreAttrs();
</script>
