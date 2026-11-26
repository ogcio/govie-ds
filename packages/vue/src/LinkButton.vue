<template>
  <CoreLinkButton
    v-bind="coreAttrs"
    :href="href"
    :variant="variant"
    :appearance="appearance"
    :size="size"
    :external="external"
    :download="download"
    :on-click="(event: MouseEvent) => emit('click', event)"
    :on-focus="(event: FocusEvent) => emit('focus', event)"
    :on-blur="(event: FocusEvent) => emit('blur', event)"
    :on-key-down="(event: KeyboardEvent) => emit('keydown', event)"
    :on-key-up="(event: KeyboardEvent) => emit('keyup', event)"
  >
    <slot />
  </CoreLinkButton>
</template>

<script setup lang="ts">
import type { AnchorHTMLAttributes } from 'vue';
import CoreLinkButton from './atoms/LinkButton.vue';
import type { Props as CoreProps } from './atoms/LinkButton.vue';
import { useCoreAttrs } from './attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ Omit<AnchorHTMLAttributes, 'download'> & {
  href: CoreProps['href'];
  variant?: CoreProps['variant'];
  appearance?: CoreProps['appearance'];
  size?: CoreProps['size'];
  /** Opens the link in a new tab with `rel="noreferrer noopener"`. */
  external?: CoreProps['external'];
  /** `true` or an empty string downloads the target, a string also names the file. */
  download?: CoreProps['download'];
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
