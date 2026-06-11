import type { Directive } from 'vue';
import axe from 'axe-core';

export const vA11y: Directive = {
  mounted(el) {
    if (import.meta.env.MODE === 'production') return;

    setTimeout(async () => {
      try {
        const results = await axe.run(el, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa']
          }
        });

        if (results.violations.length > 0) {
          // 1. Mantemos o log detalhado no console para o desenvolvedor ver os detalhes técnicos
          console.warn(`[A11y Alerta] Elemento inacessível detectado:`, el);
          console.table(results.violations.map(v => ({ Regra: v.id, Descricao: v.help })));

          // 2. Destacamos o componente problemático com a borda vermelha
          el.style.outline = '2px solid #ef4444';
          el.style.outlineOffset = '2px';

          // --- NOVIDADE: INJEÇÃO DA TAG FLUTUANTE ---

          // Para que a tag flutuante fique posicionada perfeitamente, o elemento pai 
          // ou o próprio elemento precisa ter uma propriedade de posicionamento.
          // Garantimos que o elemento auditado consiga ancorar a tag.
          if (window.getComputedStyle(el).position === 'static') {
            el.style.position = 'relative';
          }

          // Criamos um elemento <span> novo em memória para ser a nossa tag
          const badge = document.createElement('span');
          
          // Definimos o texto que vai aparecer dentro da tag
          badge.innerText = `⚠️ Erro A11y: ${results.violations[0].help}`;

          // Aplicamos os estilos CSS diretamente na tag para deixá-la bonita e flutuante
          Object.assign(badge.style, {
            position: 'absolute',
            top: '-24px',          // Joga a tag para cima do componente
            left: '0',             // Alinha à esquerda
            backgroundColor: '#ef4444', // Vermelho vivo
            color: '#ffffff',      // Texto branco
            fontSize: '11px',
            fontFamily: 'sans-serif',
            fontWeight: 'bold',
            padding: '2px 6px',
            borderRadius: '4px',
            whiteSpace: 'nowrap',  // Impede o texto de quebrar em várias linhas
            zIndex: '9999',        // Garante que vai ficar por cima de qualquer outra coisa
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          });

          // Se o elemento for um <input>, colocar um elemento 'absolute' dentro dele não funciona.
          // Então checamos: se for um input, colocamos a tag logo antes dele no HTML.
          if (el.tagName === 'INPUT' && el.parentElement) {
            // Ajustamos o topo para não cobrir o Label do input
            badge.style.position = 'relative';
            badge.style.top = '0px';
            badge.style.marginBottom = '4px';
            badge.style.display = 'inline-block';
            badge.style.width = 'max-content';
            el.parentElement.insertBefore(badge, el);
          } else {
            // Se for um botão ou uma div, podemos colocar a tag direto dentro dele
            el.appendChild(badge);
          }

        }
      } catch (err) {
        console.error('Erro ao rodar auditoria a11y:', err);
      }
    }, 500);
  }
};