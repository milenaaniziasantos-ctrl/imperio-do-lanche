/* ============================================
   IMPÉRIO DO LANCHE — script.js
   ============================================ */

// ===== LOADER =====
// Esconde o loader após o carregamento da página
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 800);
});

// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const nav        = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  nav.classList.toggle('open');
  // Bloqueia scroll enquanto o menu estiver aberto
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Fecha o menu ao clicar em um link de navegação
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Fecha o menu ao clicar fora (overlay)
document.addEventListener('click', (e) => {
  if (nav.classList.contains('open') &&
      !nav.contains(e.target) &&
      !menuToggle.contains(e.target)) {
    menuToggle.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ===== HEADER AO ROLAR =====
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== SCROLL SUAVE (fallback para navegadores antigos) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // altura do header fixo
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== LINK ATIVO NO MENU =====
// Atualiza qual link do menu está ativo conforme o usuário rola
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

// ===== ANIMAÇÕES DE REVEAL AO ROLAR =====
// Observa os elementos com classe "reveal" e os anima quando entram na tela
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Adiciona um pequeno delay escalonado para elementos em sequência
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ===== TABS DO CARDÁPIO =====
const tabs         = document.querySelectorAll('.tab');
const productCards = document.querySelectorAll('.product-card');

// Mostra todos os produtos da categoria selecionada
function filterProducts(category) {
  productCards.forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.classList.add('visible');
    } else {
      card.classList.remove('visible');
    }
  });
}

// Inicializa mostrando hambúrgueres (primeira tab)
filterProducts('hamburguer');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active de todas as tabs
    tabs.forEach(t => t.classList.remove('active'));
    // Adiciona active na tab clicada
    tab.classList.add('active');
    // Filtra produtos pela categoria do botão
    filterProducts(tab.dataset.category);
  });
});

// ===== WHATSAPP FLUTUANTE — aparece após rolar =====
const waFloat = document.querySelector('.whatsapp-float');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    waFloat.style.opacity = '1';
    waFloat.style.transform = 'scale(1)';
  } else {
    waFloat.style.opacity = '0';
    waFloat.style.transform = 'scale(0.8)';
  }
});

// Inicialmente escondido
waFloat.style.opacity = '0';
waFloat.style.transform = 'scale(0.8)';
waFloat.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

// ===== INDICADOR DE ABERTO/FECHADO =====
// Verifica o horário atual e atualiza o badge de status
function checkOpenStatus() {
  const now     = new Date();
  const day     = now.getDay();    // 0=Dom, 1=Seg ... 6=Sáb
  const hour    = now.getHours();
  const minute  = now.getMinutes();
  const time    = hour * 60 + minute;

  // Seg-Sex: 17h–23h | Sáb-Dom: 16h–00h
  let isOpen = false;
  if (day >= 1 && day <= 5) {
    isOpen = time >= 1020 && time < 1380; // 17:00–23:00
  } else {
    isOpen = time >= 960 || time < 0; // 16:00–00:00
  }

  const badge     = document.querySelector('.hero-badge');
  const statusEl  = document.querySelector('.badge-open');

  if (badge) {
    badge.textContent = isOpen ? '🟢 Aberto agora' : '🔴 Fechado no momento';
  }
  if (statusEl) {
    statusEl.textContent = isOpen ? '✅ Aberto agora' : '❌ Fechado agora';
    statusEl.style.background    = isOpen ? 'rgba(40,200,100,0.15)' : 'rgba(255,60,60,0.12)';
    statusEl.style.borderColor   = isOpen ? 'rgba(40,200,100,0.3)'  : 'rgba(255,60,60,0.3)';
    statusEl.style.color         = isOpen ? '#4ddb82'                : '#ff6060';
  }
}

checkOpenStatus();
