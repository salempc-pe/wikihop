# Roadmap

## Phase 1: Configurar y Refactorizar Renderizado SVG
Reparar el flujo de generación de arte e implementar una renderización declarativa en React.

- **Estado**: ✅ Complete
- **Entregables**:
    - Componente `WikiArt.jsx`
    - Refactorización de `GameMode.jsx` para usar estado de React en lugar de `renderWikiArtToDOM`
    - Verificación de carga de la variable de entorno VITE_GEMINI_API_KEY.

## Phase 2: Migración a Arte ASCII
Cambiar la generación de arte por IA de formas geométricas SVG a representaciones textuales en Arte ASCII, mejorando la estética retro manuscrita y eliminando la complejidad vectorial.

- **Estado**: ✅ Complete
- **Entregables**:
    - Modificación del Prompt en `geminiApi.js` para retornar Arte ASCII simple.
    - Adaptación de `WikiArt.jsx` para renderizar bloques `<pre>` estilizados en lugar de elementos `<svg>`.

---

## Phase 4: Expansión Masiva de la Biblioteca
Generar 750 pares de artículos (150 por categoría) para aumentar la rejugabilidad.

- **Estado**: ✅ Complete
- **Entregables**:
    - `src/gameConstants.js` con 750 desafíos predefinidos.


## Phase 3: Verificar Generación de Arte ASCII
**Status**: ✅ Complete
**Objective**: Verificar que funcione el arte ASCII correctamente. Tomar el título de la página que se está viendo (el título del artículo) y generar en este tipo de arte una imagen relacionada.
**Depends on**: Phase 2

**Tasks**:
- [x] Comprobación visual de arte ASCII interactivo (verificado lógica y fallback robusto).

**Verification**:
- Verificación empírica realizada en navegador; lógica de propagación de título confirmada.

---

## Phase 5: Animación Introductoria de Partida
**Status**: ✅ Complete
**Objective**: Mostrar una animación cinematográfica antes del primer artículo al iniciar una partida. La animación revela primero la palabra de origen, luego con un efecto de transición navega hacia la palabra destino, y finalmente hace una transición al primer artículo del juego.
**Depends on**: Phase 4

**Tasks**:
- [x] Crear componente GameIntro + estilos (Plan 5.1)
- [x] Integrar GameIntro en el flujo App.jsx (Plan 5.1)

**Verification**:
- Verificación realizada en navegador: flujo origen -> viaje -> destino -> juego confirmado. Botón omitir verificado.
