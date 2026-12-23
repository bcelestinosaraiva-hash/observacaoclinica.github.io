// REFERENCIAS BIBLIOGRAFICAS
const acc = document.querySelector(".referencia");
const panel = document.querySelector(".panel");

acc.addEventListener("click", function () {
  this.classList.toggle("active");
  panel.style.display = panel.style.display === "block" ? "none" : "block";
});


// MENSAGENS RECENTES (várias pastas)
async function carregarPostsRecentes(url, elementId) {
  const el = document.getElementById(elementId);
  if (!el) return; // evita erro se o elemento não existir nessa página

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} ao buscar ${url}`);
    const html = await res.text();
    el.innerHTML = html;
  } catch (err) {
    console.error(`Erro ao carregar posts recentes (${url}):`, err);
    el.innerHTML = '<p>Não foi possível carregar os posts recentes.</p>';
  }
}

// Carrega ambos em paralelo, sem um bloquear o outro
Promise.all([
  carregarPostsRecentes('/recentes/index.html', 'posts-recentes'),
  carregarPostsRecentes('/br/recente/index.html', 'posts-recente')
]);

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("table").forEach(function (table) {
    // evita envolver de novo se já estiver dentro de um wrapper
    if (table.parentElement.classList.contains("table-scroll")) return;

    var wrapper = document.createElement("div");
    wrapper.classList.add("table-scroll");
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });
});

/* Barra de progresso de leitura, por baixo do header */
(function () {
  'use strict';

  var CONFIG = {
    cor: '#67aaf7',
    altura: 1,          // espessura em píxeis
    header: 'header'    // seletor CSS do seu header
  };

  function iniciar() {
    // Evita criar duas barras se o script for incluído duas vezes
    if (document.getElementById('barra-leitura')) return;
    var header = document.querySelector(CONFIG.header);
    var barra = document.createElement('div');
    barra.id = 'barra-leitura';
    barra.setAttribute('aria-hidden', 'true');

    var s = barra.style;
    s.position = 'fixed';
    s.left = '0';
    s.top = '0';
    s.width = '100%';
    s.height = CONFIG.altura + 'px';
    s.background = CONFIG.cor;
    s.transformOrigin = 'left center';
    s.transform = 'scaleX(0)';
    s.zIndex = '100';
    s.pointerEvents = 'none'; // nunca bloqueia cliques

    document.body.appendChild(barra);
    var agendado = false;
    function atualizar() {
      agendado = false;
      var raiz = document.documentElement;
      var posicao = window.pageYOffset || raiz.scrollTop;
      var maximo = raiz.scrollHeight - raiz.clientHeight;
      var progresso = maximo > 0 ? Math.min(Math.max(posicao / maximo, 0), 1) : 0;

      // Fica colada ao fundo do header; se o header sair do ecrã, vai para o topo
      var topo = header ? Math.max(header.getBoundingClientRect().bottom, 0) : 0;

      barra.style.top = topo + 'px';
      barra.style.transform = 'scaleX(' + progresso + ')';
    }

    function pedirAtualizacao() {
      if (!agendado) {
        agendado = true;
        window.requestAnimationFrame(atualizar);
      }
    }

    window.addEventListener('scroll', pedirAtualizacao, { passive: true });
    window.addEventListener('resize', pedirAtualizacao, { passive: true });
    window.addEventListener('load', pedirAtualizacao);

    // Recalcula quando a altura da página muda (imagens, anúncios)
    if ('ResizeObserver' in window) {
      new ResizeObserver(pedirAtualizacao).observe(document.body);
    }

    atualizar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();