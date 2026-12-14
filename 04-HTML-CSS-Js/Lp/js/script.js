/* ==========================================================================
   HqMania | Landing Page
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


  /* ---------- Pedidos salvos no localStorage ----------
     Cada reserva/compra vira um registro { id, codigo, nome, contato, hq, opcao, data }.
     A página mostra: cartão de confirmação, carimbo na capa do catálogo e a lista "Meus Pedidos". */
  var Orders = (function () {
    var KEY = "hqmania-pedidos";
    var available = true;

    function read() {
      try {
        var data = JSON.parse(localStorage.getItem(KEY) || "[]");
        return Array.isArray(data) ? data : [];
      } catch (e) {
        available = false;
        return [];
      }
    }

    function write(list) {
      try {
        localStorage.setItem(KEY, JSON.stringify(list));
        return true;
      } catch (e) {
        available = false;
        return false;
      }
    }

    function makeCode() {
      var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      var code = "HQM-";
      for (var i = 0; i < 5; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
      return code;
    }

    return {
      all: read,
      add: function (order) {
        var list = read();
        order.id = String(Date.now());
        order.codigo = makeCode();
        order.data = new Date().toISOString();
        list.unshift(order);
        order.salvo = write(list);
        return order;
      },
      remove: function (id) {
        write(read().filter(function (o) { return o.id !== id; }));
      },
      isAvailable: function () { return available; }
    };
  })();

  // Normaliza títulos para comparar ("Naruto Gold, Vol. 1" ~ "naruto gold vol 1")
  function normalize(text) {
    return String(text || "")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  var dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

  // Procura o card do catálogo que corresponde ao título digitado
  function findProduct(hq) {
    var target = normalize(hq);
    var products = document.querySelectorAll(".product");
    for (var i = 0; i < products.length; i++) {
      var full = normalize(products[i].getAttribute("data-title"));
      var short = normalize(products[i].querySelector(".product__title").textContent);
      if (target === full || target.indexOf(short) !== -1 || full.indexOf(target) !== -1 && target.length > 3) {
        return products[i];
      }
    }
    return null;
  }

  /* Atualiza carimbos do catálogo e a lista "Meus Pedidos" */
  function renderOrders(highlightId) {
    var list = Orders.all();

    // 1) Catálogo: limpa e reaplica os carimbos
    document.querySelectorAll(".product").forEach(function (card) {
      card.classList.remove("has-order");
      var stamp = card.querySelector(".product__stamp");
      stamp.hidden = true;
      stamp.className = "product__stamp";
      card.querySelectorAll("[data-select]").forEach(function (btn) {
        btn.removeAttribute("data-done");
        btn.firstChild.nodeValue = btn.getAttribute("data-select");
      });
    });

    // Do mais antigo ao mais novo: a compra prevalece sobre a reserva no carimbo
    list.slice().reverse().forEach(function (order) {
      var card = findProduct(order.hq);
      if (!card) return;
      var isBuy = order.opcao === "Comprar";
      var stamp = card.querySelector(".product__stamp");
      card.classList.add("has-order");
      stamp.hidden = false;
      stamp.className = "product__stamp product__stamp--" + (isBuy ? "compra" : "reserva");
      stamp.textContent = isBuy ? "Comprado" : "Reservado";
      var code = document.createElement("small");
      code.textContent = order.codigo;
      stamp.appendChild(code);
      if (order.id === highlightId && !prefersReducedMotion) stamp.classList.add("is-new");

      var btn = card.querySelector('[data-select="' + order.opcao + '"]');
      if (btn) {
        btn.setAttribute("data-done", "true");
        btn.firstChild.nodeValue = isBuy ? "✓ Comprado" : "✓ Reservado";
      }
    });

    // 2) Lista "Meus Pedidos"
    var ul = document.getElementById("orders-list");
    var empty = document.getElementById("orders-empty");
    var count = document.getElementById("orders-count");
    if (!ul) return;

    ul.innerHTML = "";
    count.textContent = String(list.length);
    empty.hidden = list.length > 0;

    list.forEach(function (order) {
      var isBuy = order.opcao === "Comprar";
      var li = document.createElement("li");
      li.className = "order";

      var pill = document.createElement("span");
      pill.className = "pill " + (isBuy ? "pill--red" : "pill--gold");
      pill.textContent = isBuy ? "Compra" : "Reserva";

      var info = document.createElement("div");
      info.className = "order__info";
      var title = document.createElement("p");
      title.className = "order__title";
      title.textContent = order.hq;
      var meta = document.createElement("p");
      meta.className = "order__meta";
      meta.textContent = order.codigo + " · " + dateFormat.format(new Date(order.data)) +
        (isBuy ? "" : " · válida por 48h");
      info.appendChild(title);
      info.appendChild(meta);

      var cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "order__cancel";
      cancel.textContent = isBuy ? "Cancelar compra" : "Cancelar reserva";
      cancel.setAttribute("aria-label", cancel.textContent + " de " + order.hq + ", código " + order.codigo);
      cancel.addEventListener("click", function () {
        Orders.remove(order.id);
        renderOrders();
        var status = document.getElementById("form-status");
        if (status) status.textContent = (isBuy ? "Compra" : "Reserva") + " de “" + order.hq + "” cancelada.";
        document.getElementById("meus-pedidos").focus({ preventScroll: true });
        var success = document.getElementById("order-success");
        if (success && success.getAttribute("data-id") === order.id) success.hidden = true;
      });

      li.appendChild(pill);
      li.appendChild(info);
      li.appendChild(cancel);
      ul.appendChild(li);
    });
  }

  /* Mostra o cartão de confirmação e move o foco para ele */
  function showSuccess(order) {
    var box = document.getElementById("order-success");
    if (!box) return;
    var isBuy = order.opcao === "Comprar";
    var first = order.nome.split(/\s+/)[0];

    box.setAttribute("data-id", order.id);
    box.className = "order-success" + (isBuy ? " order-success--compra" : "");
    document.getElementById("order-success-title").textContent = isBuy ? "Compra registrada!" : "Reserva confirmada!";
    document.getElementById("order-success-text").textContent = isBuy
      ? "Valeu, " + first + "! Seu pedido de “" + order.hq + "” foi registrado. Enviaremos o link de pagamento para " + order.contato + "."
      : "Pronto, " + first + "! “" + order.hq + "” está separada no seu nome por 48h. Enviaremos a confirmação para " + order.contato + ".";
    document.getElementById("order-success-code").textContent = order.codigo;
    document.getElementById("order-success-type").textContent = isBuy ? "Compra" : "Reserva";
    document.getElementById("order-success-date").textContent = dateFormat.format(new Date(order.data));
    box.hidden = false;

    var heading = document.getElementById("order-success-title");
    heading.focus({ preventScroll: true });
    box.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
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
        if (btn.getAttribute("data-done") === "true") {
          var orders = document.getElementById("meus-pedidos");
          orders.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          orders.focus({ preventScroll: true });
          return;
        }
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

      var opcao = currentOption();
      var hqValue = fields.hq.value.trim();

      // Evita pedido duplicado (mesma HQ e mesma modalidade)
      var duplicate = Orders.all().filter(function (o) {
        return o.opcao === opcao && normalize(o.hq) === normalize(hqValue);
      })[0];
      if (duplicate) {
        status.textContent = "Você já tem " + (opcao === "Comprar" ? "uma compra" : "uma reserva") +
          " de \u201C" + duplicate.hq + "\u201D (código " + duplicate.codigo + "). Veja em Meus Pedidos.";
        return;
      }

      var order = Orders.add({
        nome: fields.nome.value.trim(),
        contato: fields.contato.value.trim(),
        hq: hqValue,
        opcao: opcao
      });

      if (!order.salvo) {
        status.textContent = "Pedido recebido, mas o navegador bloqueou o armazenamento local: ele não ficará salvo nesta página.";
      }

      renderOrders(order.id);
      showSuccess(order);

      form.reset();
      updateSubmitLabel();
    });
  }

  function initOrders() {
    renderOrders();
    var again = document.getElementById("order-new");
    if (again) {
      again.addEventListener("click", function () {
        document.getElementById("order-success").hidden = true;
        document.getElementById("nome").focus();
      });
    }
  }

  initA11yBar();
  initCounters();
  initCatalog();
  initFaq();
  initForm();
  initOrders();
})();
