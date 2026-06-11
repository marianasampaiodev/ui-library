<template>
  <div class="playground-container">
    <header style="margin-bottom: 32px;">
      <h1 style="color: #0f172a; font-size: 2.2rem; margin-bottom: 8px;">A11y Design System</h1>
      <p style="color: #64748b; font-size: 1.1rem; margin-top: 0;">
        Biblioteca de componentes Vue 3 com inteligência de auditoria automatizada integrada.
      </p>
    </header>

    <section class="panel-sucesso">
      <h2 style="color: #166534; font-size: 1.3rem; margin-top: 0; margin-bottom: 16px;">
        ✅ Componentes em Conformidade
      </h2>
      
      <BaseInput id="user-email" label="Endereço de E-mail" v-model="email" placeholder="exemplo@email.com" />
      
      <div style="display: flex; gap: 12px; margin-top: 16px;">
        <BaseButton style="background-color: #16a34a; color: #ffffff;" @click="isModalOpen = true">
          Abrir Modal Acessível
        </BaseButton>
      </div>
    </section>

    <section class="panel-erro">
      <h2 style="color: #991b1b; font-size: 1.3rem; margin-top: 0; margin-bottom: 16px;">
        🚨 Demonstração do Motor de Auditoria
      </h2>
      <p style="font-size: 0.95rem; color: #7f1d1d; margin-bottom: 20px;">
        Abaixo, componentes configurados incorretamente de propósito. Nosso plugin injeta os Badges vermelhos em tempo real para o desenvolvedor.
      </p>
      
      <BaseInput id="" label="Campo sem ID Conectado" v-model="erroInput" />

      <BaseButton style="background-color: #991b1b; color: #f1f5f9; margin-top: 12px;">
        Contraste Inválido
      </BaseButton>
    </section>

    <BaseModal :isOpen="isModalOpen" title="Confirmação de Cadastro" @close="isModalOpen = false">
      Este é um componente de modal estruturado seguindo rigorosamente as especificações do WAI-ARIA. 
      Experimente fechar pressionando a tecla <kbd style="background: #e2e8f0; padding: 2px 4px; border-radius: 4px;">Esc</kbd> do seu teclado.
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import BaseButton from './components/BaseButton.vue';
import BaseInput from './components/BaseInput.vue';
import BaseModal from './components/BaseModal.vue';

const email = ref('');
const erroInput = ref('');
const isModalOpen = ref(false);
</script>