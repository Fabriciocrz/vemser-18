/* ==========================================================================
   Biblioteca de Quadrinhos | Landing Page
   JS puro, sem dependências. Carregado com "defer".
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ano dinâmico no rodapé ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* ---------- Barra de acessibilidade ----------
     Tamanho do texto (A−, A, A+) e alto contraste, salvos no navegador. */
  function initA11yBar() {
    var STORAGE_KEY = "bq-a11y";
    var MIN = -1;
    var MAX = 2;
    var status = document.getElementById("a11y-status");
    var contrastBtn = document.getElementById("contrast-toggle");

    var prefs = { scale: 0, contrast: false };
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      prefs.scale = Number(saved.scale) || 0;
      prefs.contrast = Boolean(saved.contrast);
    } catch (e) { /* armazenamento indisponível: segue com o padrão */ }

    function save() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (e) { /* ignora */ }
    }

    function announce(message) {
      if (!status) return;
      status.textContent = "";
      window.setTimeout(function () { status.textContent = message; }, 50);
    }

    function apply() {
      if (prefs.scale) root.setAttribute("data-font", String(prefs.scale));
      else root.removeAttribute("data-font");

      if (prefs.contrast) root.setAttribute("data-theme", "contraste");
      else root.removeAttribute("data-theme");

      if (contrastBtn) contrastBtn.setAttribute("aria-pressed", prefs.contrast ? "true" : "false");
    }

    document.querySelectorAll("[data-font-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var step = Number(btn.getAttribute("data-font-step"));
        prefs.scale = step === 0 ? 0 : Math.min(MAX, Math.max(MIN, prefs.scale + step));
        apply();
        save();
        var labels = { "-1": "pequeno", "0": "padrão", "1": "grande", "2": "muito grande" };
        announce("Tamanho do texto: " + labels[String(prefs.scale)] + ".");
      });
    });

    if (contrastBtn) {
      contrastBtn.addEventListener("click", function () {
        prefs.contrast = !prefs.contrast;
        apply();
        save();
        announce(prefs.contrast ? "Alto contraste ativado." : "Alto contraste desativado.");
      });
    }

    apply();
  }

  /* ---------- Big Numbers: contadores animados ----------
     O HTML já traz o valor final (SEO e funciona sem JS);
     a animação só roda quando a seção entra na tela. */
  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length || prefersReducedMotion || !("IntersectionObserver" in window)) return;

    var format = new Intl.NumberFormat("pt-BR");

    function animate(el) {
      var target = Number(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var duration = 1200;
      var start = null;

      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format.format(Math.round(target * eased)) + suffix;
        if (progress < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Catálogo: filtros e atalho para o formulário ---------- */
  function initCatalog() {
    var filters = document.querySelectorAll(".filter");
    var items = document.querySelectorAll(".product");
    var status = document.getElementById("catalog-status");

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        var visible = 0;

        filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });

        items.forEach(function (item) {
          var show = filter === "all" || item.getAttribute("data-status") === filter;
          item.hidden = !show;
          if (show) visible += 1;
        });

        if (status) status.textContent = "Mostrando " + visible + (visible === 1 ? " título." : " títulos.");
      });
    });

    // Botões Reservar/Comprar preenchem o formulário e levam até ele
    document.querySelectorAll("[data-select]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".product");
        var hq = document.getElementById("hq");
        var option = document.querySelector('input[name="opcao"][value="' + btn.getAttribute("data-select") + '"]');

        if (hq && card) hq.value = card.getAttribute("data-title");
        if (option) {
          option.checked = true;
          option.dispatchEvent(new Event("change", { bubbles: true }));
        }

        var nome = document.getElementById("nome");
        document.getElementById("reservar").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        if (nome) nome.focus({ preventScroll: true });
      });
    });
  }

  /* ---------- FAQ: acordeão exclusivo (fallback do atributo "name") ---------- */
  function initFaq() {
    var items = document.querySelectorAll(".faq__item");
    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  }

  /* ---------- Formulário: validação acessível ---------- */
  function initForm() {
    var form = document.getElementById("form-reserva");
    if (!form) return;

    var fields = {
      nome: document.getElementById("nome"),
      contato: document.getElementById("contato"),
      hq: document.getElementById("hq")
    };
    var status = document.getElementById("form-status");
    var submitText = document.getElementById("form-submit-text");
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var validators = {
      nome: function (v) {
        if (!v) return "Informe seu nome completo.";
        if (v.split(/\s+/).length < 2) return "Digite nome e sobrenome.";
        return "";
      },
      contato: function (v) {
        if (!v) return "Informe um e-mail ou número de WhatsApp.";
        var digits = v.replace(/\D/g, "");
        var isPhone = /^[\d\s()+-]+$/.test(v) && digits.length >= 10 && digits.length <= 13;
        if (EMAIL_RE.test(v) || isPhone) return "";
        return "Digite um e-mail válido (voce@email.com) ou WhatsApp com DDD.";
      },
      hq: function (v) {
        if (!v) return "Informe o título da HQ que você procura.";
        if (v.length < 2) return "O título precisa ter pelo menos 2 caracteres.";
        return "";
      }
    };

    function validate(name) {
      var input = fields[name];
      var error = document.getElementById(name + "-erro");
      var message = validators[name](input.value.trim());
      error.textContent = message;
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
      return !message;
    }

    Object.keys(fields).forEach(function (name) {
      fields[name].addEventListener("blur", function () {
        if (fields[name].value.trim()) validate(name);
      });
      fields[name].addEventListener("input", function () {
        if (fields[name].getAttribute("aria-invalid") === "true") validate(name);
      });
    });

    function currentOption() {
      var checked = form.querySelector('input[name="opcao"]:checked');
      return checked ? checked.value : "Reservar";
    }

    function updateSubmitLabel() {
      submitText.textContent = currentOption() === "Comprar" ? "Confirmar Compra" : "Confirmar Reserva";
    }

    form.addEventListener("change", function (e) {
      if (e.target.name === "opcao") updateSubmitLabel();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent = "";

      var firstInvalid = null;
      Object.keys(fields).forEach(function (name) {
        if (!validate(name) && !firstInvalid) firstInvalid = fields[name];
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var nome = fields.nome.value.trim().split(/\s+/)[0];
      var hq = fields.hq.value.trim();
      var acao = currentOption() === "Comprar" ? "seu pedido de compra" : "sua reserva";

      // Aqui entraria o envio real (fetch para a API). Na LP, simulamos o sucesso.
      status.textContent = "Pronto, " + nome + "! Recebemos " + acao + " de “" + hq +
        "”. Você receberá a confirmação em instantes.";

      form.reset();
      updateSubmitLabel();
    });
  }

  initA11yBar();
  initCounters();
  initCatalog();
  initFaq();
  initForm();
})();
