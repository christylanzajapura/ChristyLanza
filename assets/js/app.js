document.addEventListener("DOMContentLoaded", () => {
  const imagenes = document.querySelectorAll(".figura-puno img");
  imagenes.forEach((img) => {
    img.addEventListener("error", () => {
      img.style.background = "linear-gradient(135deg, #e0f2fe, #ccfbf1)";
      img.alt = "Agrega tu imagen en assets/img/";
    });
  });
});