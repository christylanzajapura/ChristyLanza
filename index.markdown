---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

---
layout: home
title: Inicio
---

<div class="hero-puno">
  <h1>PunoTránsito</h1>
  <p>Plataforma web estática desarrollada con <strong>Jekyll</strong> para centralizar el acceso a la aplicación de tránsito, rutas y novedades del equipo en Puno.</p>
  <div class="acciones-hero">
    <a class="btn-principal" href="{{ '/aplicacion/' | relative_url }}">Abrir Aplicación PunoTránsito</a>
    <a class="btn-secundario" href="{{ '/rutas/' | relative_url }}">Ver Rutas y Zonas</a>
  </div>
</div>

## Módulos del proyecto

* **Aplicación interactiva:** Accede al visor embebido en [Aplicación PunoTránsito]({{ '/aplicacion/' | relative_url }}).
* **Rutas y paraderos:** Consulta la organización de zonas y recorridos en [Rutas]({{ '/rutas/' | relative_url }}).
* **Equipo y gestión:** Revisa objetivos y colaboradores en [About]({{ '/about/' | relative_url }}).
* **Novedades y bitácora:** Revisa las publicaciones recientes en la carpeta `_posts/`.

<script src="{{ '/assets/js/app.js' | relative_url }}"></script>