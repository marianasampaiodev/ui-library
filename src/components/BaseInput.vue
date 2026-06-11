<template>
  <div class="ui-input-container" v-a11y>
    <label :for="id" style="font-size: 0.9rem; font-weight: 600; color: #334155;">
      {{ label }}
    </label>
    <input
      :id="id"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      class="ui-input"
      v-bind="$attrs"
    />
  </div>
</template>

<script setup lang="ts">
import { vA11y } from '../plugins/vA11yAudit';
defineProps<{ id: string; label: string; modelValue: string; }>();
defineEmits(['update:modelValue']);
</script>