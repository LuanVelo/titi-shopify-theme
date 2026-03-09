/**
 * Titi Luminárias — theme.js
 * JS principal: header, drawer mobile, acessibilidade
 * Vanilla ES2022+ | Sem dependências externas
 */

'use strict';

// ── Marca JS como disponível ─────────────────────────────────
document.documentElement.classList.replace('no-js', 'js');

// ── Header: sticky + transparência ──────────────────────────
const initHeader = () => {
  const header = document.getElementById('site-header');
  if (!header) return;

  const isTransparent = header.classList.contains('header--transparent');
  if (!isTransparent) return;

  const onScroll = () => {
    const scrolled = window.scrollY > 20;
    header.classList.toggle('header--scrolled', scrolled);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // estado inicial
};

// ── Drawer mobile ────────────────────────────────────────────
const initDrawer = () => {
  const drawer     = document.getElementById('mobile-drawer');
  const openBtns   = document.querySelectorAll('[data-action="open-drawer"]');
  const closeBtns  = document.querySelectorAll('[data-action="close-drawer"]');
  const hamburger  = document.querySelector('[data-action="open-drawer"]');

  if (!drawer) return;

  // Elementos focáveis dentro do drawer
  const focusableSelectors = 'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])';
  let focusableElements = [];
  let firstFocusable, lastFocusable;

  const openDrawer = () => {
    drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    document.body.classList.add('drawer-open');
    hamburger?.setAttribute('aria-expanded', 'true');

    focusableElements = [...drawer.querySelectorAll(focusableSelectors)];
    firstFocusable = focusableElements[0];
    lastFocusable  = focusableElements[focusableElements.length - 1];
    firstFocusable?.focus();
  };

  const closeDrawer = () => {
    drawer.setAttribute('aria-hidden', 'true');
    drawer.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    hamburger?.setAttribute('aria-expanded', 'false');
    hamburger?.focus();
  };

  // Trap de foco dentro do drawer
  const trapFocus = (e) => {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    }
  };

  openBtns.forEach(btn => btn.addEventListener('click', openDrawer));
  closeBtns.forEach(btn => btn.addEventListener('click', closeDrawer));

  // Fecha com Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
  });

  document.addEventListener('keydown', trapFocus);
};

// ── Dropdown nav (acessibilidade teclado) ───────────────────
const initDropdowns = () => {
  const dropdownBtns = document.querySelectorAll('.header__nav-link--dropdown');

  dropdownBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // Fecha todos os outros
      dropdownBtns.forEach(b => b.setAttribute('aria-expanded', 'false'));
      btn.setAttribute('aria-expanded', String(!expanded));
    });

    // Fecha ao perder foco
    btn.closest('.header__nav-item')?.addEventListener('mouseleave', () => {
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header__nav-item')) {
      dropdownBtns.forEach(b => b.setAttribute('aria-expanded', 'false'));
    }
  });
};

// ── Animações de entrada (Intersection Observer) ─────────────
const initFadeIn = () => {
  const elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
};

// ── Lazy loading de imagens (fallback para navegadores antigos) ──
const initLazyLoad = () => {
  if ('loading' in HTMLImageElement.prototype) return; // nativo

  const images = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => observer.observe(img));
};

// ── Inicialização ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initDrawer();
  initDropdowns();
  initFadeIn();
  initLazyLoad();
});
