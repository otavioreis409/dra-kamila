/* =========================================================
   Dra. Kamilla Mori — JS mínimo (progressivo)
   - links de WhatsApp montados a partir de UM lugar
   - menu mobile, header ao rolar, reveal, ano do rodapé
   ========================================================= */
(function () {
  "use strict";

  /* Número do WhatsApp com DDI+DDD, só dígitos (configurado: (19) 99603-6951).
     Ao trocar este valor, todos os botões [data-wpp] do site passam
     a apontar para wa.me automaticamente. */
  var WHATSAPP_NUMBER = "5519996036951";

  /* TROCAR (opcional): mensagem padrão do WhatsApp */
  var MENSAGEM_PADRAO =
    "Olá! Vim pelo site da Dra. Kamilla Mori e gostaria de agendar uma avaliação.";

  var numeroValido = /^\d{12,13}$/.test(WHATSAPP_NUMBER);

  /* ---------- Links de WhatsApp ---------- */
  var linksWhats = document.querySelectorAll("[data-wpp]");
  Array.prototype.forEach.call(linksWhats, function (link) {
    if (numeroValido) {
      var texto = link.getAttribute("data-wpp-texto") || MENSAGEM_PADRAO;
      link.setAttribute("href", "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(texto));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    } else {
      link.setAttribute("href", "#");
      link.setAttribute("title", "Número do WhatsApp a definir (js/main.js)");
      link.setAttribute("aria-disabled", "true");
      link.addEventListener("click", function (evento) {
        evento.preventDefault();
      });
    }
  });

  /* ---------- Menu mobile ---------- */
  var botao = document.querySelector(".menu-botao");
  var menu = document.getElementById("menu-mobile");

  function fecharMenu() {
    if (!botao || !menu) return;
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir menu");
    menu.hidden = true;
  }

  if (botao && menu) {
    botao.addEventListener("click", function () {
      var aberto = botao.getAttribute("aria-expanded") === "true";
      botao.setAttribute("aria-expanded", String(!aberto));
      botao.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
      menu.hidden = aberto;
    });

    menu.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) fecharMenu();
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") fecharMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) fecharMenu();
    });
  }

  /* ---------- Header com fundo ao rolar ---------- */
  var topo = document.getElementById("topo");
  if (topo) {
    var aoRolar = function () {
      topo.classList.toggle("rolado", window.scrollY > 8);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
  }

  /* ---------- Reveal no scroll ---------- */
  var alvos = document.querySelectorAll(".revelar");
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (semMovimento || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(alvos, function (el) { el.classList.add("visivel"); });
  } else {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    Array.prototype.forEach.call(alvos, function (el) { observador.observe(el); });
  }

  /* ---------- Link ativo no menu, conforme a seção visível ---------- */
  var secoes = document.querySelectorAll("main section[id]");
  var linksMenu = document.querySelectorAll(".menu a");

  if ("IntersectionObserver" in window && secoes.length && linksMenu.length) {
    var marcador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        var id = entrada.target.getAttribute("id");
        Array.prototype.forEach.call(linksMenu, function (link) {
          link.classList.toggle("ativo", link.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Array.prototype.forEach.call(secoes, function (secao) { marcador.observe(secao); });
  }

  /* ---------- Ano no rodapé ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();