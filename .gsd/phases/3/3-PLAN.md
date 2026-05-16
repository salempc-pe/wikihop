---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: Verificar Generación de Arte ASCII

## Objective
Asegurar y verificar de forma interactiva que el arte ASCII se genera correctamente y corresponde visualmente al título del artículo actual que el jugador está visualizando.

## Context
- .gsd/SPEC.md
- src/components/GameMode.jsx
- src/api/geminiApi.js

## Tasks

<task type="checkpoint:human-verify">
  <name>Comprobación visual de arte ASCII interactivo</name>
  <files>src/api/geminiApi.js, src/components/WikiArt.jsx</files>
  <action>
    - Abre la aplicación en el navegador web local (el servidor de Vite ya está ejecutándose).
    - Inicia una nueva partida con cualquier combinación de origen y destino.
    - Observa la cabecera superior del artículo. Verifica que se cargue y despliegue un arte ASCII.
    - Evalúa si el dibujo resultante tiene relación directa con el título del artículo actual.
    - Haz clic en un enlace interno del artículo para navegar al siguiente paso.
    - Comprueba que durante la carga se muestre el texto "Trazando glifos..." y luego aparezca el arte ASCII del nuevo artículo.
  </action>
  <verify>El jugador confirma visualmente en el navegador que el ciclo funciona</verify>
  <done>El arte ASCII y el mood se actualizan acorde al artículo y respetan el estilo de pergamino.</done>
</task>

## Success Criteria
- [ ] El componente WikiArt solicita y despliega el Arte ASCII correcto basado en el título.
- [ ] La navegación entre artículos regenera correctamente el arte y lo actualiza en pantalla.
- [ ] La relación temática entre "Título del Artículo" y "Dibujo ASCII" es satisfactoria.
