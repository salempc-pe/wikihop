---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Componente Declarativo WikiArt

## Objective
Reemplazar la manipulación directa del DOM (`document.getElementById`) por un componente React funcional `<WikiArt />` que reciba la estructura de formas JSON y las renderice de manera declarativa, mejorando la confiabilidad del dibujado SVG en React.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- src/api/geminiApi.js
- src/components/GameMode.jsx

## Tasks

<task type="auto">
  <name>Crear componente WikiArt.jsx</name>
  <files>src/components/WikiArt.jsx, src/components/WikiArt.css</files>
  <action>
    - Crear un nuevo componente funcional React que tome `artData` y `loading` como props.
    - Mover la lógica de renderizado SVG iterativo de `renderWikiArtToDOM` al `return` del componente utilizando `.map()`.
    - Agregar una plantilla visual elegante para el estado "Cargando" o si falta la API Key.
    - Crear un `WikiArt.css` base si es necesario para animaciones suaves.
  </action>
  <verify>Importar el componente y renderizarlo con un objeto Mock JSON para confirmar visualización correcta.</verify>
  <done>El componente WikiArt acepta datos JSON y dibuja las formas `<rect>`, `<circle>`, `<path>`, etc., dentro de un contenedor SVG reactivo.</done>
</task>

<task type="auto">
  <name>Refactorizar GameMode.jsx para usar WikiArt</name>
  <files>src/components/GameMode.jsx, src/api/geminiApi.js</files>
  <action>
    - En `GameMode.jsx`, crear un estado `[datosArte, setDatosArte] = useState(null)` y `[cargandoArte, setCargandoArte] = useState(false)`.
    - Actualizar `cargarArticulo` para llamar a `setDatosArte(json)` en lugar de llamar a `renderWikiArtToDOM`.
    - Reemplazar `<div id="svg-container"></div>` por `<WikiArt artData={datosArte} loading={cargandoArte} />`.
    - (Opcional) Limpiar o documentar `renderWikiArtToDOM` en `geminiApi.js` como redundante.
  </action>
  <verify>Al navegar a un artículo, verificar en la consola/UI que el componente `<WikiArt />` recibe el evento de actualización de estado.</verify>
  <done>La inyección directa de DOM se elimina por completo del ciclo de vida.</done>
</task>

## Success Criteria
- [ ] El SVG se renderiza a través de JSX y no a través de `document.createElementNS`.
- [ ] Se eliminan las referencias a `document.getElementById('svg-container')` de la lógica del juego.
- [ ] La interfaz muestra feedback visual mientras la API de Gemini está respondiendo.
