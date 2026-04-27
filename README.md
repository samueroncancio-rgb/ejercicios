# 🎸 Rock Band Landing Page

## 📌 Descripción del Proyecto

Landing page oficial para una banda de rock. Diseño **responsive** (Mobile First) que se adapta perfectamente a dispositivos móviles, tablets y desktop. Incluye secciones de header con menú hamburguesa, hero con llamado a la acción, tabla de eventos, sección "About" con imagen y texto, galería multimedia de 8 fotos y footer con redes sociales.

---

## 🎯 Requisitos Cumplidos

| # | Requisito | Estado |
|---|-----------|--------|
| 1 | Header semántico con logo, navegación y Flexbox | ✅ |
| 2 | Hero section con impacto visual, CTA y tipografía audaz | ✅ |
| 3 | Tabla de eventos con Evento, Fecha, Lugar y Descripción | ✅ |
| 4 | Sección About con texto e imagen | ✅ |
| 5 | Sección multimedia con 8 fotos (4 columnas x 2 filas) + video | ✅ |
| 6 | Footer semántico con redes sociales | ✅ |
| 7 | Botón hamburguesa que oculta/muestra navegación en móvil | ✅ |
| 8 | Eventos: en móvil solo columnas Evento y Descripción | ✅ |
| 9 | About: título centrado arriba, imagen izquierda, texto derecha en móvil | ✅ |
| 10 | Multimedia: video desaparece en móvil, galería mantiene 4x2 | ✅ |

---

## 🗂️ Estructura de Archivos
# 🎸 Rock Band Landing Page

## 📌 Descripción del Proyecto

Landing page oficial para una banda de rock. Diseño **responsive** (Mobile First) que se adapta perfectamente a dispositivos móviles, tablets y desktop. Incluye secciones de header con menú hamburguesa, hero con llamado a la acción, tabla de eventos, sección "About" con imagen y texto, galería multimedia de 8 fotos y footer con redes sociales.

---

## 🎯 Requisitos Cumplidos

| # | Requisito | Estado |
|---|-----------|--------|
| 1 | Header semántico con logo, navegación y Flexbox | ✅ |
| 2 | Hero section con impacto visual, CTA y tipografía audaz | ✅ |
| 3 | Tabla de eventos con Evento, Fecha, Lugar y Descripción | ✅ |
| 4 | Sección About con texto e imagen | ✅ |
| 5 | Sección multimedia con 8 fotos (4 columnas x 2 filas) + video | ✅ |
| 6 | Footer semántico con redes sociales | ✅ |
| 7 | Botón hamburguesa que oculta/muestra navegación en móvil | ✅ |
| 8 | Eventos: en móvil solo columnas Evento y Descripción | ✅ |
| 9 | About: título centrado arriba, imagen izquierda, texto derecha en móvil | ✅ |
| 10 | Multimedia: video desaparece en móvil, galería mantiene 4x2 | ✅ |

---

## 🗂️ Estructura de Archivos
proyecto/
│
├── index.html # Estructura HTML completa
├── style.css # Estilos (Desktop + Responsive Móvil)
├── script.js # Funcionalidad del menú hamburguesa
└── README.md # Documentación del proyecto

---

## 📱 Comportamiento Responsive

### Desktop (≥ 768px)
- Navegación horizontal visible todo el tiempo
- Hero con título grande (5rem)
- Tabla de eventos con 4 columnas completas
- About: imagen y texto en horizontal
- Multimedia: 8 fotos (4x2) + video a la derecha

### Móvil (< 768px)
- **Header**: Menú hamburguesa. Navegación oculta, se despliega en columna al hacer click
- **Hero**: Título más pequeño (2.5rem), centrado
- **Eventos**: Solo se muestran las columnas **Evento** y **Descripción**. Fecha y Lugar desaparecen
- **About**: Título centrado arriba, imagen izquierda, texto derecha
- **Multimedia**: Video desaparece. Las 8 fotos se mantienen en **4 columnas x 2 filas**
- **Footer**: Espaciados ajustados

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| HTML5 | Estructura semántica del documento |
| CSS3 | Estilos, Flexbox, CSS Grid, Media Queries |
| JavaScript | Menú hamburguesa, smooth scroll, eventos de click |
| Font Awesome | Iconos de redes sociales |
| Google Fonts | Fuente 'Inter' para tipografía moderna |
| Unsplash | Imágenes de demostración (conciertos, multitud, etc.) |
| YouTube | Video incrustado de demostración |

---

## 🚀 Cómo Ejecutar el Proyecto

1. **Clonar o descargar** los 3 archivos en una misma carpeta:
   - `index.html`
   - `style.css`
   - `script.js`

2. **Abrir** el archivo `index.html` en tu navegador web.

3. **Opcional**: Usar Live Server en VS Code para recarga automática.

---

## 📂 Contenido de Cada Archivo

### index.html
```html
Estructura principal:
- Header (logo + botón hamburguesa + navegación)
- Hero (título, tagline, botón CTA)
- Events (tabla con eventos de la banda)
- About (texto + imagen)
- Multimedia (grid de 8 fotos + video)
- Footer (redes sociales + copyright)
- Variables CSS (colores, tipografía)
- Estilos base (reset, container)
- Header (Flexbox, hamburguesa)
- Hero (fondo, tipografía audaz, CTA)
- Events (tabla responsiva)
- About (Flexbox, imagen, texto)
- Multimedia (CSS Grid: 4 columnas para fotos, 2 columnas para grid principal)
- Footer (social icons)
- Media Queries para móvil (max-width: 767px)
  - Hamburguesa toggle
  - Ocultar columnas Date/Location en tabla
  - Título móvil en About
  - Ocultar video en Multimedia
  - Mantener galería 4x2
  
  
  Funcionalidades:
- Alternar menú hamburguesa (toggle class 'active')
- Cerrar menú al hacer click en un enlace
- Cerrar menú al hacer click fuera de él
- Smooth scroll al hacer click en los enlaces de navegación
- Alerta en botón CTA del Hero
