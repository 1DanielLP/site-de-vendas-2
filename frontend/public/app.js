/* =========================================================
   NebulaGPU — Marketplace de Placas de Vídeo
   ---------------------------------------------------------
   Arquivo único, totalmente vanilla JS.
   Estrutura geral:
     1) CONFIG          -> Textos, categorias, slides
     2) DATA / "DB"     -> Array de produtos (substituível por fetch())
     3) STATE           -> Estado global da aplicação
     4) UTILS           -> Helpers (formatadores, $/$$, toast)
     5) RENDER          -> Funções de renderização
     6) ACTIONS         -> Carrinho, admin, busca, filtros
     7) EVENTS          -> Bind global
   ---------------------------------------------------------
   Para conectar a um backend real, edite carregarProdutos()
   substituindo a leitura local por: fetch('/api/produtos').
   ========================================================= */

/* =========================================================
   1) CONFIG  — Edite à vontade para customizar o site
========================================================= */
const CONFIG = {
  storeName: 'NebulaGPU',
  currency: 'BRL',
  locale: 'pt-BR',
  // Slides do carrossel principal
  slides: [
    {
      tag: 'Lançamento',
      title: 'A nova era começa com a <em>RTX 5090</em>',
      desc: 'Performance brutal, ray-tracing acelerado por IA e até 32GB de VRAM. Pré-venda aberta.',
      cta: 'Ver placa',
      gradient: 'rgba(6,182,212,.45)',
      image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80'
    },
    {
      tag: 'Frete Grátis',
      title: 'Linha <em>RTX 40 Super</em> com até 25% OFF',
      desc: 'As GPUs queridinhas dos gamers e creators agora com frete grátis para todo o Brasil.',
      cta: 'Aproveitar',
      gradient: 'rgba(34,211,238,.4)',
      image: 'https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&w=900&q=80'
    },
    {
      tag: 'AMD Radeon',
      title: 'Domine 4K com a <em>RX 7900 XTX</em>',
      desc: 'Arquitetura RDNA 3 com 24GB GDDR6 — o equilíbrio perfeito entre preço e potência.',
      cta: 'Conferir',
      gradient: 'rgba(248,113,113,.35)',
      image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=900&q=80'
    }
  ],
  // Lista oficial de categorias (pode ser ampliada via admin)
  categorias: ['NVIDIA', 'AMD', 'Intel', 'Workstation']
};

/* =========================================================
   2) DATA — Array de produtos (simula o banco de dados)
   ---------------------------------------------------------
   FUTURE-PROOF: para conectar a uma API real, substitua a
   função carregarProdutos() por uma chamada fetch().
========================================================= */
const PRODUTOS_PADRAO = [
  { id:'p01', titulo:'NVIDIA GeForce RTX 4090 24GB Founders Edition', preco:18999.90, precoAntigo:21999.00, categoria:'NVIDIA', freteGratis:true,  imagem:'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80', badge:'Top' },
  { id:'p02', titulo:'NVIDIA GeForce RTX 4080 Super 16GB GDDR6X',     preco:9499.00,  precoAntigo:10499.00, categoria:'NVIDIA', freteGratis:true,  imagem:'https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&w=600&q=80' },
  { id:'p03', titulo:'NVIDIA RTX 4070 Ti Super 16GB OC Edition',       preco:6299.90,  precoAntigo:6899.00,  categoria:'NVIDIA', freteGratis:true,  imagem:'https://images.unsplash.com/photo-1622957461168-202e611c2d57?auto=format&fit=crop&w=600&q=80' },
  { id:'p04', titulo:'NVIDIA RTX 4060 Ti 8GB Dual Fan',                preco:2799.00,  precoAntigo:null,     categoria:'NVIDIA', freteGratis:false, imagem:'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80' },
  { id:'p05', titulo:'NVIDIA RTX 4060 8GB Low Profile ITX',             preco:2199.00,  precoAntigo:2599.00,  categoria:'NVIDIA', freteGratis:true,  imagem:'https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=600&q=80' },
  { id:'p06', titulo:'AMD Radeon RX 7900 XTX 24GB GDDR6',               preco:7499.00,  precoAntigo:8199.00,  categoria:'AMD',    freteGratis:true,  imagem:'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&w=600&q=80', badge:'Oferta' },
  { id:'p07', titulo:'AMD Radeon RX 7800 XT 16GB Gaming OC',            preco:4299.00,  precoAntigo:null,     categoria:'AMD',    freteGratis:true,  imagem:'https://images.unsplash.com/photo-1640955014216-75201056c829?auto=format&fit=crop&w=600&q=80' },
  { id:'p08', titulo:'AMD Radeon RX 7700 XT 12GB Pulse',                preco:3399.00,  precoAntigo:3799.00,  categoria:'AMD',    freteGratis:false, imagem:'https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=600&q=80' },
  { id:'p09', titulo:'AMD Radeon RX 7600 8GB Dual Fan',                 preco:1999.90,  precoAntigo:null,     categoria:'AMD',    freteGratis:true,  imagem:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80' },
  { id:'p10', titulo:'Intel Arc A770 16GB Limited Edition',             preco:2399.00,  precoAntigo:2799.00,  categoria:'Intel',  freteGratis:true,  imagem:'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=81', badge:'Novo' },
  { id:'p11', titulo:'Intel Arc A750 8GB Photon',                       preco:1499.00,  precoAntigo:null,     categoria:'Intel',  freteGratis:false, imagem:'https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&w=600&q=81' },
  { id:'p12', titulo:'NVIDIA RTX 6000 Ada Generation 48GB Workstation', preco:42999.00, precoAntigo:null,     categoria:'Workstation', freteGratis:true, imagem:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=82' },
  { id:'p13', titulo:'NVIDIA RTX A5000 24GB Workstation Pro',           preco:21999.00, precoAntigo:24999.00, categoria:'Workstation', freteGratis:true, imagem:'https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=600&q=82' },
  { id:'p14', titulo:'NVIDIA RTX 3060 12GB Ventus 2X OC',               preco:1899.90,  precoAntigo:2299.00,  categoria:'NVIDIA', freteGratis:true,  imagem:'https://images.unsplash.com/photo-1640955014216-75201056c829?auto=format&fit=crop&w=600&q=82' },
  { id:'p15', titulo:'AMD Radeon Pro W7900 48GB Workstation',           preco:35999.00, precoAntigo:null,     categoria:'Workstation', freteGratis:true, imagem:'https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=600&q=82' },
  { id:'p16', titulo:'NVIDIA RTX 4070 12GB Founders Edition',            preco:4699.00,  precoAntigo:5199.00,  categoria:'NVIDIA', freteGratis:true,  imagem:'https://images.unsplash.com/photo-1622957461168-202e611c2d57?auto=format&fit=crop&w=600&q=82' }
];

/* =========================================================
   3) STATE — estado em memória
========================================================= */
const LS_KEYS = { custom:'nebula_custom_products', cart:'nebula_cart' };

const state = {
  produtos: [],         // produtos completos (padrão + custom)
  carrinho: [],         // [{id, qty}]
  filtro: 'Todos',      // categoria filtrada
  busca: '',            // termo de busca
  slideIndex: 0
};

/* =========================================================
   4) UTILS
========================================================= */
const $  = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

const formatBRL = (v) =>
  new Intl.NumberFormat(CONFIG.locale, { style:'currency', currency:CONFIG.currency }).format(v);

const showToast = (msg, icon='check-circle') => {
  const t = $('#toast');
  t.innerHTML = `<i class="fa-solid fa-${icon}"></i> ${msg}`;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=>t.classList.remove('show'), 2200);
};

const safeLoad = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
  catch { return fallback; }
};
const safeSave = (key, value) => localStorage.setItem(key, JSON.stringify(value));

/* =========================================================
   5) CARREGAMENTO DE DADOS
   ---------------------------------------------------------
   Substitua aqui por fetch() quando integrar com backend.
========================================================= */
function carregarProdutos(){
  // Exemplo futuro: const data = await fetch('/api/produtos').then(r=>r.json());
  const customs = safeLoad(LS_KEYS.custom, []);
  state.produtos = [...customs, ...PRODUTOS_PADRAO];
}

function carregarCarrinho(){
  state.carrinho = safeLoad(LS_KEYS.cart, []);
}
function salvarCarrinho(){ safeSave(LS_KEYS.cart, state.carrinho); }

/* =========================================================
   6) RENDER — Carrossel
========================================================= */
function renderCarrossel(){
  const wrap = $('#carouselSlides');
  wrap.innerHTML = CONFIG.slides.map((s,i)=>`
    <div class="slide ${i===0?'active':''}" style="--g-color:${s.gradient}">
      <div class="slide-content">
        <span class="slide-tag"><i class="fa-solid fa-bolt"></i> ${s.tag}</span>
        <h2 class="slide-title">${s.title}</h2>
        <p class="slide-desc">${s.desc}</p>
        <a class="slide-cta" href="#productGrid" data-testid="slide-cta-${i}">${s.cta} <i class="fa-solid fa-arrow-right"></i></a>
      </div>
      <div class="slide-img"><img src="${s.image}" alt="" loading="lazy" /></div>
    </div>
  `).join('');

  // dots
  const dots = $('#carouselDots');
  dots.innerHTML = CONFIG.slides.map((_,i)=>`<button class="dot ${i===0?'active':''}" data-i="${i}" data-testid="carousel-dot-${i}" aria-label="Slide ${i+1}"></button>`).join('');
  dots.querySelectorAll('.dot').forEach(btn=>{
    btn.addEventListener('click',()=>irParaSlide(+btn.dataset.i));
  });
}
function irParaSlide(i){
  const total = CONFIG.slides.length;
  state.slideIndex = (i + total) % total;
  $('#carouselSlides').style.transform = `translateX(-${state.slideIndex*100}%)`;
  $$('#carouselDots .dot').forEach((d,idx)=>d.classList.toggle('active', idx===state.slideIndex));
  $$('.slide').forEach((s,idx)=>s.classList.toggle('active', idx===state.slideIndex));
}
function iniciarAutoplay(){
  clearInterval(iniciarAutoplay._i);
  iniciarAutoplay._i = setInterval(()=>irParaSlide(state.slideIndex+1), 6000);
}

/* =========================================================
   RENDER — Categorias (chips + dropdown)
========================================================= */
function categoriasDisponiveis(){
  const set = new Set([...CONFIG.categorias, ...state.produtos.map(p=>p.categoria)]);
  return ['Todos', ...Array.from(set)];
}

function renderCategorias(){
  const cats = categoriasDisponiveis();
  // chips
  $('#categoryChips').innerHTML = cats.map(c=>`
    <button class="chip ${c===state.filtro?'active':''}" data-cat="${c}" data-testid="chip-${c}">${c}</button>
  `).join('');
  $$('#categoryChips .chip').forEach(b=>{
    b.addEventListener('click',()=>{ state.filtro = b.dataset.cat; renderCategorias(); renderProdutos(); });
  });

  // dropdown
  const icons = { 'Todos':'grip', 'NVIDIA':'microchip', 'AMD':'gauge-high', 'Intel':'memory', 'Workstation':'briefcase' };
  $('#categoriesMenu').innerHTML = cats.map(c=>`
    <button class="${c===state.filtro?'active':''}" data-cat="${c}" data-testid="menu-cat-${c}">
      <i class="fa-solid fa-${icons[c] || 'tag'}"></i> ${c}
    </button>
  `).join('');
  $$('#categoriesMenu button').forEach(b=>{
    b.addEventListener('click',()=>{
      state.filtro = b.dataset.cat;
      $('#categoriesBtn').parentElement.classList.remove('open');
      renderCategorias(); renderProdutos();
    });
  });

  // datalist do admin (autocomplete de categorias)
  $('#catList').innerHTML = cats.filter(c=>c!=='Todos').map(c=>`<option value="${c}"></option>`).join('');
}

/* =========================================================
   RENDER — Produtos
========================================================= */
function produtosFiltrados(){
  const term = state.busca.trim().toLowerCase();
  return state.produtos.filter(p=>{
    const okCat = state.filtro==='Todos' || p.categoria===state.filtro;
    const okBusca = !term ||
      p.titulo.toLowerCase().includes(term) ||
      p.categoria.toLowerCase().includes(term);
    return okCat && okBusca;
  });
}

function renderSkeletons(qtd=8){
  $('#productGrid').innerHTML = Array.from({length:qtd}).map(()=>`
    <div class="sk-card">
      <div class="sk sk-img"></div>
      <div class="sk sk-line w70"></div>
      <div class="sk sk-line w40"></div>
      <div class="sk sk-btn"></div>
    </div>
  `).join('');
}

function renderProdutos(){
  const lista = produtosFiltrados();
  $('#resultsInfo').textContent = `${lista.length} produto${lista.length===1?'':'s'} encontrado${lista.length===1?'':'s'}`;
  $('#emptyState').hidden = lista.length>0;
  const grid = $('#productGrid');

  if(lista.length===0){ grid.innerHTML = ''; return; }

  grid.innerHTML = lista.map((p,i)=>`
    <article class="card" style="animation-delay:${Math.min(i*40,300)}ms" data-testid="product-card-${p.id}">
      <div class="card-img">
        ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
        <img src="${p.imagem}" alt="${p.titulo}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'" />
      </div>
      <span class="card-cat">${p.categoria}</span>
      <h3 class="card-title">${p.titulo}</h3>
      <div class="card-price-row">
        <span class="card-price">${formatBRL(p.preco)}</span>
        ${p.precoAntigo ? `<span class="card-old">${formatBRL(p.precoAntigo)}</span>` : ''}
      </div>
      <div class="card-ship ${p.freteGratis?'':'none'}">
        ${p.freteGratis
          ? '<i class="fa-solid fa-truck-fast"></i> Frete Grátis'
          : '<i class="fa-solid fa-truck"></i> Frete sob consulta'}
      </div>
      <button class="btn-add" data-id="${p.id}" data-testid="add-to-cart-${p.id}">
        <i class="fa-solid fa-cart-plus"></i> Adicionar ao Carrinho
      </button>
    </article>
  `).join('');

  $$('.btn-add', grid).forEach(b=>{
    b.addEventListener('click', ()=> adicionarAoCarrinho(b.dataset.id, b));
  });
}

/* =========================================================
   7) CARRINHO
========================================================= */
function adicionarAoCarrinho(id, btn){
  const existente = state.carrinho.find(i=>i.id===id);
  if(existente) existente.qty += 1;
  else state.carrinho.push({ id, qty:1 });
  salvarCarrinho();
  atualizarBadgeCarrinho();
  renderCarrinho();

  if(btn){
    const original = btn.innerHTML;
    btn.classList.add('added');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado!';
    setTimeout(()=>{ btn.classList.remove('added'); btn.innerHTML = original; }, 1100);
  }

  const prod = state.produtos.find(p=>p.id===id);
  showToast(`${prod ? prod.titulo.split(' ').slice(0,3).join(' ') : 'Produto'} adicionado ao carrinho`);
}

function alterarQuantidade(id, delta){
  const item = state.carrinho.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty<=0) state.carrinho = state.carrinho.filter(i=>i.id!==id);
  salvarCarrinho();
  atualizarBadgeCarrinho();
  renderCarrinho();
}
function removerDoCarrinho(id){
  state.carrinho = state.carrinho.filter(i=>i.id!==id);
  salvarCarrinho();
  atualizarBadgeCarrinho();
  renderCarrinho();
}

function totalCarrinho(){
  return state.carrinho.reduce((acc,i)=>{
    const p = state.produtos.find(x=>x.id===i.id);
    return acc + (p ? p.preco * i.qty : 0);
  }, 0);
}
function qtdTotalCarrinho(){
  return state.carrinho.reduce((acc,i)=>acc+i.qty, 0);
}

function atualizarBadgeCarrinho(){
  const el = $('#cartCount');
  const qtd = qtdTotalCarrinho();
  el.textContent = qtd;
  el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
}

function renderCarrinho(){
  const itensEl = $('#cartItems');
  const emptyEl = $('#cartEmpty');
  const footEl  = $('#cartFoot');

  if(state.carrinho.length===0){
    itensEl.innerHTML = '';
    emptyEl.style.display = 'flex';
    footEl.style.display = 'none';
    return;
  }
  emptyEl.style.display = 'none';
  footEl.style.display = 'block';

  itensEl.innerHTML = state.carrinho.map(i=>{
    const p = state.produtos.find(x=>x.id===i.id);
    if(!p) return '';
    return `
      <div class="cart-item" data-testid="cart-item-${p.id}">
        <img src="${p.imagem}" alt="${p.titulo}" loading="lazy" />
        <div class="cart-item-info">
          <h4 class="cart-item-title">${p.titulo}</h4>
          <div class="cart-item-price">${formatBRL(p.preco * i.qty)}</div>
          <div class="qty">
            <button data-act="dec" data-id="${p.id}" data-testid="qty-dec-${p.id}" aria-label="Diminuir"><i class="fa-solid fa-minus"></i></button>
            <span data-testid="qty-${p.id}">${i.qty}</span>
            <button data-act="inc" data-id="${p.id}" data-testid="qty-inc-${p.id}" aria-label="Aumentar"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <button class="cart-remove" data-act="rem" data-id="${p.id}" data-testid="cart-remove-${p.id}" aria-label="Remover">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  }).join('');

  itensEl.querySelectorAll('button[data-act]').forEach(b=>{
    b.addEventListener('click', ()=>{
      const id = b.dataset.id;
      if(b.dataset.act==='inc') alterarQuantidade(id, +1);
      if(b.dataset.act==='dec') alterarQuantidade(id, -1);
      if(b.dataset.act==='rem') removerDoCarrinho(id);
    });
  });

  const total = totalCarrinho();
  $('#cartSubtotal').textContent = formatBRL(total);
  $('#cartTotal').textContent    = formatBRL(total);
}

function abrirCarrinho(open){
  $('#cartDrawer').classList.toggle('open', open);
  $('#overlay').classList.toggle('open', open);
  $('#cartDrawer').setAttribute('aria-hidden', open?'false':'true');
}

/* =========================================================
   ADMIN (LocalStorage)
========================================================= */
function customs(){ return safeLoad(LS_KEYS.custom, []); }

function renderAdmin(){
  const arr = customs();
  $('#adminCount').textContent = `${arr.length} item${arr.length===1?'':'s'}`;
  const ul = $('#adminList');
  if(arr.length===0){
    ul.innerHTML = `<li class="admin-empty">Nenhum produto customizado ainda. Use o formulário acima.</li>`;
    return;
  }
  ul.innerHTML = arr.map(p=>`
    <li data-testid="admin-item-${p.id}">
      <img src="${p.imagem}" alt="" onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&q=80'" />
      <div class="ai-title">${p.titulo}<br><small style="color:var(--text-mute)">${p.categoria}</small></div>
      <span class="ai-price">${formatBRL(p.preco)}</span>
      <button class="ai-del" data-id="${p.id}" data-testid="admin-del-${p.id}" aria-label="Remover"><i class="fa-solid fa-trash"></i></button>
    </li>
  `).join('');

  ul.querySelectorAll('.ai-del').forEach(b=>{
    b.addEventListener('click', ()=>{
      const arr2 = customs().filter(p=>p.id!==b.dataset.id);
      safeSave(LS_KEYS.custom, arr2);
      // remove do carrinho também
      state.carrinho = state.carrinho.filter(i=>i.id!==b.dataset.id);
      salvarCarrinho();
      carregarProdutos();
      atualizarBadgeCarrinho();
      renderAdmin(); renderCategorias(); renderProdutos(); renderCarrinho();
      showToast('Produto removido', 'trash');
    });
  });
}

function abrirAdmin(open){
  $('#adminModal').classList.toggle('open', open);
  $('#adminModal').setAttribute('aria-hidden', open?'false':'true');
  if(open) renderAdmin();
}

function handleAdminSubmit(e){
  e.preventDefault();
  const f = e.target;
  const novo = {
    id: 'c' + Date.now().toString(36),
    titulo: f.title.value.trim(),
    preco: parseFloat(f.price.value),
    categoria: f.category.value.trim() || 'NVIDIA',
    imagem: f.image.value.trim(),
    freteGratis: f.freeShipping.checked,
    badge: 'Novo'
  };
  if(!novo.titulo || !(novo.preco>0) || !novo.imagem){
    showToast('Preencha todos os campos corretamente', 'triangle-exclamation');
    return;
  }
  const arr = customs();
  arr.unshift(novo);
  safeSave(LS_KEYS.custom, arr);
  carregarProdutos();
  renderCategorias(); renderProdutos(); renderAdmin();
  f.reset();
  showToast('Produto adicionado com sucesso!');
}

/* =========================================================
   8) EVENTS
========================================================= */
function bindEventos(){
  // busca em tempo real
  $('#searchInput').addEventListener('input', (e)=>{
    state.busca = e.target.value;
    renderProdutos();
  });

  // carrinho
  $('#cartBtn').addEventListener('click', ()=>abrirCarrinho(true));
  $('#closeCart').addEventListener('click', ()=>abrirCarrinho(false));
  $('#overlay').addEventListener('click', ()=>abrirCarrinho(false));
  $('#checkoutBtn').addEventListener('click', ()=>{
    if(state.carrinho.length===0) return;
    showToast('Pedido confirmado! Em breve enviaremos os detalhes.', 'circle-check');
    state.carrinho = [];
    salvarCarrinho(); renderCarrinho(); atualizarBadgeCarrinho();
    setTimeout(()=>abrirCarrinho(false), 900);
  });

  // dropdown categorias
  const drop = $('#categoriesBtn').parentElement;
  $('#categoriesBtn').addEventListener('click',(e)=>{
    e.stopPropagation();
    drop.classList.toggle('open');
    $('#categoriesBtn').setAttribute('aria-expanded', drop.classList.contains('open'));
  });
  document.addEventListener('click', (e)=>{
    if(!drop.contains(e.target)) drop.classList.remove('open');
  });

  // carrossel
  $('#carPrev').addEventListener('click', ()=>{ irParaSlide(state.slideIndex-1); iniciarAutoplay(); });
  $('#carNext').addEventListener('click', ()=>{ irParaSlide(state.slideIndex+1); iniciarAutoplay(); });

  // admin
  $('#adminBtn').addEventListener('click', ()=>abrirAdmin(true));
  $('#closeAdmin').addEventListener('click', ()=>abrirAdmin(false));
  $('#adminModal').addEventListener('click', (e)=>{ if(e.target===$('#adminModal')) abrirAdmin(false); });
  $('#adminForm').addEventListener('submit', handleAdminSubmit);

  // atalho ⌘K / Ctrl+K para a busca
  document.addEventListener('keydown', (e)=>{
    if((e.metaKey || e.ctrlKey) && e.key.toLowerCase()==='k'){
      e.preventDefault(); $('#searchInput').focus();
    }
    if(e.key==='Escape'){ abrirCarrinho(false); abrirAdmin(false); }
  });

  // ano no footer
  $('#year').textContent = new Date().getFullYear();
}

/* =========================================================
   INIT
========================================================= */
function init(){
  renderSkeletons();
  carregarCarrinho();
  carregarProdutos();
  renderCarrossel();
  iniciarAutoplay();
  renderCategorias();
  // pequeno delay para mostrar o efeito do skeleton
  setTimeout(()=>{
    renderProdutos();
  }, 320);
  atualizarBadgeCarrinho();
  renderCarrinho();
  bindEventos();
}

document.addEventListener('DOMContentLoaded', init);
