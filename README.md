# VOX Animation — Native Antigravity Skill

**Cut-paper editorial motion graphics, kinetic highlighter sweeps, count-up data storytelling, SVG draw-on connectors, and continuous directional transitions built natively for Google Antigravity.**

> Parte del ecosistema abierto **Skills for Agents** de [BABYLON.IA](https://babylonias.com/#panel-skills) · Demo en vivo: [babylonias.com/vox-animation/](https://babylonias.com/vox-animation/)

---

## Las 6 Leyes de Vox Motion

1. **Cut-Paper Tactile Layering:** Capas tipo recorte de papel con sombras sólidas (`6px 6px 0 #111318`), sellos rotados tipo *masking tape* (`.vox-stamp`) y grano de papel SVG sutil.
2. **Motion-on-Twos & Spring Choreography:** Entradas escalonadas de 55ms (`.vox-stagger`) con curva elástica `cubic-bezier(0.34, 1.56, 0.64, 1)`.
3. **Continuous Generated World:** Transiciones direccionales mediante `clip-path` y desplazamiento espacial (`.vox-wipe-next` / `.vox-wipe-prev`).
4. **Type Set Inside the Frame:** Barrido de resaltador editorial de izquierda a derecha (`.vox-hl` → `.vox-hl-on`).
5. **Animated Data Storytelling:** Conteo numérico progresivo (`data-countup`) y trazado animado SVG (`stroke-dashoffset` en `.vox-draw-path`).
6. **Dual Export:** Corre nativamente en cualquier HTML interactivo a 60 FPS o puede exportarse a video 16:9 / 9:16 mediante Playwright + FFmpeg.

---

## Instalación en Antigravity

### Windows (PowerShell — Recomendado)
```powershell
git clone https://github.com/DOMINUSBABEL/vox-animation-antigravity.git "$env:USERPROFILE\.gemini\antigravity\scratch\vox-animation"
New-Item -ItemType Junction -Path "$env:USERPROFILE\.gemini\config\skills\vox-animation" -Target "$env:USERPROFILE\.gemini\antigravity\scratch\vox-animation"
```

### macOS / Linux
```bash
git clone https://github.com/DOMINUSBABEL/vox-animation-antigravity.git ~/.gemini/antigravity/scratch/vox-animation
ln -s ~/.gemini/antigravity/scratch/vox-animation ~/.gemini/config/skills/vox-animation
```

---

## Uso Programático (`window.VoxMotion`)

Incluye `resources/vox_motion.css` y `resources/vox_motion.js` en tu proyecto HTML/Living Deck y ejecuta tras cada cambio de escena:

```javascript
window.VoxMotion?.orchestrate(document.getElementById('stage-root'), 'next');
```

### Clases y Atributos Soportados
- `.vox-hl` — Resaltador editorial animado.
- `.vox-stagger` — Entrada escalonada en cascada.
- `.vox-stamp` — Sello inclinado tipo cinta/etiqueta.
- `.vox-draw-path` — Trazos `<path>` o `<line>` SVG dibujados en vivo.
- `data-countup="2588846798" data-prefix="$" data-suffix=" COP"` — Conteo animado exacto.

---

## Ecosistema Relacionado

- **[living-slide-studio](https://github.com/DOMINUSBABEL/living-slide-studio):** Presentaciones HTML vivas auto-editables con soporte nativo para el preset `vox-cutpaper`.
- **[BABYLON.IA Skills for Agents](https://babylonias.com/#panel-skills):** Catálogo de skills abiertos y línea de migración **Claude ↔ Antigravity (`BABYLON SKILL BRIDGE`)**.

## Licencia

MIT License — Ver [LICENSE](./LICENSE).
