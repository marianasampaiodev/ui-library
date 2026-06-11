<template>
  <button
    v-a11y
    :aria-label="ariaLabel"
    :disabled="disabled"
    class="ui-button"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { vA11y } from '../plugins/vA11yAudit';
defineProps<{ ariaLabel?: string; disabled?: boolean; }>();
</script>