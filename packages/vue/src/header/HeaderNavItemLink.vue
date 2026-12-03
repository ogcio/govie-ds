<template>
  <CoreHeaderNavItem :visible="visible">
    <CoreHeaderNavItemLink
      v-bind="coreAttrs"
      :href="href"
      :external="external"
      :download="undefined"
      :on-click="(event: MouseEvent) => emit('click', event)"
      :on-key-down="(event: KeyboardEvent) => emit('keydown', event)"
      :on-key-up="(event: KeyboardEvent) => emit('keyup', event)"
    >
      <slot />
    </CoreHeaderNavItemLink>
  </CoreHeaderNavItem>
</template>

<script setup lang="ts">
import type { AnchorHTMLAttributes } from 'vue';
import CoreHeaderNavItem from '../atoms/header/HeaderNavItem.vue';
import type { Props as ItemProps } from '../atoms/header/HeaderNavItem.vue';
import CoreHeaderNavItemLink from '../atoms/header/HeaderNavItemLink.vue';
import type { Props as CoreProps } from '../atoms/header/HeaderNavItemLink.vue';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ Omit<AnchorHTMLAttributes, 'download'> & {
  href: CoreProps['href'];
  /** Opens the link in a new tab with `rel="noreferrer noopener"`. */
  external?: CoreProps['external'];
  /** Visibility: `true`/`false`, a breakpoint to show from (e.g. `"lg"`), or a per-breakpoint map like `{ base: false, lg: true }`. */
  visible?: ItemProps['visible'];
};

withDefaults(defineProps<Props>(), { external: false, visible: true });

const emit = defineEmits<{
  click: [event: MouseEvent];
  keydown: [event: KeyboardEvent];
  keyup: [event: KeyboardEvent];
}>();

const coreAttrs = useCoreAttrs();
</script>
