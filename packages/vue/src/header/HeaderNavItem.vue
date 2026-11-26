<template>
  <CoreHeaderNavItem :visible="visible">
    <CoreHeaderNavItemButton
      v-bind="coreAttrs"
      :on-click="(event: MouseEvent) => emit('click', event)"
      :on-focus="(event: FocusEvent) => emit('focus', event)"
      :on-blur="(event: FocusEvent) => emit('blur', event)"
      :on-key-down="(event: KeyboardEvent) => emit('keydown', event)"
      :on-key-up="(event: KeyboardEvent) => emit('keyup', event)"
    >
      <slot />
    </CoreHeaderNavItemButton>
  </CoreHeaderNavItem>
</template>

<script setup lang="ts">
import type { ButtonHTMLAttributes } from 'vue';
import CoreHeaderNavItem from '../atoms/header/HeaderNavItem.vue';
import type { Props as ItemProps } from '../atoms/header/HeaderNavItem.vue';
import CoreHeaderNavItemButton from '../atoms/header/HeaderNavItemButton.vue';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ ButtonHTMLAttributes & {
  /** Visibility: `true`/`false`, a breakpoint to show from (e.g. `"lg"`), or a per-breakpoint map like `{ base: false, lg: true }`. */
  visible?: ItemProps['visible'];
};

withDefaults(defineProps<Props>(), { visible: true });

const emit = defineEmits<{
  click: [event: MouseEvent];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
  keydown: [event: KeyboardEvent];
  keyup: [event: KeyboardEvent];
}>();

const coreAttrs = useCoreAttrs();
</script>
