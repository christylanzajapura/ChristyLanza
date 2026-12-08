function filtrarSeccionesPuno() {
  const input = document.getElementById("input-busqueda-puno");
  const termino = (input ? input.value : "").trim().toLowerCase();
  const bloques = document.querySelectorAll("[data-buscar]");

  bloques.forEach((bloque) => {
    const texto = (bloque.getAttribute("data-buscar") + " " + bloque.textContent).toLowerCase();
    bloque.classList.toggle("oculto-filtro", termino && !texto.includes(termino));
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
    estado.textContent = "✅ Mensaje registrado correctamente. Gracias por contactar a PunoTránsito.";
  }
}

function filtrarTablaRutas() {
  const texto = (document.getElementById("filtro-texto-ruta")?.value || "").trim().toLowerCase();
  const estado = document.getElementById("filtro-estado-ruta")?.value || "todos";
  const filas = document.querySelectorAll("#tabla-corredores tbody tr");

  filas.forEach((fila) => {
    const coincideTexto = !texto || fila.textContent.toLowerCase().includes(texto);
    const coincideEstado = estado === "todos" || fila.getAttribute("data-estado") === estado;
    fila.style.display = coincideTexto && coincideEstado ? "" : "none";
  });
}

function limpiarFiltroRutas() {
  const input = document.getElementById("filtro-texto-ruta");
  const select = document.getElementById("filtro-estado-ruta");
  if (input) input.value = "";
  if (select) select.value = "todos";
  filtrarTablaRutas();
}

function actualizarKPIsRutas() {
  const filas = document.querySelectorAll("#tabla-corredores tbody tr");
  if (!filas.length) return;
  let activos = 0;
  let revision = 0;
  filas.forEach((f) => {
    const est = f.getAttribute("data-estado");
    if (est === "activo") activos++;
    if (est === "revision") revision++;
  });
  const elTotal = document.getElementById("kpi-total");
  const elAct = document.getElementById("kpi-activos");
  const elRev = document.getElementById("kpi-revision");
  if (elTotal) elTotal.textContent = filas.length;
  if (elAct) elAct.textContent = activos;
  if (elRev) elRev.textContent = revision;
}

function agregarRutaDinamica() {
  const codigo = document.getElementById("nuevo-codigo").value.trim();
  const corredor = document.getElementById("nuevo-corredor").value.trim();
  const horario = document.getElementById("nuevo-horario").value.trim();
  const estado = document.getElementById("nuevo-estado").value;
  const responsable = document.getElementById("nuevo-responsable").value.trim();
  const obs = document.getElementById("nuevo-observacion").value.trim();

  const tbody = document.querySelector("#tabla-corredores tbody");
  if (!tbody) return;

  const badgeMap = {
    activo: '<span class="estado-badge estado-activo">Activo</span>',
    revision: '<span class="estado-badge estado-revision">En revisión</span>',
    alerta: '<span class="estado-badge estado-alerta">Congestión / Alerta</span>'
  };

  const tr = document.createElement("tr");
  tr.setAttribute("data-estado", estado);
  tr.innerHTML = `
    <td><strong>${codigo}</strong></td>
    <td>${corredor}${obs ? ` <br><small style="color:#475569;">(${obs})</small>` : ""}</td>
    <td>${horario}</td>
    <td>${badgeMap[estado]}</td>
    <td>${responsable}</td>
    <td><span class="estado-badge estado-activo">Nuevo</span></td>
  `;
  tbody.appendChild(tr);
  actualizarKPIsRutas();

  const msg = document.getElementById("mensaje-ruta-agregada");
  if (msg) msg.textContent = `✅ Corredor "${codigo} - ${corredor}" agregado a la tabla y contadores actualizados.`;
}

const registroOperacionesGit = {
  proyecto: "PunoTránsito",
  operaciones: ["commit", "push", "pull_request", "workflow", "add", "update", "delete"],
  ramas: ["main", "develop", "feature/*"],
  despliegue: "GitHub Actions + GitHub Pages"
};

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("input-busqueda-puno");
  if (input) input.addEventListener("input", filtrarSeccionesPuno);
  actualizarKPIsRutas();
  console.info("Operaciones de mantenimiento registradas:", registroOperacionesGit);
});