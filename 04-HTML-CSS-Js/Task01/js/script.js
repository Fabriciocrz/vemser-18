const btnAumentarFonte = document.getElementById("btn-aumentar-fonte");
const btnDiminuirFonte = document.getElementById("btn-diminuir-fonte");

let tamanhoFonte = 100;

btnAumentarFonte?.addEventListener("click", () => {
  if (tamanhoFonte < 200) {
    tamanhoFonte += 10;
    document.documentElement.style.fontSize = tamanhoFonte + "%";
  }
});

btnDiminuirFonte?.addEventListener("click", () => {
  if (tamanhoFonte > 80) {
    tamanhoFonte -= 10;
    document.documentElement.style.fontSize = tamanhoFonte + "%";
  }
});

const btnFiltro = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.getElementById("imagem-banner");

btnFiltro?.addEventListener("click", () => {
  const ligado = btnFiltro.getAttribute("aria-pressed") === "true";

  if (ligado) {
    imagemBanner.style.filter = "none";
    btnFiltro.setAttribute("aria-pressed", "false");
  } else {
    imagemBanner.style.filter = "grayscale(100%)";
    btnFiltro.setAttribute("aria-pressed", "true");
  }
});

const btnContraste = document.getElementById("btn-alto-contraste");

btnContraste?.addEventListener("click", () => {
  const ligado = btnContraste.getAttribute("aria-pressed") === "true";

  if (ligado) {
    document.body.classList.remove("alto-contraste");
    btnContraste.setAttribute("aria-pressed", "false");
  } else {
    document.body.classList.add("alto-contraste");
    btnContraste.setAttribute("aria-pressed", "true");
  }
});