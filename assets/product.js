/**
 * Titi Luminárias — product.js
 * Galeria de imagens, seletor de variações e tabs da página de produto.
 * Vanilla ES2022+ | Sem dependências externas
 */

'use strict';

// ── Galeria: troca de imagem por thumbnail ───────────────────
const initProductGallery = () => {
  const gallery  = document.getElementById('product-gallery');
  if (!gallery) return;

  const mainImg = gallery.querySelector('#product-main-image');
  const thumbs  = gallery.querySelectorAll('.product__gallery-thumb');
  if (!mainImg || !thumbs.length) return;

  const setActiveThumb = (activeThumb) => {
    thumbs.forEach(t => t.classList.remove('is-active'));
    activeThumb.classList.add('is-active');
  };

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      mainImg.src = thumb.dataset.imageUrl;
      mainImg.alt = thumb.dataset.imageAlt || '';
      setActiveThumb(thumb);
    });

    // Suporte a teclado
    thumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        thumb.click();
      }
    });
  });
};

// ── Seletor de variações ─────────────────────────────────────
const initVariantSelector = () => {
  const form = document.querySelector('.product__form');
  if (!form) return;

  // Dados do produto injetados pelo Liquid (JSON serializado)
  const productJsonEl = document.getElementById('product-json');
  if (!productJsonEl) return;

  let productData;
  try {
    productData = JSON.parse(productJsonEl.textContent);
  } catch {
    return;
  }

  const variantSelects = [...form.querySelectorAll('.product__variant-select')];
  const variantIdInput = form.querySelector('#product-variant-id');
  const priceEl        = document.getElementById('product-price');
  const addBtn         = document.getElementById('product-add-btn');
  const mainImg        = document.getElementById('product-main-image');

  if (!variantSelects.length) return;

  /** Retorna as opções selecionadas nos dropdowns */
  const getSelectedOptions = () => variantSelects.map(s => s.value);

  /** Encontra a variante que bate com as opções */
  const findVariant = (options) =>
    productData.variants.find(v => v.options.every((opt, i) => opt === options[i]));

  /** Formata centavos em reais */
  const formatMoney = (cents) =>
    'R$ ' + (cents / 100)
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  /** Atualiza a UI com base na variante selecionada */
  const updateUI = () => {
    const options = getSelectedOptions();
    const variant = findVariant(options);
    if (!variant) return;

    // ID da variante
    if (variantIdInput) variantIdInput.value = variant.id;

    // Preço
    if (priceEl) {
      const priceCurrent  = priceEl.querySelector('.product__price-current');
      const priceCompare  = priceEl.querySelector('.product__price-compare');

      if (priceCurrent) priceCurrent.textContent = formatMoney(variant.price);

      if (priceCompare) {
        if (variant.compare_at_price > variant.price) {
          priceCompare.style.display = '';
          const s = priceCompare.querySelector('s');
          if (s) s.textContent = formatMoney(variant.compare_at_price);
        } else {
          priceCompare.style.display = 'none';
        }
      }
    }

    // Botão de adicionar ao carrinho
    if (addBtn) {
      if (variant.available) {
        addBtn.removeAttribute('disabled');
        addBtn.textContent = 'Encomendar peça';
      } else {
        addBtn.setAttribute('disabled', 'disabled');
        addBtn.textContent = 'Esgotado';
      }
    }

    // Labels de opção selecionada
    variantSelects.forEach(select => {
      const pos = select.dataset.optionPosition;
      const label = document.getElementById(`option-selected-${pos}`);
      if (label) label.textContent = `— ${select.value}`;
    });

    // Imagem da variante (se existir)
    if (variant.featured_image && mainImg) {
      // Shopify retorna URLs no formato cdn.shopify.com/s/files/...
      mainImg.src = variant.featured_image.src.replace(/(\.(jpg|jpeg|png|gif|webp))(\?.*)?$/i, '_900x$1');
      mainImg.alt = variant.featured_image.alt || '';

      // Ativa o thumbnail correspondente
      const thumbs = document.querySelectorAll('.product__gallery-thumb');
      thumbs.forEach(thumb => {
        thumb.classList.remove('is-active');
        if (thumb.dataset.imageUrl === mainImg.src) {
          thumb.classList.add('is-active');
        }
      });
    }

    // Atualiza URL com a variante (sem reload)
    const url = new URL(window.location.href);
    url.searchParams.set('variant', variant.id);
    window.history.replaceState({}, '', url.toString());
  };

  variantSelects.forEach(select => {
    select.addEventListener('change', updateUI);
  });
};

// ── Tabs: descrição, specs, cuidados, envio ──────────────────
const initProductTabs = () => {
  const tabsNav = document.querySelector('.product__tabs-nav');
  if (!tabsNav) return;

  const tabBtns   = [...tabsNav.querySelectorAll('.product__tab-btn')];
  const tabPanels = [...document.querySelectorAll('.product__tab-panel')];

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;

      // Botões
      tabBtns.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      // Painéis
      tabPanels.forEach(panel => panel.classList.remove('is-active'));
      const target = document.getElementById(`tab-${tabId}`);
      if (target) target.classList.add('is-active');
    });
  });
};

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initProductGallery();
  initVariantSelector();
  initProductTabs();
});
