# PRD — Tema Shopify "Titi Luminárias"

**Versão:** 1.0
**Data:** 2026-03-08
**Status:** Aprovado

---

## 1. Visão Geral do Produto

**Nome do Projeto:** Titi — Tema Shopify Exclusivo
**Produto:** Loja de luminárias de designer produzidas com impressão 3D
**Posicionamento:** Luxo moderno, peças únicas, artesanato tecnológico
**Entregável:** Tema Shopify customizado, não publicado na Theme Store

---

## 2. Objetivo do Negócio

Criar uma experiência de compra premium que comunique:
- **Exclusividade** — cada peça é única, limitada
- **Processo** — a impressão 3D como diferencial e narrativa de marca
- **Design** — o produto como objeto de arte, não apenas utilidade
- **Confiança** — converter visitantes com alto senso estético em compradores

**KPIs esperados:**
- Taxa de conversão ≥ 2%
- Tempo médio na página do produto ≥ 2 min
- Taxa de rejeição ≤ 45%
- LCP ≤ 2.5s (Core Web Vitals)

---

## 3. Personas

### Persona A — "O Arquiteto Consciente"
- Homem ou mulher, 30–45 anos
- Arquiteto, designer de interiores ou profissional criativo
- Busca peças para projetos próprios ou de clientes
- Valoriza originalidade, processo e narrativa do produto
- Compra online com confiança se o site transmite credibilidade

### Persona B — "O Morador Moderno"
- 28–42 anos, classe A/B
- Recém reformou ou decorou um imóvel
- Segue referências de design no Instagram e Pinterest
- Quer uma peça que seja conversa — algo que os convidados notem
- Sensível a estética mas precisa de validação social (avaliações, fotos reais)

---

## 4. Design System

### 4.1 Paleta de Cores

```
Primária:
  --color-bg:          #0A0A0A   /* quase preto — fundo principal */
  --color-surface:     #141414   /* cards, seções alternadas */
  --color-border:      #2A2A2A   /* bordas sutis */

Acento:
  --color-gold:        #C9A96E   /* dourado queimado — luxo sem ostentação */
  --color-gold-light:  #E8D5B0   /* hover states, destaques */

Texto:
  --color-text:        #F5F5F0   /* off-white — principal */
  --color-text-muted:  #8A8A85   /* secundário, metadata */

Feedback:
  --color-success:     #4A9B6F
  --color-error:       #C0392B
```

### 4.2 Tipografia

```
Display (títulos grandes):
  Font: "Cormorant Garamond" — serif elegante, peso 300–600
  Uso: Hero, nome do produto, headings H1/H2

Body (leitura):
  Font: "Inter" — sans-serif limpo, peso 300–400
  Uso: Descrições, menus, labels, botões

Mono (detalhes técnicos):
  Font: "JetBrains Mono" — peso 400
  Uso: Especificações técnicas, dimensões, materiais
```

### 4.3 Espaçamento e Grid

```
Grid: 12 colunas, max-width 1440px
Gutters: 24px (mobile) / 40px (desktop)
Seções: padding vertical 80px (mobile 48px)
Cards: border-radius 2px (quase sem arredondamento — austero)
Botões: border-radius 0 (estilo arquitetônico)
```

### 4.4 Linguagem Visual

- **Fotografia:** Fundo preto/escuro, luz dramática, produto em destaque
- **Espaço negativo:** Muito respiro, minimalismo
- **Micro-animações:** Fade-in suave, hover com translate sutil
- **Ícones:** Line-style, peso 1px, traço fino

---

## 5. Arquitetura de Páginas

### 5.1 Mapa do Site

```
/                          → Home
/collections/all           → Catálogo completo
/collections/[slug]        → Coleção específica (ex: pendentes, arandelas)
/products/[slug]           → Página do produto
/pages/processo            → "Como fazemos" — narrativa 3D
/pages/sobre               → Sobre a Titi
/pages/cuidados            → Guia de cuidados e instalação
/blogs/inspiracoes         → Blog / Editorial
/blogs/inspiracoes/[slug]  → Artigo
/cart                      → Carrinho
/search                    → Busca
/account                   → Conta do cliente
/policies/privacy-policy   → Política de privacidade
/policies/return-policy    → Política de trocas
/policies/shipping-policy  → Política de envio
/404                       → Página não encontrada
```

---

## 6. Especificações por Página

### 6.1 Home (`index`)

**Objetivo:** Causar impacto imediato, comunicar posicionamento e direcionar ao catálogo.

**Seções (editáveis no Shopify Admin):**

| Ordem | Seção | Descrição |
|-------|-------|-----------|
| 1 | `hero-video` | Vídeo ou imagem full-screen com tagline e CTA |
| 2 | `featured-statement` | Frase de manifesto da marca (texto grande centralizado) |
| 3 | `featured-collection` | Grid de produtos em destaque (4–6 itens) |
| 4 | `process-teaser` | 3 steps do processo 3D com ícones e link para /pages/processo |
| 5 | `collection-split` | 2 coleções lado a lado com imagem full-bleed |
| 6 | `editorial-image` | Imagem grande com produto em ambiente real |
| 7 | `testimonials` | Depoimentos de clientes (carrossel) |
| 8 | `newsletter` | Captura de email — "Seja o primeiro a saber" |

---

### 6.2 Página de Produto (`product`)

**Objetivo:** Converter. Transmitir qualidade, unicidade e eliminar objeções.

**Layout:** Split 50/50 — galeria esquerda, info direita (sticky no desktop)

**Componentes:**

```
Galeria:
  - Imagens em grid vertical (scroll) no desktop
  - Swipe em mobile
  - Zoom ao hover
  - Suporte a vídeo curto (processo de impressão)

Informações (lado direito, sticky):
  - Breadcrumb (Coleção > Nome)
  - Badge "Produção sob demanda" ou "Edição limitada"
  - Nome do produto (Cormorant, grande)
  - Preço (com indicação de frete)
  - Selector de variação (cor do filamento, tamanho)
  - Indicador de prazo de produção ("Produzido em ~15 dias")
  - Botão principal: "Encomendar peça"
  - Botão secundário: "Adicionar à lista de desejos"
  - Tabs abaixo do CTA:
      - Descrição
      - Especificações técnicas (dimensões, peso, material, voltagem)
      - Cuidados e instalação
      - Envio e produção

Abaixo do fold:
  - "O processo" — como essa peça foi criada (snippet reutilizável)
  - "Você também pode gostar" (produtos relacionados)
  - Avaliações de clientes
```

---

### 6.3 Coleção (`collection`)

**Objetivo:** Facilitar navegação e descoberta. Manter estética premium.

**Layout:**
- Header da coleção: imagem full-width + nome + descrição curta
- Filtros: sidebar colapsável (desktop) / drawer (mobile)
  - Por tipo (pendente, arandela, mesa, chão)
  - Por material (PLA, PETG, resina)
  - Por cor
  - Por faixa de preço
- Ordenação: relevância, preço, novidades
- Grid de produtos: 3 colunas desktop / 2 mobile / 1 mobile pequeno

**Card de produto:**
```
- Imagem principal (hover → segunda imagem)
- Badge (Novo, Edição limitada, Sob encomenda)
- Nome do produto
- Preço
- Prazo de produção
- Quick Add (CTA discreto no hover)
```

---

### 6.4 Carrinho (`cart`)

- Página de carrinho (não drawer) com layout limpo
- Resumo do pedido com imagem miniatura
- Indicação de prazo total de produção
- Upsell: "Clientes também levaram..."
- Campo de cupom
- CTA: "Finalizar encomenda"

---

### 6.5 Página "Como Fazemos" (`/pages/processo`)

**Objetivo:** Narrativa de marca. Justificar o preço. Criar conexão emocional.

**Estrutura:**
1. Hero com frase de impacto
2. Timeline do processo (design → modelagem → impressão → acabamento → envio)
3. Vídeo ou galeria do processo de impressão
4. Materiais utilizados (com descrição de cada um)
5. "Cada peça é única" — call to action para o catálogo

---

### 6.6 Header (global)

```
Desktop:
  [Logo: TITI]    [Nav: Luminárias | Coleções | Processo | Sobre]    [Busca] [Conta] [Carrinho(n)]

Mobile:
  [Hamburguer]    [Logo: TITI]    [Carrinho(n)]
```

- Fundo: transparente sobre hero / preto ao scroll
- Transição suave de transparente → sólido
- Mega menu simples para coleções

---

### 6.7 Footer (global)

```
Coluna 1: Logo + tagline + redes sociais
Coluna 2: Navegação (Luminárias, Coleções, Processo, Sobre, Blog)
Coluna 3: Suporte (Envio, Trocas, Cuidados, FAQ)
Coluna 4: Newsletter

Rodapé: © Titi | CNPJ | Política de privacidade | Termos
```

---

## 7. Funcionalidades Técnicas

### 7.1 Core (obrigatório)

| Funcionalidade | Descrição |
|---------------|-----------|
| AJAX Cart | Adicionar ao carrinho sem reload |
| Variant Selector | Seleção de cor/tamanho com atualização de preço e imagem |
| Sticky Header | Header fixa ao scroll com transição |
| Lazy Loading | Imagens carregam conforme scroll |
| Mobile Drawer Menu | Menu lateral em mobile |
| Filter & Sort | Filtros na coleção sem reload (Section Rendering API) |
| Predictive Search | Busca com sugestões em tempo real |
| Image Zoom | Zoom na galeria do produto |

### 7.2 Desejável (v1.1)

| Funcionalidade | Descrição |
|---------------|-----------|
| Wishlist | Lista de desejos local (localStorage) |
| Recently Viewed | Produtos vistos recentemente |
| Sticky Product Info | Info do produto fixa no scroll da galeria |
| Video in Gallery | Suporte a vídeo na galeria do produto |

---

## 8. SEO & Performance

### 8.1 SEO

- `<title>` e `<meta description>` editáveis por página
- Open Graph para produto, coleção e artigos
- Schema.org: `Product`, `BreadcrumbList`, `Organization`, `BlogPosting`
- URLs amigáveis (já padrão no Shopify)
- Sitemap automático (Shopify)
- Canonical tags
- `alt` text em todas as imagens via admin

### 8.2 Performance

- CSS crítico inline no `<head>`
- JavaScript deferido / async
- Imagens no formato WebP com fallback
- Fontes com `font-display: swap`
- Nenhuma dependência de jQuery
- Sem bibliotecas externas desnecessárias
- Target: **Lighthouse ≥ 85** em mobile

---

## 9. Internacionalização & Localização

- **Idioma inicial:** Português (pt-BR)
- **Moeda:** BRL (R$)
- Arquivo `locales/pt-BR.json` com todas as strings do tema
- Estrutura preparada para adicionar EN/ES futuramente

---

## 10. Theme Editor (Customizador Shopify)

### Configurações Globais (`settings_schema.json`)

```
Cores:
  - Cor de fundo
  - Cor de acento (gold)
  - Cor de texto

Tipografia:
  - Font heading (padrão: Cormorant Garamond)
  - Font body (padrão: Inter)

Logo:
  - Upload de logo SVG/PNG
  - Largura do logo

Social:
  - Instagram, Pinterest, TikTok

Carrinho:
  - Tipo (página ou drawer)

Rodapé:
  - Texto de copyright
```

---

## 11. Stack Tecnológica

| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| Template | Liquid 2.0 | Obrigatório Shopify |
| CSS | CSS Custom Properties + BEM | Sem framework — controle total |
| JavaScript | Vanilla JS (ES2022+) | Performance, sem dependências |
| Bundler | Shopify CLI (nativo) | Padrão oficial |
| Versionamento | Git | Controle de versões |
| Dev Environment | Shopify CLI 3.x + theme dev | Hot reload local |

---

## 12. Fases de Entrega

```
FASE 1 — Setup & Fundação
  ├── Estrutura de arquivos do tema
  ├── Design system (tokens CSS)
  ├── Layout base (theme.liquid)
  ├── Header e Footer
  └── Entregável: Tema navegável (sem conteúdo)

FASE 2 — Páginas Core
  ├── Home (todas as seções)
  ├── Produto
  ├── Coleção + filtros
  └── Carrinho

FASE 3 — Páginas de Suporte
  ├── Página "Como Fazemos"
  ├── Sobre
  ├── Blog + Artigo
  ├── Busca
  └── 404

FASE 4 — Interatividade
  ├── AJAX Cart
  ├── Variant selector
  ├── Busca preditiva
  └── Filtros dinâmicos

FASE 5 — Theme Editor & Polimento
  ├── settings_schema.json
  ├── Schemas de todas as sections
  ├── Presets de seções
  └── Localização pt-BR

FASE 6 — QA & Performance
  ├── Testes cross-browser (Chrome, Safari, Firefox, Edge)
  ├── Testes mobile (iOS Safari, Android Chrome)
  ├── Lighthouse audit
  ├── Acessibilidade
  └── Deploy final
```

---

## 13. Critérios de Aceite (Definition of Done)

- [ ] Lighthouse Mobile ≥ 85 (Performance, SEO, Acessibilidade)
- [ ] Funciona em iOS Safari 16+ e Android Chrome 110+
- [ ] Funciona em Chrome, Safari, Firefox, Edge (últimas 2 versões)
- [ ] Todas as strings do tema no arquivo de locale (sem texto hardcoded)
- [ ] Todas as seções configuráveis no Shopify Admin
- [ ] AJAX cart funcionando sem recarregar a página
- [ ] Variações de produto atualizando preço e imagem corretamente
- [ ] Busca preditiva retornando resultados em < 300ms
- [ ] Filtros de coleção sem reload de página
- [ ] Nenhum erro de console em produção
- [ ] Schema.org válido (Google Rich Results Test)
