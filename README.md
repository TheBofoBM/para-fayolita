# Una flor para Fayolita

Una carta con un poema original y una sorpresa: un lirio rosa dibujado y animado con SVG y CSS. El botón abre la flor y muestra la dedicatoria. Puede repetirse la animación.

Sitio estático sin dependencias, fuentes externas, seguimiento ni servicios de pago. Funciona en computadoras y celulares, permite usar el teclado y respeta la preferencia de movimiento reducido.

## Vista local

Ejecuta `npm run dev` y abre http://127.0.0.1:4173. También puedes abrir `index.html` directamente.

## GitHub Pages

1. Sube `index.html`, `styles.css`, `script.js` y `.nojekyll` a la raíz de un repositorio.
2. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama que contiene los archivos y **/ (root)**. Guarda.
3. GitHub mostrará la dirección publicada en esa misma sección.

Las rutas de los archivos son relativas y funcionan en repositorios publicados bajo una subruta de GitHub Pages. No requiere compilación.

## Personalizar

El poema y la dedicatoria están en `index.html`, los colores en `styles.css` y el comportamiento del botón en `script.js`.
