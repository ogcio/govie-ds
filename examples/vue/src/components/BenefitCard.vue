<template>
  <article class="h-full p-6 border-xs border-color-border-system-neutral-subtle rounded">
    <Stack direction="column" :gap="3" align="stretch" class="h-full">
      <span class="text-color-icon-tone-primary-flat-default" aria-hidden="true">
        <slot name="icon" />
      </span>
      <H3 size="sm">{{ title }}</H3>
      <Paragraph class="flex-1"><slot /></Paragraph>
    </Stack>
  </article>
</template>

<script setup lang="ts">
import { H3, Paragraph, Stack } from '@ogcio/design-system-vue';

defineProps<{ title: string }>();
</script>
