// Seleciona o botão
const toggleButton = document.getElementById("toggleTheme");

// Verifica se já existe preferência salva
if (localStorage.getItem("tema") === "dark") {
  document.body.classList.add("dark-mode");
  toggleButton.textContent = "☀️";
}

// Ao clicar no botão
toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Salva a preferência no localStorage
  if (document.body.classList.contains("dark-mode")) {
    toggleButton.textContent = "☀️";
    localStorage.setItem("tema", "dark");
  } else {
    toggleButton.textContent = "🌙";
    localStorage.setItem("tema", "light");
  }
});
