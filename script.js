/* ============================================
   AÇAÍ DA CLARA — script.js
   Funcionalidades: WhatsApp, scroll suave,
   nav ativa, animações de entrada, header
   ============================================ */

// ── CONFIGURAÇÃO ──────────────────────────────
// ⚠️ Substitua pelo número real (somente dígitos, com DDI)
const NUMERO_WHATSAPP = '5511999999999';

// Mensagens para cada origem do botão
const MENSAGENS = {
  hero:       'Olá! Quero pedir um açaí 😋',
  contato:    'Olá, Clara! Vim pelo site e quero fazer um pedido 🍇',
  float:      'Olá! Vim pelo site e tenho interesse nos produtos 😊',
  default:    'Olá! Quero pedir: ',
};

/**
 * Abre o WhatsApp com mensagem personalizada.
 * @param {string} origem - 'hero', 'contato', 'float', ou nome do produto
 */
function abrirWhatsApp(origem) {
  let mensagem;

  if (MENSAGENS[origem]) {
    mensagem = MENSAGENS[origem];
  } else {
    // origem é o nome do produto
    mensagem = MENSAGENS.default + origem + ' 😋';
  }

  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
}


// ── HEADER — adiciona sombra ao rolar ─────────
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
  atualizarNavAtiva();
});


// ── MENU HAMBURGER (mobile) ───────────────────
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  const aberto = hamburger.classList.toggle('open');
  nav.classList.toggle('open', aberto);
  hamburger.setAttribute('aria-expanded', aberto);
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});


// ── NAV ATIVA — destaca seção atual ──────────
const secoes    = ['inicio', 'cardapio', 'sobre', 'contato'];
const navLinks  = document.querySelectorAll('.nav-link');

function atualizarNavAtiva() {
  const scrollY = window.scrollY + 100; // offset do header fixo

  let secaoAtual = secoes[0];

  secoes.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) {
      secaoAtual = id;
    }
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', href === secaoAtual);
  });
}


// ── REVEAL — animação de entrada ao rolar ────
const elementosReveal = document.querySelectorAll('.reveal');

const observador = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Uma vez visível, para de observar (performance)
        observador.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15, // visível a partir de 15% do elemento
    rootMargin: '0px 0px -40px 0px',
  }
);

elementosReveal.forEach(el => observador.observe(el));


// ── SCROLL SUAVE — garante compatibilidade ───
// (complementa o CSS scroll-behavior: smooth)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const alvo = document.querySelector(this.getAttribute('href'));
    if (!alvo) return;

    e.preventDefault();

    const offsetTopo = alvo.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: offsetTopo, behavior: 'smooth' });
  });
});


// ── INIT ─────────────────────────────────────
// Dispara a verificação inicial (caso página abra no meio do scroll)
atualizarNavAtiva();
