# Vox Motion Grammar & Design Tokens

## 1. Tokens CSS (`--vox-*`)

| Token | Rol | Valor Default (`vox-cutpaper`) | Valor Dark (`babylon-obsidian`) |
| :--- | :--- | :--- | :--- |
| `--vox-paper` | Fondo táctil papel / lienzo | `#f4efe2` | `#050a14` |
| `--vox-ink` | Tinta editorial / bordes duros | `#111318` | `#f4f1ea` |
| `--vox-hl-bg` | Resaltador cinético (`.vox-hl`) | `rgba(250, 204, 21, 0.85)` | `rgba(229, 193, 88, 0.24)` |
| `--vox-hl-ink` | Texto sobre resaltador | `#111318` | `#fde68a` |
| `--vox-tape-bg` | Etiqueta adhesiva (`.vox-stamp`) | `#fde047` | `rgba(229, 193, 88, 0.16)` |
| `--vox-shadow` | Sombra recortada sólida | `6px 6px 0px #111318` | `0 22px 54px rgba(0,0,0,0.62)` |
| `--vox-spring` | Curva elástica de recorte | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `--vox-ease-wipe` | Curva de barrido continuo | `cubic-bezier(0.16, 1, 0.3, 1)` | `cubic-bezier(0.16, 1, 0.3, 1)` |

## 2. Reglas de Rendimiento y Accesibilidad

- **GPU Compositing:** Usar únicamente `transform`, `opacity`, `clip-path` y `stroke-dashoffset` en animaciones activas.
- **Reduced Motion:** Respetar `@media (prefers-reduced-motion: reduce)` desactivando desplazamientos bruscos sin ocultar contenido.
- **Contraste WCAG AA (`>= 4.5:1`):** Todo texto dentro de `.vox-hl` y `.vox-stamp` debe mantener contraste alto tanto en modo claro como oscuro.
