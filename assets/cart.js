/**
 * Titi Luminárias — cart.js
 * Controles de quantidade e remoção de itens na página do carrinho.
 * Fase 2: submissão via form nativo (sem AJAX).
 * Fase 4: será refatorado para AJAX Cart com Section Rendering API.
 * Vanilla ES2022+ | Sem dependências externas
 */

'use strict';

// ── Controles de quantidade ───────────────────────────────────
const initCartQuantity = () => {
  const form = document.getElementById('cart-form');
  if (!form) return;

  form.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const index  = btn.dataset.index;
    if (!index) return;

    // Encontra o input de quantidade correspondente ao índice
    const inputs = form.querySelectorAll('[data-quantity-input]');
    const input  = inputs[parseInt(index, 10) - 1];
    if (!input) return;

    let value = parseInt(input.value, 10) || 0;

    if (action === 'increase') {
      value += 1;
    } else if (action === 'decrease') {
      value = Math.max(0, value - 1);
    }

    input.value = value;

    // Submete o form para atualizar o carrinho
    form.submit();
  });
};

// ── Botão de remover item ─────────────────────────────────────
const initCartRemove = () => {
  const form = document.getElementById('cart-form');
  if (!form) return;

  form.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-index][data-action]');
    if (btn) return; // já tratado acima

    const removeBtn = e.target.closest('.cart-item__remove[data-index]');
    if (!removeBtn) return;

    const index = removeBtn.dataset.index;
    const inputs = form.querySelectorAll('[data-quantity-input]');
    const input  = inputs[parseInt(index, 10) - 1];
    if (!input) return;

    input.value = 0;
    form.submit();
  });
};

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initCartQuantity();
  initCartRemove();
});
