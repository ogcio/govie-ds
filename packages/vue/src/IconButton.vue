<template>
  <CoreIconButton
    v-bind="coreAttrs"
    :variant="variant"
    :appearance="appearance"
    :size="size"
    :on-click="(event: MouseEvent) => emit('click', event)"
    :on-focus="(event: FocusEvent) => emit('focus', event)"
    :on-blur="(event: FocusEvent) => emit('blur', event)"
    :on-key-down="(event: KeyboardEvent) => emit('keydown', event)"
    :on-key-up="(event: KeyboardEvent) => emit('keyup', event)"
  >
    <slot />
  </CoreIconButton>
</template>

<script setup lang="ts">
import type { ButtonHTMLAttributes } from 'vue';
import CoreIconButton from './atoms/IconButton.vue';
import type { Props as CoreProps } from './atoms/IconButton.vue';
import { useCoreAttrs } from './attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ ButtonHTMLAttributes & {
  variant?: CoreProps['variant'];
  appearance?: CoreProps['appearance'];
  size?: CoreProps['size'];
};

defineProps<Props>();

const emit = defineEmits<{
  click: [event: MouseEvent];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
  keydown: [event: KeyboardEvent];
  keyup: [event: KeyboardEvent];
}>();

const coreAttrs = useCoreAttrs();
</script>
