---
name: vox-animation
description: >-
  Builds Vox-style cut-paper editorial motion graphics, kinetic highlighters,
  count-up data storytelling, SVG stroke draw-on diagrams, and continuous
  directional HTML/video explainers natively in Antigravity (Windows/PowerShell).
  Adapted from the Vox cut-paper editorial paradigm for interactive HTML decks
  and Playwright+FFmpeg video exports.
---

# Vox Animation (Antigravity Native Edition)

Construye animaciones editoriales estilo **Vox** (recorte de papel táctil, tipografía condensada integrada al cuadro, resaltadores cinéticos, diagramas SVG dibujados en vivo y ritmo *motion-on-twos*) directamente en código HTML/CSS/JS sin cámaras externas ni After Effects.

---

## Las 6 Leyes de Vox Motion

1. **Cut-Paper Tactile Layering:** Capas tipo recorte de papel sobre papel crema (`#f4efe2`) o lienzo oscuro editorial (`#050a14`), con sombras sólidas duras (`6px 6px 0 #111318`), sellos rotados tipo *masking tape* (`-1.5deg` a `2deg`) y textura sutil de grano SVG.
2. **Motion-on-Twos & Spring Choreography:** Entradas escalonadas (`45–65ms` entre elementos mediante `.vox-stagger`) con curvas elásticas de recorte (`cubic-bezier(0.34, 1.56, 0.64, 1)`), evitando flotaciones genéricas lentas.
3. **Continuous Generated World:** Transiciones direccionales espaciales (`clip-path` y desplazamiento continuo `vox-wipe-next` / `vox-wipe-prev`) en lugar de cortes abruptos.
4. **Type Set Inside the Frame:** Los titulares forman parte de la composición; las frases clave reciben un **Highlighter Sweep** (`.vox-hl`) que pinta un resaltador amarillo/oro de izquierda a derecha tras estabilizarse el titular.
5. **Animated Data Storytelling:** Las cifras (`data-countup`) animan su conteo progresivo (`count-up`), las barras de comparación crecen con rebote elástico y los conectores SVG (`.vox-draw-path`) se trazan mediante `stroke-dashoffset`.
6. **Export Dual (Web 60 FPS o Video MP4):** Funciona en cualquier presentación HTML interactiva (`window.VoxMotion`) o puede capturarse cuadro a cuadro hacia MP4 16:9 / 9:16 con Playwright + FFmpeg en Windows/PowerShell.

---

## Uso Rápido en Living Decks y Web Apps

1. Incluir `resources/vox_motion.css` y `resources/vox_motion.js` (inline o enlazados).
2. Marcar elementos en el DOM:
   - `.vox-hl`: texto con barrido de resaltador editorial.
   - `.vox-stagger`: tarjetas/filas que entran secuencialmente con `data-vox-delay` o índice automático.
   - `.vox-stamp`: sello/badge inclinado con golpe elástico de entrada.
   - `[data-countup="1828147"]` con `data-prefix="$"` y `data-suffix=" COP"` para conteo numérico.
   - `.vox-draw-path`: trazos `<path>` / `<line>` SVG que se dibujan en vivo.
3. Tras renderizar una escena o cambiar de slide, invocar:
   ```javascript
   window.VoxMotion?.orchestrate(document.getElementById('ls-stage-root'), 'next');
   ```

---

## Referencias

- Gramática de tokens y curvas: [references/vox_motion_grammar.md](./references/vox_motion_grammar.md)
- Hoja de estilos reutilizable: [resources/vox_motion.css](./resources/vox_motion.css)
- Motor JS sin dependencias: [resources/vox_motion.js](./resources/vox_motion.js)
