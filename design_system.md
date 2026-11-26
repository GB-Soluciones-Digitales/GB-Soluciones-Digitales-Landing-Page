# Design system · GB Soluciones Digitales

Fuente de verdad del diseño. Los valores viven en `src/index.css` (variables CSS + `@theme` de Tailwind v4). Si cambiás un color, cambialo allá y actualizá este archivo.

## 1. Principios

- **Claro y directo.** Hablamos de problemas de negocio, no de tecnología. Voseo rioplatense ("contanos", "necesitás").
- **Mostrar trabajo real** antes que prometer: capturas de proyectos, no ilustraciones genéricas.
- **Accesible por defecto:** contraste AA, foco visible, alt descriptivos, zoom permitido, `prefers-reduced-motion` respetado.
- **Un solo acento.** El azul de marca lidera; el naranja se usa solo para la acción principal sobre fondo oscuro.

## 2. Color

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `brand` | `#4c87a4` | Color de marca. **Decorativo, íconos y texto grande** (títulos ≥ 24 px) | 3.96 sobre blanco: no usar para texto chico |
| `primary` | `#2f6683` | Botones, links, etiquetas, texto de acento | 6.27 sobre blanco ✅ AA |
| `deep` | `#1d4a63` | Hover de botones primarios, bloques de marca oscuros | 9.49 sobre blanco |
| `muted` (marca clara) | `#e5f2f0` | Fondos de sección alternos, chips, superficies suaves | — |
| `ink` | `#0f2733` | Texto principal; fondo fijo del hero y el footer (igual en modo claro y oscuro) | 15.46 sobre blanco |
| `muted-foreground` | `#4a6472` | Texto secundario | 6.26 sobre blanco ✅ |
| `border` | `#cfe3e0` | Bordes y divisores | — |
| `accent` | `#e07b39` | CTA principal **sobre fondo oscuro** (texto `ink` encima). No usarlo como texto sobre blanco (2.97) | `ink` sobre accent ≈ 6:1 |
| `destructive` | `#d12e2e` aprox. | Errores, cerrar | — |

Reglas:
- Texto sobre blanco o `muted`: `foreground`, `muted-foreground` o `primary`. Nunca `brand` en tamaño chico.
- Botón primario: fondo `primary`, texto blanco, hover `deep`.
- Botón sobre hero oscuro: fondo `accent`, texto `ink`.
- Secciones alternan `background` (blanco) y `muted` (`#e5f2f0`) para separar sin líneas.

### Modo oscuro
Se activa con la clase `.dark` en `<html>`: toggle del navbar o, si no hay elección guardada, la preferencia del sistema. Un script en `index.html` la aplica **antes de pintar** (evita el parpadeo en claro) y el `body` toma el fondo del tema.

Capas, de más oscura a más clara: `background` (`#09171e`) < `muted` (secciones alternas, `hsl(200 42% 10%)`) < `card` (`hsl(200 36% 15%)`). `primary` se aclara a `hsl(200 50% 66%)` para contrastar y `deep` (hover) aclara en vez de oscurecer. El hero y el footer invierten la lógica: `muted` + texto oscuro en claro, `ink` + texto claro en oscuro.

## 3. Tipografía

| Rol | Fuente | Pesos | Notas |
|---|---|---|---|
| Títulos (`font-heading`) | **Poppins** | 500, 600, 700 | Geométrica, amable, con carácter |
| Texto (`font-sans`) | **Inter** | 400, 500, 600 | Muy legible en párrafos y UI; contrasta bien con Poppins |

Escala (Tailwind):
- H1 hero: `text-4xl sm:text-5xl lg:text-6xl`, bold, `leading-tight`, `text-balance`.
- H2 de sección: `text-3xl sm:text-4xl`, bold.
- H3 de tarjeta: `text-lg` / `text-2xl` (casos), semibold.
- Párrafo de apoyo: `text-lg leading-relaxed`; cuerpo de tarjeta `text-sm leading-relaxed`.
- Etiqueta de sección ("eyebrow"): `text-sm font-semibold uppercase tracking-widest text-primary`.

Alternativas probadas con Poppins si algún día querés cambiar el texto: **DM Sans** (más redonda), **Source Sans 3** (más neutra). Evitar combinar Poppins con otra fuente geométrica de títulos.

## 4. Espaciado, forma y elevación

- Contenedor: `mx-auto max-w-6xl px-6`. Secciones: `py-24`.
- Radio base `0.75rem` (`rounded-lg`); tarjetas grandes `rounded-xl` / `rounded-2xl`; avatares y chips `rounded-full`.
- Bordes de 1 px `border-border`; sombras suaves (`shadow-sm`, `hover:shadow-lg`).
- Anclas: `scroll-margin-top: 4.5rem` para que el navbar fijo no tape los títulos.

## 5. Componentes

- **Navbar:** fijo, fondo `background/80` con blur, enlaces `muted-foreground`, botón "Contactanos" primario.
- **Hero:** modo claro: fondo `muted` (`#e5f2f0`) con texto `ink`; modo oscuro: fondo `ink` con texto claro. Trama de puntos en `brand`, H1 de un solo color (sin palabras resaltadas), CTA `accent` + secundario con borde del color del texto. Sin chips ni globos arriba del título.
- **Footer:** misma regla que el hero (`muted` + texto oscuro en claro, `ink` + texto claro en oscuro), con borde superior en modo claro.
- **Tarjeta de servicio:** borde, ícono en cuadro `muted` que se rellena con `primary` al hover, sube 4 px.
- **Caso destacado (proyectos):** tarjeta de dos columnas (galería + texto), alterna lados. Tag, título, resumen, lista con checks, botón.
- **Tarjeta compacta:** galería arriba, tag, título, resumen, link. Sin autoplay.
- **Galería:** escenario 16:10 donde la captura se ve **entera** (`object-contain`) sobre la misma imagen desenfocada, así las capturas de celular no se recortan ni quedan con bordes vacíos. Flechas, contador "3 / 15" y click para ampliar. Los casos destacados suman tira de miniaturas y autoplay cada 4,5 s (pausa con hover o con el botón; arranca pausado con `prefers-reduced-motion`). Las tarjetas compactas no tienen autoplay. Lazy loading.
- **Lightbox:** `role="dialog"`, Esc cierra, ←/→ navegan, devuelve el foco al abrirlo y cerrarlo.
- **Formulario:** `label` + `id` asociados, `autoComplete`, errores con `role="alert"`, confirmación con `role="status"`.

## 6. Movimiento

- Entradas: fade + 16–24 px, 0.4–0.5 s, una sola vez (`viewport once`).
- Hover: elevación de 4 px o cambio de color, nunca escalas grandes.
- Todo se desactiva con `prefers-reduced-motion`.

## 7. Contenido

- **Voseo siempre:** "contanos", "escribinos", "intentá", "necesitás".
- Títulos de un solo color: no resaltar las últimas palabras con otro color.
- Frases concretas (qué, para quién, dónde) en vez de promesas genéricas. Evitar: "soluciones reales", "impacto real", "sin vueltas", "hablan por sí solos".
- Ubicación visible: Paraná, Entre Ríos · trabajo remoto.
- No inventar números ni testimonios. Cuando haya resultados reales de clientes, sumarlos a cada caso.

## 8. Imágenes

- Formato **WebP**, ancho máximo 1600 px, calidad ~80 (origen: capturas PNG/JPEG).
- Cada imagen con `alt` que describa la pantalla (qué se ve), no "captura" ni "imagen".
- `loading="lazy"` y `decoding="async"` fuera del primer pantallazo.
- Imagen para compartir: `public/og-image.png` (1200×630, fondo `ink`, logo, nombre y lema).

## 9. SEO y compartir

- `<title>` y `description` con ubicación y servicio.
- Open Graph y Twitter Card en `index.html` (título, descripción, `og:image`, URL canónica `https://www.gbsolucionesdigitales.com.ar/`).
- Datos estructurados `ProfessionalService` (JSON-LD) con ciudad y provincia.
- Probar al compartir: <https://developers.facebook.com/tools/debug/> (WhatsApp usa el mismo caché).

## 10. Accesibilidad: checklist

- [x] Zoom permitido (sin `user-scalable=0`)
- [x] `<header>`, `<main id="contenido">`, `<footer>` en el nivel correcto + link "Ir al contenido"
- [x] Contraste AA en texto
- [x] `label` asociado a cada campo
- [x] Foco visible (`:focus-visible`)
- [x] Carrusel pausable
- [x] Íconos decorativos con `aria-hidden`
