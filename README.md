# 🍟 Papá Toy — Landing Page Premium

Sitio web oficial de **Papá Toy: Papas Preparadas con Todo el Flow**.
Diseñado y desarrollado siguiendo los más altos estándares de dirección artística, craft frontend y microinteracciones (principios de **Taste**, **Emil Kowalski** e **Impeccable**).

![Papá Toy Preview](assets/hero-mascot-bowl-hd.png)

---

## 🚀 Características Principales

- **Identidad Fiel a la Marca:**
  - Colores oficiales: Naranja Intenso (`#F4510B`), Crema Cálido (`#FFF5E4`), Azul Marino Midnight (`#101A30`), Crema de Tarjetas (`#FBDEBE`) y Acentos Dorados (`#FFAA00`).
  - Mascota oficial con gorra "P" y actitud urbana integrada a lo largo de toda la experiencia.
  - Tipografías complementarias: *Lilita One* (titulares contundentes), *Kalam* (acento manuscrito con flow) y *Outfit* (cuerpo y UI moderna).
- **Hero de Alto Impacto:**
  - Composición asimétrica con el tazón gigante de papas preparadas con queso derretido, toppings y branding.
  - Títulos con personalidad editorial y doodles ilustrados.
  - Social proof flotante y accesos directos de conversión.
- **Barra de Beneficios:**
  - Banda azul marino con divisores curvos orgánicos y 4 pilares: *Ingredientes de calidad*, *Sabor único*, *Hecho con pasión* y *Servicio rápido*.
- **Catálogo de Menú Interactivo:**
  - Tarjetas de producto de alta fidelidad con fotografías reales en bandejas de la marca.
  - Filtros instantáneos por categoría (Todas, Clásicas, Especialidades).
  - Efectos táctiles: elevación suave al hover (`translateY(-4px)`), zoom sutil de imagen (`1.04x`) y feedback al presionar (`scale(0.96)`).
- **Configurador de Pedidos para WhatsApp:**
  - Modal interactivo tipo bottom-sheet / drawer para personalizar cualquier producto: selección de tamaño (Chica, Mediana, Grande), toppings adicionales con cálculo de precio en tiempo real, notas/instrucciones especiales y contador de cantidad.
  - Generador de enlace directo con mensaje preformateado para WhatsApp Business.
- **Sección "¿Quiénes somos?":**
  - Fondo azul marino con ondas orgánicas, mascota en uniforme con pulgar arriba y cajita de papas, historia de marca y logotipo emblemático con corona doodle.
- **Reseñas Verificadas de Clientes:**
  - Tarjetas de testimonios con avatares reales, puntuación de 5 estrellas, citas auténticas e insignia de Google Reviews (4.9 / 5.0).
- **CTA Final de Alta Conversión:**
  - Sección naranja vibrante con marca de agua de la mascota, vaso de papas to-go y botón directo de llamada a la acción.
- **Footer Completo:**
  - Enlaces a redes sociales (TikTok, Instagram, Facebook), insignia de ubicación y créditos.
- **Responsive Design Impecable:**
  - Optimizado y verificado meticulosamente en Desktop (1440px), Laptop (1024px), Tablet (768px) y Mobile (390px).
  - Menú hamburguesa responsivo con drawer difuminado (backdrop blur).
  - Soporte estricto para `prefers-reduced-motion`.

---

## 🛠️ Tecnologías y Arquitectura

- **HTML5 Semántico:** Estructura modular, limpia y accesible (WCAG 2.1 AA).
- **Tailwind CSS (v3 CDN):** Configuración de tokens de diseño personalizados y utilidades atómicas.
- **CSS3 Personalizado (`styles/style.css`):**
  - Curvas de aceleración personalizadas de Emil Kowalski (`--ease-out`, `--ease-in-out`, `--ease-spring`, `--ease-drawer`).
  - Microinteracciones táctiles para botones y tarjetas.
  - Divisores ondulados orgánicos SVG.
  - Animaciones de flotación sutiles (`animate-float`, `animate-pulse-subtle`).
- **JavaScript Vanilla Modular (`scripts/app.js`):**
  - Objeto de configuración centralizado (`CONFIG`).
  - Controlador de navbar y menú móvil.
  - Motor de filtrado de productos.
  - Lógica reactiva de cálculo de precios del modal de pedidos.
  - Generador de mensajes con codificación URI para WhatsApp.
  - Sistema de notificaciones toast Sonner-style.

---

## ⚙️ Configuración del Número de WhatsApp

Para actualizar el número de teléfono donde se recibirán los pedidos, simplemente abre `scripts/app.js` y modifica el valor en la constante `CONFIG`:

```javascript
const CONFIG = {
  // Código de país + número telefónico (ejemplo para México: 521 + 10 dígitos)
  whatsappNumber: '521XXXXXXXXXX',
  currency: 'MXN',
  storeName: 'Papá Toy',
  ...
};
```

---

## 📦 Estructura del Proyecto

```
Papas Toy’s/
├── images/
│   └── Hero.jpeg                         # Arte oficial del Hero en ultra alta resolución (2752x1536)
├── assets/
│   ├── logo.png                          # Logotipo oficial recortado y limpio
│   ├── crown.png                         # Corona doodle del logotipo
│   ├── hero-mascot-bowl-hd.png           # Composición hero mascota + tazón de papas
│   ├── cta-fries.png                     # Vaso de papas para CTA
│   ├── mascot/
│   │   ├── mascot-about-transparent.png  # Mascota con cajita y uniforme
│   │   └── cta-mascot-watermark.png      # Marca de agua de la mascota
│   ├── products/
│   │   ├── papas-clasicas.png            # Foto producto 1
│   │   ├── papas-salchicha.png           # Foto producto 2
│   │   ├── papas-cheetos.png             # Foto producto 3
│   │   └── papas-especiales.png          # Foto producto 4
│   └── reviews/
│       ├── ana-martinez.jpg              # Avatar cliente 1
│       ├── diego-ramirez.jpg             # Avatar cliente 2
│       └── valeria-torres.jpg            # Avatar cliente 3
├── styles/
│   └── style.css                         # Estilos base, tokens y animaciones
├── scripts/
│   └── app.js                            # Lógica interactiva y constructor WhatsApp
├── index.html                            # Landing page completa
├── DESIGN.md                             # Guía de diseño, tokens y motion spec
├── PRODUCT.md                            # Definición de producto y audiencia
└── README.md                             # Documentación general
```

---

## 🚀 Cómo Visualizar el Proyecto

Puedes abrir directamente el archivo `index.html` en cualquier navegador web moderno (Google Chrome, Microsoft Edge, Safari, Firefox), o servirlo localmente mediante cualquier servidor estático:

```bash
# Con Python
python -m http.server 8080

# Con Node / npx
npx serve .
```

---
© 2026 Papá Toy. Todos los derechos reservados. *Con todo el flow.*
