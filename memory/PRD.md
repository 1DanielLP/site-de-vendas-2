# NebulaGPU — Marketplace (Vanilla JS)

## Problema original
E-commerce/marketplace inspirado no Mercado Livre, em HTML5 + CSS3 + JS Vanilla puro, modular, responsivo, com microanimações, skeletons, carrinho lateral, painel admin local (LocalStorage) e produtos vindo de um array JS (future-proof para um fetch real).

## Decisões do usuário
- Paleta personalizada: #0F172A (fundo), #1E293B (cards), #06B6D4 (neon cyan), #F1F5F9 (texto)
- Nicho atual: **Placas de Vídeo** (GPUs)
- 12-20 produtos mock gerados (16 cadastrados)
- Estrutura: arquivos puros em `/app/frontend/public/` (`index.html`, `style.css`, `app.js`)
- Admin via modal acionado por ícone discreto (engrenagem) no header

## Arquitetura
- `/app/frontend/public/index.html` — Estrutura semântica do marketplace
- `/app/frontend/public/style.css` — CSS Variables, Flex/Grid, animações, responsivo
- `/app/frontend/public/app.js` — Toda a lógica vanilla JS (CONFIG / DATA / STATE / RENDER / ACTIONS / EVENTS)
- `/app/frontend/src/index.js` — Neutralizado para o React não renderizar nada e deixar o site estático

## O que foi implementado (05/02/2026)
- Header sticky com glassmorphism: logo, busca em tempo real, dropdown de categorias, botão admin e botão de carrinho com contador animado
- Banner carrossel 3 slides com setas, dots, autoplay e transições suaves
- Chips de categorias + filtro
- Grid responsivo de produtos com card animado (badge, frete grátis, preço antigo, hover de elevação, lazy load)
- Skeleton loaders durante a renderização inicial
- Carrinho lateral (drawer) com overlay, +/-/remover, subtotal/total, finalizar compra (toast)
- Modal admin com formulário (nome, preço, categoria, imagem URL, frete grátis), lista de itens custom e remoção. Persistência em **LocalStorage**
- Toast de feedback (adicionar/remover/erros)
- Atalhos de teclado: ⌘K/Ctrl+K para focar busca, Esc para fechar drawer/modal
- Totalmente responsivo (mobile/tablet/desktop)
- Fonts: Chakra Petch (headings), Outfit (body), JetBrains Mono (acentos)

## Próximos passos sugeridos (P1/P2)
- P1: Página de detalhes do produto com galeria e specs técnicas
- P1: Filtros por faixa de preço e ordenação (mais barato, mais caro, lançamento)
- P2: Login/Conta + lista de favoritos
- P2: Integração com backend real (substituir `PRODUTOS_PADRAO` por `fetch('/api/produtos')`)
- P2: Checkout completo com gateway de pagamento (Stripe/PIX)
- P2: Cupons de desconto e programa de fidelidade
