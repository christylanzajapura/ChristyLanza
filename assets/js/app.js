function filtrarSeccionesPuno() {
  const input = document.getElementById("input-busqueda-puno");
  const termino = (input ? input.value : "").trim().toLowerCase();
  const bloques = document.querySelectorAll("[data-buscar]");

  bloques.forEach((bloque) => {
    const texto = (bloque.getAttribute("data-buscar") + " " + bloque.textContent).toLowerCase();
    if (!termino || texto.includes(termino)) {
      bloque.classList.remove("oculto-filtro");
    } else {
      bloque.classList.add("oculto-filtro");
    }
  });
}

function limpiarBusquedaPuno() {
  const input = document.getElementById("input-busqueda-puno");
  if (input) input.value = "";
  document.querySelectorAll("[data-buscar]").forEach((bloque) => {
    bloque.classList.remove("oculto-filtro");
  });
}

function enviarFormularioCortoPuno() {
  const estado = document.getElementById("estado-form-puno");
  if (estado) {
    estado.textContent = "✅ Mensaje registrado localmente. También puedes escribir directamente a lanzachristy@gmail.com.";
  }
}

const registroOperacionesGit = {
  proyecto: "PunoTránsito",
  operaciones: ["commit", "push", "pull_request", "workflow", "add", "update", "delete"],
  ramas: ["main", "develop", "feature/*"],
  despliegue: "GitHub Actions + GitHub Pages"
};

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("input-busqueda-puno");
  if (input) {
    input.addEventListener("input", filtrarSeccionesPuno);
  }
  console.info("Operaciones de mantenimiento registradas:", registroOperacionesGit);
});