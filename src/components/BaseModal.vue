<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
    <div 
      class="modal-content" 
      role="dialog" 
      aria-modal="true" 
      v-a11y
      ref="modalRef"
    >
      <h3 style="margin-top: 0; color: #0f172a;">{{ title }}</h3>
      
      <div style="margin-bottom: 24px; color: #475569;">
        <slot />
      </div>

      <div style="display: flex; gap: 12px; justify-content: flex-end;">
        <BaseButton @click="closeModal" class="ui-button" style="background-color: #e2e8f0; color: #334155;">
          Fechar
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
import { vA11y } from '../plugins/vA11yAudit';
import BaseButton from './BaseButton.vue';

// Definição das propriedades que o modal recebe
const props = defineProps<{
  isOpen: boolean;
  title: string;
}>();

// Definição dos eventos que o modal avisa para o pai
const emit = defineEmits(['close']);
const modalRef = ref<HTMLElement | null>(null);

// Função para disparar o fechamento do modal
const closeModal = () => {
  emit('close');
};

// Escuta a tecla ESC para fechar o modal (Regra fundamental da WCAG)
const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeModal();
};

// Monitora quando o modal abre para gerenciar o comportamento do teclado
watch(() => props.isOpen, async (isOpen) => {
  if (isOpen) {
    window.addEventListener('keydown', handleKeyDown);
    
    // O nextTick garante que o Vue já inseriu o modal no DOM
    await nextTick();
    
    // Verificamos se o valor NÃO é nulo antes de chamar o focus()
    if (modalRef.value) {
      // Definimos o atributo tabIndex para garantir que a div possa receber foco via código
      modalRef.value.setAttribute('tabindex', '-1');
      modalRef.value.focus();
    }
  } else {
    window.removeEventListener('keydown', handleKeyDown);
  }
});
</script>