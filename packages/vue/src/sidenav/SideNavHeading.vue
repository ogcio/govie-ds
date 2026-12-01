<template>
  <li :class="listItemClass">
    <CoreSideNavHeading v-bind="coreAttrs">
      <slot />
    </CoreSideNavHeading>
  </li>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import CoreSideNavHeading from '../atoms/sidenav/SideNavHeading.vue';
import { headingListItemClasses } from '../atoms/sidenav/SideNavItem.styles';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ HTMLAttributes;

defineProps<Props>();

const coreAttrs = useCoreAttrs();
const listItemClass = headingListItemClasses();
</script>
