# Sprint 1 — bugfix-ascii-visuals

> **Duration**: 2026-05-12 to 2026-05-12
> **Status**: In Progress

## Goal
Corregir el sistema de arte ASCII para que la imagen sea dinámica por página (solucionando posible colisión de caché o fallos silenciosos), y rediseñar estéticamente el componente para que sea minimalista, sin marcos, sin fondo, y alineado a la izquierda.

## Scope

### Included
- Investigar por qué se repite la imagen (revisión de caché/respuestas).
- Eliminar bordes, sombras y fondo del canvas ASCII en `WikiArt.css`.
- Cambiar la alineación del bloque ASCII de centrado a justificado por la izquierda.
- Mejorar el prompt en `geminiApi.js` para garantizar relevancia temática del dibujo.

### Explicitly Excluded
- Volver al sistema SVG.

## Tasks

| Task | Assignee | Status | Est. Hours |
|------|----------|--------|------------|
| Investigar repetición de imagen | Antigravity | ✅ Done | 0.5 |
| Modificar WikiArt.css (sin recuadro, fondo crema, align left) | Antigravity | ✅ Done | 0.5 |
| Robustecer relevancia temática en prompt | Antigravity | ✅ Done | 0.5 |

## Daily Log

### 2026-05-12
- Sprint creado.
- Investigada la causa de la repetición: el modelo `gemini-1.5-flash` fue retirado en 2026, lo que producía un error 404 silencioso y activaba el fallback idéntico.
- Se corrigió a `gemini-2.0-flash-lite` y se robusteció el prompt.
- Rediseñados `WikiArt.css` y `GameMode.css` eliminando fondos oscuros, recuadros, alturas estáticas y centrados. El arte ahora está 100% integrado al pergamino y alineado a la izquierda.

## Retrospective (2026-05-12)

### What Went Well
- Se identificó con precisión que el error 404 de deprecación del modelo en el simulador temporal 2026 causaba el bug de la "imagen repetida" (siempre mostraba el fallback).
- El resultado visual cumple perfectamente la expectativa minimalista y sobria solicitada.

### What Could Improve
- Las APIs gratuitas de Gemini continúan arrojando errores 429 de forma intermitente según la cuota de la cuenta, pero el sistema ahora está preparado para recuperarse automáticamente y renderizar correctamente sin romper el layout.
