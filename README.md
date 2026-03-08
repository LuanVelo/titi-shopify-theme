# Titi — Tema Shopify Exclusivo

> Luminárias de designer produzidas com impressão 3D. Luxo moderno.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Shopify](https://img.shields.io/badge/platform-Shopify-96BF48)
![Liquid](https://img.shields.io/badge/template-Liquid%202.0-blue)

---

## Sobre o Projeto

Este repositório contém o tema Shopify exclusivo da **Titi Luminárias** — uma loja de luminárias de designer produzidas com impressão 3D, com posicionamento de luxo moderno.

O tema foi desenvolvido do zero, sem uso de temas base, priorizando:
- Performance (Lighthouse ≥ 85)
- Experiência visual premium
- Total controle via Shopify Theme Editor
- Código limpo sem dependências externas

---

## Stack Tecnológica

| Camada | Tecnologia |
|--------|------------|
| Template | Liquid 2.0 |
| CSS | CSS Custom Properties + BEM |
| JavaScript | Vanilla JS (ES2022+) |
| Dev Environment | Shopify CLI 3.x |
| Versionamento | Git + GitHub |

---

## Estrutura do Projeto

```
titi-shopify-theme/
├── assets/          # CSS, JS, imagens, fontes
├── config/          # settings_data.json + settings_schema.json
├── layout/          # theme.liquid (layout base)
├── locales/         # Traduções (pt-BR.json)
├── sections/        # Seções editáveis (header, footer, hero, etc.)
├── snippets/        # Componentes reutilizáveis
├── templates/       # Páginas (index, product, collection, cart...)
├── PRD.md           # Product Requirements Document
└── README.md        # Este arquivo
```

---

## Design System

### Cores

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-bg` | `#0A0A0A` | Fundo principal |
| `--color-surface` | `#141414` | Cards e seções |
| `--color-border` | `#2A2A2A` | Bordas sutis |
| `--color-gold` | `#C9A96E` | Acento — dourado queimado |
| `--color-gold-light` | `#E8D5B0` | Hover states |
| `--color-text` | `#F5F5F0` | Texto principal |
| `--color-text-muted` | `#8A8A85` | Texto secundário |

### Tipografia

| Uso | Font | Peso |
|-----|------|------|
| Títulos / Display | Cormorant Garamond | 300–600 |
| Corpo / UI | Inter | 300–400 |
| Specs técnicas | JetBrains Mono | 400 |

---

## Como Rodar Localmente

### Pré-requisitos

- Node.js 18+
- Shopify CLI 3.x
- Conta Shopify Partners com development store

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/LuanVelo/titi-shopify-theme.git
cd titi-shopify-theme

# 2. Instale o Shopify CLI (se ainda não tiver)
npm install -g @shopify/cli @shopify/theme

# 3. Faça login na sua conta Shopify
shopify auth login

# 4. Rode o servidor de desenvolvimento
shopify theme dev --store=sua-loja.myshopify.com
```

O tema abrirá automaticamente no browser com hot reload. ✅

### Deploy

```bash
# Subir o tema para o store
shopify theme push --store=sua-loja.myshopify.com
```

---

## Fases do Projeto

- [x] **Fase 0** — PRD e documentação
- [ ] **Fase 1** — Setup & Fundação (estrutura, design system, layout base, header, footer)
- [ ] **Fase 2** — Páginas Core (home, produto, coleção, carrinho)
- [ ] **Fase 3** — Páginas de Suporte (processo, sobre, blog, busca, 404)
- [ ] **Fase 4** — Interatividade (AJAX cart, variant selector, busca preditiva, filtros)
- [ ] **Fase 5** — Theme Editor & Polimento (schemas, presets, localização)
- [ ] **Fase 6** — QA & Performance (testes, lighthouse, acessibilidade, deploy)

---

## Documentação

- [PRD — Product Requirements Document](./PRD.md)

---

## Licença

Tema exclusivo — uso privado da Titi Luminárias. Todos os direitos reservados.
