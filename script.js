(function () {
  var c = window.SITE_CONFIG || {};

  // Cores personalizáveis
  if (c.cores) {
    var r = document.documentElement.style;
    if (c.cores.primaria) r.setProperty("--primaria", c.cores.primaria);
    if (c.cores.secundaria) r.setProperty("--secundaria", c.cores.secundaria);
    if (c.cores.fundoEscuro) r.setProperty("--escuro", c.cores.fundoEscuro);
  }

  // Textos vindos do config.js
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var chave = el.getAttribute("data-config");
    if (c[chave]) el.textContent = c[chave];
  });
  if (c.empresa) document.title = c.empresa + " — " + (c.slogan || "");
  if (c.demo) document.getElementById("demoBar").hidden = false;
  if (c.logo) {
    document.getElementById("logoImg").src = c.logo;
    document.getElementById("heroLogo").src = c.logo;
    var fav = document.querySelector('link[rel="icon"]');
    if (fav) { fav.href = c.logo; fav.type = "image/jpeg"; }
  }

  function linkWhats(mensagem) {
    var numero = String(c.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
  }

  // Botões de WhatsApp
  document.querySelectorAll("[data-whats]").forEach(function (el) {
    el.href = linkWhats(el.getAttribute("data-whats"));
  });

  // Telefone e e-mail clicáveis
  document.querySelectorAll("[data-config-href]").forEach(function (el) {
    var tipo = el.getAttribute("data-config-href");
    if (tipo === "tel") el.href = "tel:+" + String(c.whatsapp || "").replace(/\D/g, "");
    if (tipo === "email") el.href = "mailto:" + (c.email || "");
  });

  // Horários
  var lista = document.getElementById("horarios");
  (c.horarios || []).forEach(function (h) {
    var li = document.createElement("li");
    var dia = document.createElement("span"); dia.textContent = h[0];
    var hora = document.createElement("strong"); hora.textContent = h[1];
    li.appendChild(dia); li.appendChild(hora); lista.appendChild(li);
  });

  // Mapa e rota (Google Maps, sem chave de API)
  var enderecoCompleto = [c.endereco, c.cidade].filter(Boolean).join(", ");
  document.getElementById("mapa").src =
    "https://www.google.com/maps?q=" + encodeURIComponent(enderecoCompleto) + "&output=embed";
  document.getElementById("btnRota").href =
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(enderecoCompleto);

  // Menu do celular
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.querySelector(".nav");
  menuBtn.addEventListener("click", function () {
    var aberto = nav.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("aberto"); });
  });

  // Card de serviço -> formulário já preenchido
  var select = document.getElementById("servicoSelect");
  document.querySelectorAll("[data-servico]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      select.value = btn.getAttribute("data-servico");
      document.getElementById("orcamento").scrollIntoView({ behavior: "smooth" });
      document.querySelector('#formOrcamento input[name="nome"]').focus({ preventScroll: true });
    });
  });

  // Formulário -> mensagem pronta no WhatsApp
  var form = document.getElementById("formOrcamento");
  var erro = document.getElementById("formErro");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var dados = new FormData(form);
    var nome = String(dados.get("nome") || "").trim();
    var aparelho = String(dados.get("aparelho") || "").trim();
    if (!nome || !aparelho) {
      erro.textContent = "Preencha seu nome e o modelo do aparelho para enviar. 🙂";
      erro.hidden = false;
      return;
    }
    erro.hidden = true;
    var linhas = [
      "Olá, " + (c.empresa || "") + "! Quero um orçamento. 📱",
      "",
      "Nome: " + nome,
      "Aparelho: " + aparelho,
      "Serviço: " + dados.get("servico"),
    ];
    var problema = String(dados.get("problema") || "").trim();
    if (problema) linhas.push("Problema: " + problema);
    window.open(linkWhats(linhas.join("\n")), "_blank", "noopener");
  });

  if (c.instagram) {
    document.getElementById("linhaInstagram").hidden = false;
    document.getElementById("linkInstagram").href = c.instagram;
  }
  document.getElementById("ano").textContent = new Date().getFullYear();

  var btnPix = document.getElementById("btnPix");
  if (btnPix) btnPix.addEventListener("click", function () {
    if (c.pix) {
      navigator.clipboard.writeText(c.pix).then(function () { btnPix.textContent = "Chave Pix copiada ✓"; });
    } else {
      window.open(waLink("Olá! Pode me passar a chave Pix para pagamento?"), "_blank");
    }
  });
})();
