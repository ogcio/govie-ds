<template>
  <CoreSideNavItem :aria-hidden="ariaHidden">
    <CoreSideNavItemLink
      v-bind="coreAttrs"
      :aria-hidden="ariaHidden"
      :href="href"
      :selected="selected"
      :external="external"
      :download="undefined"
      :on-click="(event: MouseEvent) => emit('click', event)"
      :on-key-down="(event: KeyboardEvent) => emit('keydown', event)"
      :on-key-up="(event: KeyboardEvent) => emit('keyup', event)"
    >
      <slot />
    </CoreSideNavItemLink>
    <CoreSideNavItemAction>
      <slot name="actions" />
    </CoreSideNavItemAction>
  </CoreSideNavItem>
</template>

<script setup lang="ts">
import type { AnchorHTMLAttributes } from 'vue';
import CoreSideNavItem from '../atoms/sidenav/SideNavItem.vue';
import CoreSideNavItemAction from '../atoms/sidenav/SideNavItemAction.vue';
import CoreSideNavItemLink from '../atoms/sidenav/SideNavItemLink.vue';
import type { Props as LinkProps } from '../atoms/sidenav/SideNavItemLink.vue';
import { useCoreAttrs } from '../attrs';

defineOptions({ inheritAttrs: false });

export type Props = /* @vue-ignore */ Omit<AnchorHTMLAttributes, 'download'> & {
  href: LinkProps['href'];
  selected?: LinkProps['selected'];
  /** Opens the link in a new tab with `rel="noreferrer noopener"`. */
  external?: LinkProps['external'];
  ariaHidden?: LinkProps['ariaHidden'];
};

withDefaults(defineProps<Props>(), {
  selected: false,
  external: false,
  ariaHidden: undefined,
});

const emit = defineEmits<{
  click: [event: MouseEvent];
  keydown: [event: KeyboardEvent];
  keyup: [event: KeyboardEvent];
}>();

const coreAttrs = useCoreAttrs();
</script>
