# CLAUDE.md — Contexto do Projeto Titi Shopify Theme

Este arquivo contém todo o contexto necessário para continuar o desenvolvimento do tema Shopify da Titi Luminárias. Leia este arquivo antes de qualquer ação no projeto.

---

## O que é este projeto

Estamos desenvolvendo um **tema Shopify exclusivo** para a **Titi Luminárias** — uma loja que vende luminárias de designer produzidas com impressão 3D. O posicionamento é de **luxo moderno**: peças únicas, sofisticadas, com narrativa de processo artesanal tecnológico.

O tema está sendo criado do zero (sem tema base), com foco em performance, estética premium e total controle via Shopify Theme Editor.

---

## Repositório

- **GitHub:** https://github.com/LuanVelo/titi-shopify-theme
- **Owner:** LuanVelo
- **Visibilidade:** Público

---

## Ferramentas & Integrações Configuradas

| Ferramenta | Status | Observações |
|------------|--------|-------------|
| GitHub MCP | ✅ Conectado | Token configurado no claude_desktop_config.json |
| Shopify CLI | ⏳ Pendente | Instalar: `npm install -g @shopify/cli @shopify/theme` |
| Shopify Dev Store | ⏳ Pendente | Criar em partners.shopify.com |

### Localização do config do Claude (Windows)
```
C:\Users\luanm\AppData\Local\Packages\Claude_pzs8sxrjxfjjc\LocalCache\Roaming\Claude\claude_desktop_config.json
```

---

## Negócio & Posicionamento

- **Nome:** Titi Luminárias
- **Produto:** Luminárias de designer produzidas com impressão 3D
- **Posicionamento:** Luxo moderno, peças únicas, artesanato tecnológico
- **Diferencial:** O processo de impressão 3D como narrativa de marca
- **Público-alvo:**
  - Arquitetos e designers de interiores (30–45 anos)
  - Moradores modernos com alto senso estético (28–42 anos, classe A/B)
- **Funcionalidades especiais:** Nenhuma — foco em execução impecável do core

---

## Design System Definido

### Paleta de Cores
```css
--color-bg:          #0A0A0A   /* fundo principal */
--color-surface:     #141414   /* cards, seções */
--color-border:      #2A2A2A   /* bordas */
--color-gold:        #C9A96E   /* acento dourado */
--color-gold-light:  #E8D5B0   /* hover states */
--color-text:        #F5F5F0   /* texto principal */
--color-text-muted:  #8A8A85   /* texto secundário */
--color-success:     #4A9B6F
--color-error:       #C0392B
```

### Tipografia
| Uso | Font | Peso |
|-----|------|------|
| Títulos / Display | Cormorant Garamond | 300–600 |
| Corpo / UI | Inter | 300–400 |
| Specs técnicas | JetBrains Mono | 400 |

### Grid & Espaçamento
- Grid: 12 colunas, max-width 1440px
- Gutters: 24px mobile / 40px desktop
- Seções: padding 80px vertical (48px mobile)
- Border-radius: 2px em cards, 0 em botões

### Linguagem Visual
- Fundo escuro, luz dramática nas fotos
- Muito espaço negativo — minimalismo austero
- Micro-animações: fade-in suave, hover com translate sutil
- Ícones: line-style, traço de 1px

---

## Stack Tecnológica

| Camada | Tecnologia |
|--------|------------|
| Template | Liquid 2.0 |
| CSS | CSS Custom Properties + BEM (sem framework) |
| JavaScript | Vanilla JS ES2022+ (sem jQuery, sem libs externas) |
| Dev Environment | Shopify CLI 3.x (`shopify theme dev`) |
| Versionamento | Git + GitHub |

---

## Estrutura de Arquivos do Tema

```
titi-shopify-theme/
├── assets/
│   ├── base.css           # Design system, tokens, reset
│   ├── theme.js           # JS principal
│   └── ...
├── config/
│   ├── settings_data.json
│   └── settings_schema.json
├── layout/
│   └── theme.liquid       # Layout base (wrapper de todas as páginas)
├── locales/
│   └── pt-BR.json         # Todas as strings do tema
├── sections/
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero-video.liquid
│   ├── featured-collection.liquid
│   ├── featured-statement.liquid
│   ├── process-teaser.liquid
│   ├── collection-split.liquid
│   ├── editorial-image.liquid
│   ├── testimonials.liquid
│   └── newsletter.liquid
├── snippets/
│   ├── product-card.liquid
│   ├── icon.liquid
│   └── process-block.liquid
├── templates/
│   ├── index.json
│   ├── product.json
│   ├── collection.json
│   ├── cart.json
│   ├── search.json
│   ├── page.json
│   ├── page.processo.json
│   ├── blog.json
│   ├── article.json
│   ├── 404.json
│   └── customers/
│       ├── login.json
│       ├── register.json
│       └── account.json
├── CLAUDE.md              # Este arquivo
├── PRD.md                 # Product Requirements Document
└── README.md              # Documentação do projeto
```

---

## Fases do Projeto

### ✅ Fase 0 — Planejamento (CONCLUÍDA)
- [x] PRD criado e aprovado
- [x] Repositório GitHub criado
- [x] README.md publicado
- [x] PRD.md publicado
- [x] CLAUDE.md criado

### 🔲 Fase 1 — Setup & Fundação (PRÓXIMA)
- [ ] Criar estrutura completa de pastas e arquivos
- [ ] `layout/theme.liquid` — layout base
- [ ] `assets/base.css` — design system completo (tokens, reset, tipografia, grid)
- [ ] `config/settings_schema.json` — configurações globais do tema
- [ ] `locales/pt-BR.json` — strings iniciais
- [ ] `sections/header.liquid` — header com sticky e transparência
- [ ] `sections/footer.liquid` — footer com 4 colunas

### 🔲 Fase 2 — Páginas Core
- [ ] Home (`templates/index.json` + todas as sections)
- [ ] Produto (`templates/product.json` + section de produto)
- [ ] Coleção (`templates/collection.json` + filtros)
- [ ] Carrinho (`templates/cart.json`)

### 🔲 Fase 3 — Páginas de Suporte
- [ ] Página "Como Fazemos" (`/pages/processo`)
- [ ] Sobre (`/pages/sobre`)
- [ ] Blog + Artigo
- [ ] Busca (`/search`)
- [ ] 404

### 🔲 Fase 4 — Interatividade (JS)
- [ ] AJAX Cart (adicionar sem reload)
- [ ] Variant Selector (variações de produto)
- [ ] Busca preditiva
- [ ] Filtros dinâmicos na coleção (Section Rendering API)
- [ ] Image zoom na galeria

### 🔲 Fase 5 — Theme Editor & Polimento
- [ ] Schemas de todas as sections (editáveis no admin)
- [ ] Presets de seções para cada template
- [ ] Localização completa pt-BR

### 🔲 Fase 6 — QA & Performance
- [ ] Lighthouse Mobile ≥ 85
- [ ] Testes cross-browser
- [ ] Testes mobile (iOS Safari, Android Chrome)
- [ ] Acessibilidade WCAG 2.1 AA
- [ ] Schema.org validado
- [ ] Deploy final

---

## Páginas & URLs

| URL | Template | Status |
|-----|----------|--------|
| `/` | index | 🔲 |
| `/collections/all` | collection | 🔲 |
| `/collections/[slug]` | collection | 🔲 |
| `/products/[slug]` | product | 🔲 |
| `/pages/processo` | page.processo | 🔲 |
| `/pages/sobre` | page | 🔲 |
| `/pages/cuidados` | page | 🔲 |
| `/blogs/inspiracoes` | blog | 🔲 |
| `/cart` | cart | 🔲 |
| `/search` | search | 🔲 |
| `/account` | customers/* | 🔲 |
| `/404` | 404 | 🔲 |

---

## Funcionalidades Core a Implementar

| Funcionalidade | Arquivo | Status |
|---------------|---------|--------|
| AJAX Cart | `assets/cart.js` | 🔲 |
| Variant Selector | `assets/product.js` | 🔲 |
| Sticky Header | `sections/header.liquid` | 🔲 |
| Lazy Loading | `layout/theme.liquid` | 🔲 |
| Mobile Drawer Menu | `sections/header.liquid` | 🔲 |
| Filter & Sort | `sections/collection-filters.liquid` | 🔲 |
| Predictive Search | `assets/search.js` | 🔲 |
| Image Zoom | `assets/product.js` | 🔲 |

---

## Convenções de Código

- **CSS:** metodologia BEM (`.section__element--modifier`)
- **JS:** Vanilla ES2022+, sem jQuery, Web Components quando possível
- **Liquid:** comentários em português, lógica simples e legível
- **Commits:** mensagens em português, prefixos (`feat:`, `fix:`, `docs:`, `chore:`)
- **Strings:** NUNCA hardcoded — sempre via `locales/pt-BR.json`

---

## Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/LuanVelo/titi-shopify-theme.git
cd titi-shopify-theme

# 2. Instale o Shopify CLI
npm install -g @shopify/cli @shopify/theme

# 3. Login na conta Shopify Partners
shopify auth login

# 4. Rode o servidor de desenvolvimento
shopify theme dev --store=sua-loja.myshopify.com
```

---

## Pendências & Decisões em Aberto

- [ ] Criar conta no Shopify Partners
- [ ] Criar Development Store para testes
- [ ] Definir nome do store (ex: `titi-dev.myshopify.com`)
- [ ] Instalar Shopify CLI na máquina de desenvolvimento

---

## Histórico de Decisões

| Data | Decisão | Motivo |
|------|---------|--------|
| 2026-03-08 | Tema exclusivo (não Theme Store) | Produto de nicho, sem necessidade de publicação |
| 2026-03-08 | Fundo escuro (#0A0A0A) como base | Posicionamento luxury, contraste dramático |
| 2026-03-08 | Gold (#C9A96E) como acento | Luxo sem ostentação — dourado queimado, não brilhante |
| 2026-03-08 | Cormorant Garamond para display | Elegância editorial, associação com moda/design |
| 2026-03-08 | Vanilla JS sem frameworks | Performance — sem dependências externas |
| 2026-03-08 | Carrinho em página (não drawer) | Mais espaço para upsell e revisão do pedido |
