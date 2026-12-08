---
layout: home
title: Inicio
---

<nav class="breadcrumbs-puno" aria-label="Migas de pan">
  <a href="{{ '/' | relative_url }}">Inicio</a>
  <span>/</span>
  <span>Panel Principal</span>
</nav>

<section class="hero-puno">
  <span class="badge-puno">PunoTránsito • Movilidad Urbana y Rutas en Puno</span>
  <h1>Explora Rutas, Paraderos y la Aplicación de Tránsito en Puno</h1>
  <p>Plataforma pensada para ciudadanos, estudiantes y colaboradores que consultan información vial, zonas de circulación y avances del proyecto <strong>PunoTránsito</strong>.</p>
  <div class="acciones-hero">
    <a class="btn-dorado" href="{{ '/aplicacion/' | relative_url }}">🚀 Abrir Aplicación</a>
    <a class="btn-claro" href="{{ '/rutas/' | relative_url }}">🗺️ Ver Rutas</a>
    <a class="btn-turquesa" href="#galeria-visual">🖼️ Galería</a>
    <a class="btn-coral" href="#contacto-rapido">✉️ Contacto Rápido</a>
    <a class="btn-morado" href="{{ '/acerca/' | relative_url }}">👥 Acerca de</a>
  </div>
</section>

<form class="buscador-puno" onsubmit="event.preventDefault(); filtrarSeccionesPuno();">
  <input id="input-busqueda-puno" type="search" placeholder="Buscar en la página (ej. rutas, aplicación, horarios, FAQ, reclamos, git)..." aria-label="Buscar en la página">
  <button type="submit" class="btn-turquesa">Buscar</button>
  <button type="button" class="btn-dorado" onclick="limpiarBusquedaPuno()">Limpiar</button>
</form>

<section data-buscar="aplicacion visor mapa rutas equipo informacion git">
  <h2>Accesos rápidos y módulos</h2>
  <div class="grid-modulos">
    <article class="tarjeta-modulo azul">
      <h3>Aplicación PunoTránsito</h3>
      <p>Accede al módulo principal de consulta y visualización del sistema.</p>
      <div class="barra-botones-extra">
        <a class="btn-turquesa" href="{{ '/aplicacion/' | relative_url }}">Abrir módulo</a>
      </div>
    </article>

    <article class="tarjeta-modulo dorado">
      <h3>Rutas y Corredores</h3>
      <p>Revisa los corredores urbanos, estados de monitoreo y responsables.</p>
      <div class="barra-botones-extra">
        <a class="btn-dorado" href="{{ '/rutas/' | relative_url }}">Ver rutas</a>
      </div>
    </article>

    <article class="tarjeta-modulo coral">
      <h3>Preguntas Frecuentes</h3>
      <p>Resuelve dudas habituales sobre acceso, actualizaciones y uso del sitio.</p>
      <div class="barra-botones-extra">
        <a class="btn-coral" href="#faq-puno">Ir a FAQ</a>
      </div>
    </article>

    <article class="tarjeta-modulo morado">
      <h3>Legal y Reclamos</h3>
      <p>Consulta privacidad, términos y el Libro de Reclamaciones virtual.</p>
      <div class="barra-botones-extra">
        <a class="btn-morado" href="{{ '/legales/' | relative_url }}">Ver legales</a>
      </div>
    </article>

    <article class="tarjeta-modulo turquesa">
      <h3>Control de Versiones Git</h3>
      <p>Commits, push, pull requests, ramas y workflows activos en <strong>PunoTránsito</strong>.</p>
      <div class="barra-botones-extra">
        <a class="btn-turquesa" href="#operaciones-git">Ver operaciones →</a>
      </div>
    </article>
  </div>
</section>

<section id="galeria-visual" data-buscar="galeria imagenes puno centro rutas mapa equipo">
  <h2>Galería visual de PunoTránsito</h2>
  <div class="galeria-puno">
    <figure class="figura-puno">
      <img src="{{ '/assets/img/puno-centro.jpg' | relative_url }}" alt="Vista de zonas de tránsito en Puno" loading="lazy">
      <figcaption>Corredores céntricos y zonas de Puno</figcaption>
    </figure>

    <figure class="figura-puno">
      <img src="{{ '/assets/img/rutas-mapa.jpg' | relative_url }}" alt="Mapa de rutas PunoTránsito" loading="lazy">
      <figcaption>Mapa de referencia y conexión vial</figcaption>
    </figure>

    <figure class="figura-puno">
      <img src="{{ '/assets/img/equipo-trabajo.jpg' | relative_url }}" alt="Avances del equipo PunoTránsito" loading="lazy">
      <figcaption>Trabajo colaborativo del equipo</figcaption>
    </figure>
  </div>
</section>

<aside class="cta-intermedio" data-buscar="aplicacion acceso rapido rutas">
  <div>
    <h3 style="margin: 0 0 0.3rem;">¿Quieres ver la aplicación PunoTránsito ahora mismo?</h3>
    <p style="margin: 0;">Entra al visor integrado o abre el enlace directo en una pestaña nueva.</p>
  </div>
  <div class="barra-botones-extra" style="margin-top: 0;">
    <a class="btn-turquesa" href="{{ '/aplicacion/' | relative_url }}">Ir a Aplicación</a>
    <a class="btn-dorado" href="https://sites.google.com/view/puno-transito/full-page-embed" target="_blank" rel="noopener noreferrer">Abrir enlace directo ↗</a>
  </div>
</aside>

<section data-buscar="prueba social reseñas validacion equipo">
  <h2>Respaldo y seguimiento del proyecto</h2>
  <div class="grid-prueba-social">
    <div class="tarjeta-prueba">
      <h3>Control de Versiones Activo</h3>
      <p>Historial documentado con ramas y Pull Requests en GitHub para trazabilidad del equipo.</p>
    </div>
    <div class="tarjeta-prueba">
      <h3>Estructura Multi-Archivo</h3>
      <p>Organización modular con páginas, estilos CSS, scripts JS y publicaciones en Jekyll.</p>
    </div>
    <div class="tarjeta-prueba">
      <h3>Acceso Móvil y Web</h3>
      <p>Diseño adaptable pensado para revisarse en computadora, tablet o celular.</p>
    </div>
  </div>
</section>

<section id="faq-puno" class="faq-puno" data-buscar="faq preguntas frecuentes dudas actualizacion">
  <h2>Preguntas frecuentes (FAQ)</h2>
  <details>
    <summary>¿Cómo puedo ver la aplicación PunoTránsito?</summary>
    <p>Haz clic en el botón <strong>Abrir Aplicación</strong> del menú o de la portada, o usa el enlace directo en una pestaña nueva si tu navegador bloquea marcos embebidos.</p>
  </details>
  <details>
    <summary>¿Cómo colaboran los integrantes del equipo en el repositorio?</summary>
    <p>Cada integrante trabaja en su rama, registra sus cambios con commits descriptivos y abre un Pull Request para integrar sus mejoras.</p>
  </details>
  <details>
    <summary>¿Dónde veo los corredores y rutas registradas?</summary>
    <p>En la sección <strong>Rutas</strong> del menú superior encontrarás la tabla de zonas y corredores en seguimiento.</p>
  </details>
</section>

<section id="contacto-rapido" class="seccion-interaccion" data-buscar="contacto formulario whatsapp mapa horarios puno">
  <form class="form-corto-puno" onsubmit="event.preventDefault(); enviarFormularioCortoPuno();">
    <h2 style="margin-top: 0;">Contacto rápido</h2>
    <p>Déjanos un mensaje breve y responderemos a la brevedad.</p>

    <label for="nombre-contacto">Nombre</label>
    <input id="nombre-contacto" type="text" required placeholder="Tu nombre">

    <label for="canal-contacto">Correo o WhatsApp</label>
    <input id="canal-contacto" type="text" required placeholder="correo@ejemplo.com o +51 ...">

    <label for="mensaje-contacto">Mensaje</label>
    <textarea id="mensaje-contacto" rows="3" required placeholder="Escribe tu consulta o comentario..."></textarea>

    <div class="barra-botones-extra">
      <button type="submit" class="btn-turquesa">Enviar mensaje</button>
      <a class="btn-dorado" href="mailto:{{ site.email }}?subject=Consulta%20PunoTr%C3%A1nsito">Escribir por correo</a>
    </div>
    <p id="estado-form-puno" style="margin-top: 0.65rem; font-weight: 700;"></p>
  </form>

  <div class="mapa-puno">
    <h2 style="margin-top: 0;">Ubicación y horarios de referencia</h2>
    <p><strong>Ciudad:</strong> Puno, Puno, Perú • <strong>Horario:</strong> Lun–Vie 08:00–18:00</p>
    <iframe
      src="https://www.openstreetmap.org/export/embed.html?bbox=-70.05%2C-15.87%2C-69.99%2C-15.82&amp;layer=mapnik"
      style="width: 100%; height: 240px; border: 1px solid #cbd5e1; border-radius: 10px;"
      loading="lazy"
      title="Mapa de Puno">
    </iframe>
    <div class="barra-botones-extra">
      <a class="btn-turquesa" href="https://www.openstreetmap.org/?mlat=-15.8402&amp;mlon=-70.0219#map=14/-15.8402/-70.0219" target="_blank" rel="noopener noreferrer">Ver mapa ampliado ↗</a>
    </div>
  </div>
</section>

<section id="operaciones-git" class="tarjeta-modulo turquesa" data-buscar="commits push pull request workflows ramas git">
  <h2>Operaciones de Mantenimiento y Control de Versiones</h2>
  <ul>
    <li><strong>Commits:</strong> Registros puntuales con <code>git commit -m "..."</code> para cada cambio validado.</li>
    <li><strong>Push:</strong> Envío de ramas locales al remoto (<code>git push origin develop</code> y <code>git push origin main</code>).</li>
    <li><strong>Pull Requests (PR):</strong> Revisión de cambios y fusión controlada de <code>feature/*</code> → <code>develop</code> → <code>main</code>.</li>
    <li><strong>Workflows (CI/CD):</strong> Compilación y despliegue automático mediante <code>pages-build-deployment</code> en GitHub Actions.</li>
    <li><strong>CRUD de archivos:</strong> Agregaciones (<code>git add</code>), modificaciones (<code>git diff</code>) y eliminaciones (<code>git rm</code> / <code>git branch -d</code>).</li>
  </ul>
</section>

<a class="btn-flotante-contacto" href="#contacto-rapido">💬 Contacto</a>

<script src="{{ '/assets/js/app.js' | relative_url }}"></script>