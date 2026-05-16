---
phase: 5
plan: 1
wave: 1
---

# Plan 5.1: Animación Introductoria de Partida

## Objective
Crear una pantalla de animación cinematográfica que se muestre al iniciar una partida, antes de que aparezca el primer artículo. La secuencia muestra:
1. La **palabra de origen** (donde el jugador comienza) apareciendo con un efecto dramático
2. Una **transición animada** que conecta visualmente el origen con el destino (efecto de "viaje" entre palabras)
3. La **palabra destino** aparece como revelación final
4. Una transición de salida que lleva al jugador al primer artículo del juego

La estética debe ser coherente con el tema "papiro manuscrito" del proyecto: fuentes serif, colores sepia/dorado, sin elementos modernos disonantes.

## Context
- .gsd/SPEC.md
- src/App.jsx — Controla la vista actual ('home' | 'game'), aquí se insertará el estado 'intro'
- src/components/GameMode.jsx — Componente del juego, no se modifica internamente
- src/components/Home.jsx — Pantalla de inicio, dispara `onStartGame(config)`
- src/index.css — Variables CSS globales (--papiro, --tinta, --sepia, --dorado, --font-display, --font-body)
- src/components/GameMode.css — Estilos del modo juego para referencia de consistencia

## Tasks

<task type="auto">
  <name>Crear componente GameIntro + estilos</name>
  <files>
    src/components/GameIntro.jsx (NUEVO)
    src/components/GameIntro.css (NUEVO)
  </files>
  <action>
    Crear un componente `GameIntro` que reciba `{ inicio, fin, onComplete }` como props.

    **Flujo de animación (CSS keyframes puro, sin librerías):**

    1. **Fase 1 — "DESDE" (0s-2s):** Fondo papiro ocupa pantalla completa (`position: fixed`). La palabra de origen aparece centrada con una animación de escritura/materialización (fade-in + scale sutil desde 0.8 a 1.0 + leve blur que se aclara). Debajo aparece un pequeño label "DESDE" en fuente body.

    2. **Fase 2 — "Viaje" (2s-4s):** La palabra origen se eleva y se desvanece mientras una línea decorativa de puntos `· · · →` se dibuja animada de arriba a abajo (stroke-dashoffset en SVG inline o border-style dashed animado con CSS). Esto simboliza el "salto" entre artículos.

    3. **Fase 3 — "HASTA" (4s-6s):** La palabra destino se materializa desde abajo con un efecto espejo al de la fase 1 pero con color dorado para darle peso visual de "meta". Label "HASTA" aparece arriba.

    4. **Fase 4 — "Salida" (6s-7s):** Toda la pantalla hace un fade-out suave y llama a `onComplete()` cuando termina.

    **Implementación técnica:**
    - Usar un solo `useState` para trackear la fase ('origin' | 'journey' | 'destination' | 'exit')
    - Usar `useEffect` con `setTimeout` encadenados para avanzar las fases
    - Limpiar timeouts en el cleanup del useEffect para evitar memory leaks
    - El componente debe tener `position: fixed; inset: 0; z-index: 9999` para cubrir toda la pantalla
    - Incluir un botón discreto "Omitir ›" (posición bottom-right) que llame `onComplete()` inmediatamente
    - Todas las animaciones deben usar `@keyframes` en GameIntro.css
    - Usar las variables CSS existentes: --papiro, --papiro-oscuro, --tinta, --sepia, --dorado, --dorado-claro, --font-display, --font-body
    - Las palabras deben mostrarse con `.replace(/_/g, ' ')` para limpiar los títulos de Wikipedia

    **NO hacer:**
    - No usar librerías externas de animación (framer-motion, GSAP, etc.) — el proyecto es vanilla CSS
    - No hacer la animación interactiva más allá del botón "Omitir"
    - No reproducir sonidos
  </action>
  <verify>
    Verificar que el archivo `src/components/GameIntro.jsx` existe, exporta un componente por default, y que `src/components/GameIntro.css` contiene al menos 4 definiciones de @keyframes.
  </verify>
  <done>
    - GameIntro.jsx renderiza una pantalla fullscreen con 4 fases de animación secuenciales
    - GameIntro.css define keyframes y estilos coherentes con la paleta papiro/sepia
    - Botón "Omitir" funcional en esquina inferior
    - Callback onComplete se ejecuta al finalizar la animación o al omitir
  </done>
</task>

<task type="auto">
  <name>Integrar GameIntro en el flujo App.jsx</name>
  <files>
    src/App.jsx (MODIFICAR)
  </files>
  <action>
    Modificar `App.jsx` para insertar la animación entre la selección del juego y la carga del primer artículo:

    1. Agregar un nuevo estado posible a `currentView`: `'home' | 'intro' | 'game'`
    2. Cuando `handleStartGame` es llamado:
       - Guardar el `config` en `gameConfig`
       - Cambiar `currentView` a `'intro'` (NO a 'game' directamente)
    3. Renderizar `<GameIntro>` cuando `currentView === 'intro'`:
       ```jsx
       {currentView === 'intro' && gameConfig && (
         <GameIntro
           inicio={gameConfig.inicio}
           fin={gameConfig.fin}
           onComplete={() => setCurrentView('game')}
         />
       )}
       ```
    4. El flujo queda: Home → Intro (animación) → Game

    **NO hacer:**
    - No modificar la lógica de `handleGoHome` ni `onRestart` — esos deben seguir yendo directo a 'home' o reiniciando el game sin pasar por intro de nuevo
    - No cambiar los props que recibe GameMode
  </action>
  <verify>
    Abrir http://localhost:5173 en el navegador. Iniciar una partida con cualquier modo. Verificar que:
    1. Aparece la pantalla de animación con la palabra de origen
    2. Transiciona a la palabra destino
    3. Al terminar la animación, se carga el primer artículo normalmente
    4. El botón "Omitir" salta directo al juego
  </verify>
  <done>
    - App.jsx tiene 3 vistas: home → intro → game
    - La animación se muestra SOLO al iniciar una partida nueva desde Home
    - Reiniciar o rendirse NO vuelve a mostrar la animación
    - El flujo completo funciona sin errores en consola
  </done>
</task>

## Success Criteria
- [ ] Al iniciar cualquier modo de juego, se muestra una animación de 7 segundos antes del primer artículo
- [ ] La animación muestra: palabra origen → transición visual → palabra destino → fade al juego
- [ ] El botón "Omitir" permite saltar la animación inmediatamente
- [ ] La estética es coherente con el tema papiro/manuscrito del proyecto
- [ ] Reiniciar o rendirse NO re-dispara la animación introductoria
