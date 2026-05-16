---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: Migración a Arte ASCII

## Objective
Reemplazar la generación de SVG por la generación de Arte ASCII sutil y retro, actualizando el prompt de Gemini, la capa de datos y el componente visual React para un renderizado textual elegante.

## Context
- .gsd/SPEC.md
- .gsd/ROADMAP.md
- src/api/geminiApi.js
- src/components/WikiArt.jsx
- src/components/WikiArt.css

## Tasks

<task type="auto">
  <name>Modificar Prompt de Gemini para ASCII</name>
  <files>src/api/geminiApi.js</files>
  <action>
    - Modificar el string del `prompt` para pedirle a Gemini que actúe como un artista ASCII minimalista retro.
    - Indicar un tamaño máximo de 12-15 líneas y 40 columnas.
    - Cambiar la especificación del JSON de retorno para que solo devuelva `{ "ascii": "dibujo_aqui", "mood": "..." }`.
    - Modificar la cache key para que no choque con la caché anterior (por ejemplo cambiar el prefijo `wikihop_art_` a `wikihop_ascii_`).
  </action>
  <verify>Verificar que la petición devuelva la estructura JSON con el campo "ascii".</verify>
  <done>La API de Gemini retorna un objeto JSON con texto plano ASCII y sin formas vectoriales.</done>
</task>

<task type="auto">
  <name>Adaptar componente WikiArt a bloque de texto monospaced</name>
  <files>src/components/WikiArt.jsx, src/components/WikiArt.css</files>
  <action>
    - Refactorizar `WikiArt.jsx` para renderizar un `<pre className="ascii-canvas">` en lugar del elemento `<svg>`.
    - Utilizar `{artData?.ascii}` como contenido interno.
    - Crear un fallback o loader también basado en texto/caracteres sutiles.
    - En `WikiArt.css`, estilizar el `<pre>` con una fuente de sistema monoespaciada (como Courier, Fira Code o monospace), ajustar tamaño de fuente responsivo y alinear al centro.
  </action>
  <verify>Visualizar el nuevo componente y confirmar que encaja armónicamente en la pantalla de juego.</verify>
  <done>El arte se visualiza como texto puro y estético dentro del recuadro del pergamino.</done>
</task>

## Success Criteria
- [ ] La API de Gemini no solicita colores ni vectores, solo caracteres ASCII estándar.
- [ ] El componente `WikiArt` no contiene bucles iterativos de `<svg>`, sino un nodo `<pre>`.
- [ ] Se previene el desbordamiento horizontal del texto mediante `font-size` responsivo o `overflow: auto` en el canvas ASCII.
