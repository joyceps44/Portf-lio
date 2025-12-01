const botao = document.getElementsByClassName("darkmode-btn")[0];

botao.addEventListener("click", function () {
  if (document.body.classList.contains("darkmode")) {
    document.body.classList.remove("darkmode");
    botao.textContent = "Ativar Modo Noturno";
  } else {
    document.body.classList.add("darkmode");
    botao.textContent = "Desativar Modo Noturno";
  }
});
