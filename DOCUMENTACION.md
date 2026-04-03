# Documentación: IHB Virtual Assistant (Versión Vanilla)

Esta versión ha sido simplificada para eliminar dependencias modernas innecesarias como React, Vite o Tailwind. El sitio ahora funciona directamente desde archivos **HTML, CSS y JS puro**.

## 🏗️ Estructura del Proyecto

- **`/index.html`**: Archivo principal (Página de Inicio).
- **`/servicios.html`**: Página de detalle de servicios (Completada).
- **`/como-trabajo.html`**: Página sobre el proceso y metodología (Completada).
- **`/testimonios.html`**: Página de testimonios y prueba social (Completada).
- **`/css/style.css`**: Contiene todo el diseño, colores y tipografía.
- **`/js/script.js`**: Contiene pequeñas animaciones de entrada y efectos visuales.
- **`/assets/`**: Carpeta para guardar tus imágenes, logo y otros archivos.

## 🎨 Cómo editar el diseño (Colores y Fuentes)

Entra en `css/style.css`. Verás una sección llamada `:root`. Allí puedes cambiar las variables:
```css
:root {
  --color-bg: #F9F8F6;      /* Color de fondo (Crema suave) */
  --color-primary: #1B3D2F; /* Verde Bosque Profundo (Autoridad) */
  --color-accent: #F27D26;  /* Naranja Distintivo (Acción) */
  --color-dark: #1B3D2F;    /* Color para textos oscuros y botones */
}
```
Cualquier cambio que hagas aquí se reflejará instantáneamente en toda la web.

## 📝 Cómo editar el contenido (Textos)

Simplemente abre el archivo `.html` correspondiente y busca el texto que quieres cambiar. 

> [!IMPORTANT]
> **Nota sobre el Header y Footer:** Para mantener la web sin servidores complejos, el menú de navegación y el pie de página están escritos en cada archivo `.html`. Si decides añadir una nueva sección al menú, deberás copiar/pegar ese cambio en los otros archivos HTML.

## 🚀 Cómo ver el sitio

No necesitas ejecutar ningún comando de terminal ni complejos entornos de servidor.
1. Ve a la carpeta raíz del proyecto (`paginaWeb/`).
2. Haz **doble clic** en `index.html`.
3. Navega por las diferentes secciones usando el menú superior.

## 🛠️ Tecnologías Utilizadas (Simplicidad al 100%)

1. **HTML5:** Estructura semántica.
2. **CSS3:** Flexbox y Grid para el diseño responsivo.
3. **Vanilla JS:** Animaciones con `IntersectionObserver` (sin librerías externas).
4. **Lucide Icons:** Utilizamos un script externo mínimo para cargar iconos elegantes sin pesar en tu servidor.
