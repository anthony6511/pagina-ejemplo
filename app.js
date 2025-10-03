// saludo, año dinámico y modo claro/oscuro
(function () {
  const saludo = document.getElementById("saludo");
  const anio = document.getElementById("anio");
  const btn = document.getElementById("toggleTheme");

  const h = new Date().getHours();
  const msg = h < 12 ? "¡Buenos días!" : h < 19 ? "¡Buenas tardes!" : "¡Buenas noches!";
  if (saludo) saludo.textContent = msg;
  if (anio) anio.textContent = new Date().getFullYear();

  btn?.addEventListener("click", () => {
    document.body.classList.toggle("light");
    btn.textContent = document.body.classList.contains("light") ? "🌞" : "🌙";
  });

  // demo: evita enviar el formulario
  document.querySelector(".contact")?.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("¡Gracias! (demo)");
  });
})();
