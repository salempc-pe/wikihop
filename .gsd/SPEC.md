# System Specification: WikiHop - Migrar a Arte ASCII

> Status: FINALIZED

## Objetivo del Proyecto
Hacer una transición en el motor estético visual: dejar el renderizado geométrico SVG y migrar hacia la generación dinámica de **Arte ASCII** utilizando la API de Gemini. Esta estética de texto crudo y retro encaja perfectamente con el estilo minimalista de manuscrito y papiro del juego.

## Alcance
- Modificar la llamada API para solicitar Arte ASCII estructurado en lugar de un JSON geométrico SVG complejo.
- Adaptar la caché del lado del cliente (`localStorage`) para almacenar y validar el nuevo formato de texto puro.
- Refactorizar el componente `<WikiArt />` para renderizar un bloque `<pre>` responsivo con fuentes monoespaciadas y soporte de paleta sepia.

## Requerimientos Funcionales
1. La API de Gemini debe recibir un tema y generar un dibujo ASCII sutil y reconocible (máximo 15 líneas x 40 columnas).
2. El Arte ASCII debe encajar dentro del bloque visual superior sin desbordarse horizontalmente (utilizar ajustes tipográficos responsivos).
3. Al fallar o durante la carga, debe mostrarse un marco de carga basado en caracteres (estilo retro loader).

## Requerimientos Técnicos
- Actualizar `geminiApi.js` para que retorne un objeto simple `{ ascii: string, mood: string }`.
- Limpiar `WikiArt.jsx` de todo elemento `<svg>` dinámico iterativo y reemplazar por `<pre className="ascii-art">`.
- Estilizar la visualización con bordes sutiles en `WikiArt.css`.
