# DESIGN.md — Papá Toy Design System & Craft Guidelines

## 1. Filosofía de Diseño
Inspirado en la cultura urbana del street food, los puestos de antojos artesanales y la excelencia gráfica contemporánea de marcas con carácter propio. 
Alineado con los principios de **Taste** (anti-slop, composición con propósito, sin plantillas genéricas), **Emil Kowalski** (detalles invisibles, curvas bezier contundentes, microinteracciones táctiles, cero `ease-in` en UI) e **Impeccable** (modo Persuade de alto impacto, rigor tipográfico y verificación multi-dispositivo).

## 2. Paleta de Colores
```css
:root {
  /* Marca Primaria */
  --color-orange: #F4510B;
  --color-orange-hover: #D84204;
  --color-orange-light: #FF682B;
  --color-orange-soft: #FFF0E8;

  /* Fondos y Neutros Cálidos */
  --color-cream-bg: #FFF5E4;
  --color-cream-surface: #FEEBD0;
  --color-cream-card: #FBDEBE;
  --color-cream-border: #F3CCA6;

  /* Contraste y Superficies Oscuras */
  --color-navy: #101A30;
  --color-navy-card: #172442;
  --color-navy-light: #213259;

  /* Acentos y Destellos */
  --color-yellow: #FF9F1C;
  --color-gold: #FFAA00;
  --color-white: #FFFFFF;

  /* Texto */
  --color-text-main: #101A30;
  --color-text-muted: #66584E;
  --color-text-on-dark: #FFFFFF;
  --color-text-on-orange: #FFFFFF;
}
```

## 3. Tipografía
- **Display Headlines:** `'Lilita One', cursive` — Tipografía de bloque grueso, contundente y juguetona, con sabor callejero y máxima presencia editorial.
- **Script / Flow Accents:** `'Kalam', cursive` (peso 700) — Tipografía manuscrita fluida para elementos expresivos ("con todo el flow", "¿Quiénes somos?", "¿Listo para tu antojo?", destellos).
- **Body & UI:** `'Outfit', sans-serif` — Tipografía geométrica legible, moderna y limpia para párrafos, botones, insignias y navegación.

## 4. Spacing y Jerarquía Visual
- **Escala de bordes redondeados:**
  - Botones y pastillas (Pills): `9999px` (`rounded-full`)
  - Tarjetas de producto y contenedores: `24px` (`rounded-3xl`)
  - Badges e inputs: `12px` (`rounded-xl`)
- **Bordes orgánicos:** Divisores curvos / ondulados SVG que conectan orgánicamente la barra de beneficios y la sección "¿Quiénes somos?" con el resto de la página.

## 5. Sistema de Animaciones (Emil Kowalski Spec)
- **Curva Ease-Out Primaria:** `cubic-bezier(0.23, 1, 0.32, 1)` (respuesta inmediata, desaceleración natural).
- **Curva Suave In-Out:** `cubic-bezier(0.77, 0, 0.175, 1)` (para traslados suaves de elementos en pantalla).
- **Microinteracciones Táctiles:**
  - Botones `:active`: `transform: scale(0.97)` con duración `120ms`.
  - Tarjetas al hover: elevación sutil `transform: translateY(-4px)`, sombra expandida suave.
  - Imágenes al hover: `transform: scale(1.03)` con overflow escondido y `will-change: transform`.
  - Stagger de entrada: Entrada escalonada de elementos con delay de 80ms entre tarjetas.
- **Accesibilidad:** Respeto estricto a `@media (prefers-reduced-motion: reduce)` deshabilitando traslaciones continuas.
