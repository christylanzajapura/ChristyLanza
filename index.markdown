---
layout: home
title: Inicio
---

<section class="hero-puno">
  <span class="badge-puno">PunoTránsito • Movilidad y Rutas</span>
  <h1>Monitoreo y Rutas de Transporte en Puno</h1>
  <p>Explora la aplicación interactiva, revisa corredores viales y sigue los avances del equipo en un panel claro y visual.</p>
  <div class="acciones-hero">
    <a class="btn-puno-primario" href="{{ '/aplicacion/' | relative_url }}">Ir a la Aplicación</a>
    <a class="btn-puno-secundario" href="{{ '/rutas/' | relative_url }}">Explorar Rutas</a>
  </div>
</section>

<h2>Accesos rápidos e información</h2>

<div class="grid-modulos">
  <article class="tarjeta-modulo azul">
    <h3>Aplicación en vivo</h3>
    <p>Abre el mapa y visor principal de <strong>PunoTránsito</strong> integrado en la web.</p>
    <a href="{{ '/aplicacion/' | relative_url }}">Abrir visor →</a>
  </article>

  <article class="tarjeta-modulo dorado">
    <h3>Corredores y zonas</h3>
    <p>Consulta el estado de rutas urbanas, paraderos y puntos de control en Puno.</p>
    <a href="{{ '/rutas/' | relative_url }}">Ver tabla de rutas →</a>
  </article>

  <article class="tarjeta-modulo coral">
    <h3>Equipo y gestión</h3>
    <p>Conoce los objetivos del proyecto y el flujo colaborativo del equipo.</p>
    <a href="{{ '/about/' | relative_url }}">Ver información →</a>
  </article>
</div>

<h2>Galería visual del proyecto</h2>
<p>Guarda tus imágenes en <code>assets/img/</code> (por ejemplo, <code>puno-centro.jpg</code>, <code>rutas-mapa.jpg</code> y <code>equipo-trabajo.jpg</code>) para mostrarlas aquí:</p>

<div class="galeria-puno">
  <figure class="figura-puno">
    <img src="{{ '/assets/img/puno-centro.jpg' | relative_url }}" alt="Vista de zonas de tránsito en Puno">
    <figcaption>Corredores céntricos y paraderos</figcaption>
  </figure>

  <figure class="figura-puno">
    <img src="{{ '/assets/img/rutas-mapa.jpg' | relative_url }}" alt="Mapa de rutas PunoTránsito">
    <figcaption>Referencia de rutas y cobertura</figcaption>
  </figure>

  <figure class="figura-puno">
    <img src="{{ '/assets/img/equipo-trabajo.jpg' | relative_url }}" alt="Avances del equipo PunoTránsito">
    <figcaption>Colaboración y seguimiento del equipo</figcaption>
  </figure>
</div>

<script src="{{ '/assets/js/app.js' | relative_url }}"></script>