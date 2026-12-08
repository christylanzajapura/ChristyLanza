---
layout: page
title: Rutas
permalink: /rutas/
---

<nav class="breadcrumbs-puno" aria-label="Migas de pan">
  <a href="{{ '/' | relative_url }}">Inicio</a>
  <span>/</span>
  <span>Rutas y Corredores</span>
</nav>

<section class="hero-puno">
  <span class="badge-puno">Monitoreo Vial • PunoTránsito</span>
  <h1>Zonas, Paraderos y Corredores Principales en Puno</h1>
  <p>Consulta el estado operativo de los corredores urbanos, filtra por zona o registra nuevos reportes ciudadanos en tiempo real.</p>
  <div class="acciones-hero">
    <a class="btn-dorado" href="#nuevo-reporte-ruta">➕ Registrar Ruta o Incidencia</a>
    <a class="btn-claro" href="{{ '/aplicacion/' | relative_url }}">🚀 Abrir Visor Interactivo</a>
    <a class="btn-turquesa" href="{{ '/' | relative_url }}">🏠 Volver al Inicio</a>
  </div>
</section>

<div class="grid-kpis">
  <div class="kpi-card">
    <span class="numero" id="kpi-total">5</span>
    <span class="etiqueta">Corredores Registrados</span>
  </div>
  <div class="kpi-card" style="border-bottom-color: #16a34a;">
    <span class="numero" id="kpi-activos">3</span>
    <span class="etiqueta">En Operación Activa</span>
  </div>
  <div class="kpi-card" style="border-bottom-color: #f59e0b;">
    <span class="numero" id="kpi-revision">2</span>
    <span class="etiqueta">En Revisión / Aforo</span>
  </div>
  <div class="kpi-card" style="border-bottom-color: #6d28d9;">
    <span class="numero">24/7</span>
    <span class="etiqueta">Sincronización Git</span>
  </div>
</div>

<div class="buscador-puno">
  <input id="filtro-texto-ruta" type="search" placeholder="Filtrar por código, avenida, zona o responsable..." oninput="filtrarTablaRutas()">
  <select id="filtro-estado-ruta" onchange="filtrarTablaRutas()">
    <option value="todos">Todos los estados</option>
    <option value="activo">✅ Solo Activos</option>
    <option value="revision">🟡 En revisión</option>
    <option value="alerta">🔴 Con congestión / alerta</option>
  </select>
  <button type="button" class="btn-dorado" onclick="limpiarFiltroRutas()">Limpiar filtros</button>
</div>

<div class="tabla-puno-wrapper">
  <table class="tabla-puno" id="tabla-corredores">
    <thead>
      <tr>
        <th>Código</th>
        <th>Corredor / Zona</th>
        <th>Horario Pico</th>
        <th>Estado de monitoreo</th>
        <th>Responsable</th>
        <th>Acción</th>
      </tr>
    </thead>
    <tbody>
      <tr data-estado="activo">
        <td><strong>R-01</strong></td>
        <td>Av. Floral – Centro Histórico – Parque Pino</td>
        <td>07:30 – 09:30 / 17:30 – 19:30</td>
        <td><span class="estado-badge estado-activo">Activo</span></td>
        <td>Christy Lanza</td>
        <td><a class="btn-azul" style="padding:0.35rem 0.7rem;font-size:0.82rem;" href="{{ '/aplicacion/' | relative_url }}">Ver mapa</a></td>
      </tr>
      <tr data-estado="revision">
        <td><strong>R-02</strong></td>
        <td>Av. El Sol – Terminal Zonal – Puerto Muelle</td>
        <td>08:00 – 10:00 / 18:00 – 20:00</td>
        <td><span class="estado-badge estado-revision">En revisión</span></td>
        <td>Equipo PunoTránsito</td>
        <td><a class="btn-azul" style="padding:0.35rem 0.7rem;font-size:0.82rem;" href="{{ '/aplicacion/' | relative_url }}">Ver mapa</a></td>
      </tr>
      <tr data-estado="revision">
        <td><strong>R-03</strong></td>
        <td>Salida Juliaca – Bellavista – Alto Puno</td>
        <td>07:00 – 09:00 / 17:00 – 19:00</td>
        <td><span class="estado-badge estado-revision">En revisión</span></td>
        <td>Equipo PunoTránsito</td>
        <td><a class="btn-azul" style="padding:0.35rem 0.7rem;font-size:0.82rem;" href="{{ '/aplicacion/' | relative_url }}">Ver mapa</a></td>
      </tr>
      <tr data-estado="activo">
        <td><strong>R-04</strong></td>
        <td>Av. La Torre – Mercado Laykakota – Salcedo</td>
        <td>08:00 – 12:30</td>
        <td><span class="estado-badge estado-activo">Activo</span></td>
        <td>Christy Lanza</td>
        <td><a class="btn-azul" style="padding:0.35rem 0.7rem;font-size:0.82rem;" href="{{ '/aplicacion/' | relative_url }}">Ver mapa</a></td>
      </tr>
      <tr data-estado="activo">
        <td><strong>GIT-01</strong></td>
        <td>Flujo CI/CD: Ramas <code>main</code>, <code>develop</code> y <code>feature/*</code></td>
        <td>Despliegue continuo</td>
        <td><span class="estado-badge estado-activo">Activo (CI/CD)</span></td>
        <td>Equipo PunoTránsito</td>
        <td><a class="btn-morado" style="padding:0.35rem 0.7rem;font-size:0.82rem;" href="{{ '/#operaciones-git' | relative_url }}">Ver Git</a></td>
      </tr>
    </tbody>
  </table>
</div>

<section id="nuevo-reporte-ruta" class="panel-formulario-avanzado">
  <h2 style="margin-top: 0;">📝 Formulario de Registro de Nueva Ruta o Incidencia Vial</h2>
  <p>Agrega dinámicamente un nuevo corredor o reporte ciudadano a la tabla superior para simular actualizaciones del sistema:</p>

  <form onsubmit="event.preventDefault(); agregarRutaDinamica();">
    <div class="form-grid-2">
      <div class="campo-form">
        <label for="nuevo-codigo">Código de Ruta *</label>
        <input id="nuevo-codigo" type="text" required placeholder="Ej. R-05">
      </div>
      <div class="campo-form">
        <label for="nuevo-corredor">Corredor / Avenida / Zona *</label>
        <input id="nuevo-corredor" type="text" required placeholder="Ej. Av. Simón Bolívar – Jayllihuaya">
      </div>
      <div class="campo-form">
        <label for="nuevo-horario">Franja Horaria *</label>
        <input id="nuevo-horario" type="text" required placeholder="Ej. 07:30 – 09:30">
      </div>
      <div class="campo-form">
        <label for="nuevo-estado">Estado de Monitoreo *</label>
        <select id="nuevo-estado">
          <option value="activo">✅ Activo</option>
          <option value="revision">🟡 En revisión</option>
          <option value="alerta">🔴 Congestión / Alerta</option>
        </select>
      </div>
      <div class="campo-form">
        <label for="nuevo-responsable">Responsable / Integrante *</label>
        <input id="nuevo-responsable" type="text" required placeholder="Tu nombre">
      </div>
      <div class="campo-form">
        <label for="nuevo-observacion">Observación o Paradero Clave</label>
        <input id="nuevo-observacion" type="text" placeholder="Ej. Paradero frente a UNA Puno">
      </div>
    </div>

    <div class="barra-botones-extra">
      <button type="submit" class="btn-turquesa">➕ Agregar a la Tabla</button>
      <button type="reset" class="btn-coral">🗑️ Limpiar Campos</button>
      <a class="btn-dorado" href="{{ '/aplicacion/' | relative_url }}">🗺️ Abrir Visor Completo</a>
    </div>
    <p id="mensaje-ruta-agregada" style="margin-top: 0.75rem; font-weight: 700; color: #166534;"></p>
  </form>
</section>

<div class="tarjeta-modulo morado">
  <h3>Flujo de Mantenimiento Colaborativo en GitHub</h3>
  <p>Cada integrante crea una rama <code>feature/...</code> desde <code>develop</code>, registra sus cambios con <code>git commit</code>, sube con <code>git push</code> y abre un <strong>Pull Request</strong> hacia <code>develop</code> y <code>main</code> para activar el workflow de despliegue.</p>
</div>

<script src="{{ '/assets/js/app.js' | relative_url }}"></script>