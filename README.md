# Hannia — Taller de crochet

Sitio web multipágina para **Hannia**, artista de crochet. Estética rosa inmersiva
inspirada en estudios de diseño (lusion.co), construido con animación GSAP avanzada.

**Stack:** Vite + React + React Router + GSAP 3.15 (SplitText · DrawSVG · Draggable · Inertia · ScrollTrigger) + Lenis (scroll suave).

---

## Cómo verlo

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:5173
```

## Publicarlo

```bash
npm run build   # genera dist/
```
Sube `dist/` a Netlify o Vercel (ya incluye `public/_redirects` para que las rutas funcionen).

---

## Páginas

| Ruta | Página |
|------|--------|
| `/` | Inicio — hero, scroll horizontal fijado, piezas destacadas |
| `/catalogo` | Catálogo filtrable por tipo |
| `/galeria` | Galería arrastrable con inercia |
| `/taller` | Sobre Hannia + proceso |
| `/contacto` | Formulario que abre WhatsApp + redes |

## Animaciones GSAP (las "firma")

- Preloader cinematográfico con contador
- Cursor personalizado que reacciona a cada elemento (`data-cursor`)
- Transiciones de página con cortinas rosas
- Hilo de estambre que se dibuja con el scroll (DrawSVG)
- Scroll horizontal fijado + marquee que se deforma con la velocidad
- Galería arrastrable con inercia (Draggable + Inertia)
- Reveals con SplitText y clip-path, botones magnéticos, parallax

## Estructura

```
src/
  main.jsx                 entrada (BrowserRouter)
  App.jsx                  layout + rutas + transiciones + Lenis
  lib/
    gsap.js                registro de plugins GSAP
    transition.jsx         contexto de transición + <TLink>
  hooks/useLenis.js        scroll suave
  data/site.js             TODO el contenido editable (textos, fotos, WhatsApp)
  styles/                  tokens.css · base.css · pages.css
  components/              Nav · Footer · Cursor · Preloader · ScrollThread ·
                           Marquee · Magnetic · SplitReveal · Figure · icons
  pages/                   Home · Catalogo · Galeria · Taller · Contacto
```

## Personalizar

- **Todo el contenido** (textos, precios, fotos, número de WhatsApp, redes): `src/data/site.js`.
- **Tus fotos reales:** ponlas en `public/fotos/` y cambia `px(...)` por `/fotos/foto.jpg`.
- **WhatsApp:** reemplaza `5210000000000` en `src/data/site.js`.
- **Colores y tipografía:** `src/styles/tokens.css`.

Las fotos actuales son de muestra (Pexels), como marcador hasta que subas las tuyas.
