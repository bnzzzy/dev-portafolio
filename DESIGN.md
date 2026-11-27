---
name: Ingeniería editorial
colors:
  surface: '#0a0f1c'
  surface-lowest: '#060a14'
  surface-low: '#0e1424'
  surface-container: '#121a2d'
  surface-high: '#1a2338'
  surface-highest: '#243049'
  on-surface: '#e5e9f0'
  on-surface-variant: '#9aa6b8'
  outline: '#7d8aa0'
  outline-variant: '#2c3852'
  primary: '#5b9dff'
  primary-hover: '#84b6ff'
  on-primary: '#041026'
  primary-tint: 'rgb(91 157 255 / 0.14)'
  error: '#ffb4ab'
  linkedin: '#0a66c2'
typography:
  display-hero:
    fontFamily: IBM Plex Sans
    fontSize: 32px / 44px (≥768) / 56px hero de inicio (≥1024)
    fontWeight: '700'
    letterSpacing: -0.02em a -0.03em
  headline-md:
    fontFamily: IBM Plex Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  title-sm:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: '600'
  body:
    fontFamily: IBM Plex Sans
    fontSize: 15px / 16px (≥768)
    lineHeight: 24px / 26px
  label:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: '500'
  meta:
    fontFamily: IBM Plex Sans
    fontSize: 12px
  code:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: '500'
  badge-label:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '600'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  lg: 0.75rem
  xl: 1rem
  full: 9999px
spacing:
  margin: 1rem (móvil) / 2rem (≥768)
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1.25rem
  space-xl: 2rem
---

> Fuente de verdad: los tokens viven en `frontend/src/styles.scss`. Este documento describe
> las reglas; si discrepan, manda el código y hay que actualizar este archivo.

## Tono

Dirección "Ingeniería editorial" (elegida el 2026-11-13 entre tres propuestas). Oscuro, sobrio y con tipografía grande. El inicio abre con una tesis respaldada por la experiencia ("Software que se usa en operación real.") y el contenido (experiencia, proyectos) lleva el peso. La metáfora de terminal solo aparece en el 404.

## Color

- Azul pizarra de `--surface` (#0a0f1c) a `--surface-highest` (#243049) (cambio del 2026-11-27, con referencias de portafolios de desarrollo: Brittany Chiang, Linear, Vercel). Fondo plano salvo la grilla tenue del hero.
- **Un solo acento: azul `--primary` (#5b9dff)**, con `--on-primary` (#041026) como texto encima (contraste 7:1; el acento sobre el fondo, 6.9:1).
- Para translúcidos se usan `--primary-rgb` y `--surface-rgb`: `rgb(var(--primary-rgb) / 0.25)`. No escribir colores sueltos en los componentes. Se usa para la acción principal, los enlaces, el foco, el estado "abierto", el "activo" de la navegación y la palabra destacada del titular (`.accent`).
- `--primary-tint` es el fondo suave del acento (pestaña activa, etiquetas de estado, filtros activos).
- Los chips de tecnología son neutros (superficie y borde gris): el acento queda reservado para lo accionable y lo positivo.
- `--secondary` y `--tertiary` existen solo como alias de `--primary` por compatibilidad; no introducir otros acentos.
- El logo usa el acento: degradado azul #9CC3FF → #3B7BF0 (antes violeta).

## Tipografía

- IBM Plex Sans para todo el texto; IBM Plex Mono solo para datos técnicos (nombres de repos, tags de tecnologías, métricas, código).
- Cuerpo mínimo 15px en móvil y 16px en escritorio; ningún texto de interfaz bajo 12px.
- Sin eyebrows ni kickers sobre los títulos. Los títulos de sección del inicio van numerados (`.section-title` + `.section-num`: "01 Experiencia" con el índice en mono y una línea hasta el borde).
- `text-wrap: balance` en títulos y `pretty` en párrafos.

## Elevación y forma

- Una sola forma de elevación: borde de 1px (`--surface-high` / `--surface-highest`). En hover, el borde se aclara; los enlaces-tarjeta usan `--shadow-raised` (sombra real con desplazamiento).
- Sin halos de color (`glow`). Únicos fondos decorativos: la grilla técnica del hero (48 px, 7 % de opacidad, desvanecida) y la línea de acento de 2 px sobre el bloque de contacto.
- Radios: 0.75rem en tarjetas, 1rem en bloques grandes (CTA, formulario), pill solo en controles pequeños (filtros, estado).

## Navegación

- Escritorio: header fijo con Inicio, Proyectos y Contacto. Móvil: barra inferior fija; el header no es fijo.
- "Activo" en el acento: en escritorio, subrayado turquesa de 2px y peso 600; en la barra inferior, píldora `--primary-tint` tras el ícono relleno (`FILL 1`).
- /repositorios no está en el menú mientras haya menos de 3 repos públicos; se enlaza desde Inicio y Proyectos.
- "Saltar al contenido" mueve el foco por código: con `<base href="/">` un enlace `#ancla` navegaría al inicio. Ninguna página usa enlaces `#ancla` por la misma razón.

## Estructura del inicio

1. Hero (sin titular de tesis, quitado el 2026-11-27): estado de disponibilidad en píldora, nombre como `<h1>`, rol en el acento, bio, acciones y perfiles. Cierra con la franja de datos (`facts`): puestos, certificaciones, tecnologías y año de titulación, todos contados desde `site.config.ts`.
   Debajo, el banner de stack (`app-stack-banner`, datos en `SITE.stackBanner`, íconos de Simple Icons en `public/icons/stack/`): cinta en loop, en un solo tono que pasa al acento en hover; se pausa con el mouse y queda quieta en varias filas con `prefers-reduced-motion`.
2. Experiencia: línea de tiempo en orden cronológico (fecha a la izquierda, tarjeta a la derecha). El puesto marcado `featured` lleva el hito relleno y un recuadro "Logro destacado" con `headline` y `outcome`.
3. Proyectos: con un solo destacado se muestra a ancho completo; con varios, grilla de 2 columnas. Filtros solo con 4 o más proyectos.
4. Perfil: una sola sección con pestañas accesibles (patrón ARIA tabs, flechas/Inicio/Fin): Stack (agrupado por área), Competencias (cada una con su respaldo del CV) y Formación. Mantiene el inicio corto en móvil.
5. Código reciente en GitHub: solo con `SITE.minRepos` (3) o más repos públicos; la misma regla decide si /repositorios vuelve al menú.
6. CTA de contacto con email visible y botón de copiar.

## Componentes

- **Botones:** radio `--radius` (0.5rem), mínimo 44px de alto. El header de escritorio lleva "Contactar" como botón primario. Primario relleno `--primary`; ghost con superficie un tono más claro que su contenedor.
- **Tarjeta de proyecto:** estructura fija para todas: portada 16:9 (captura real o, sin imagen, una portada tipográfica con la inicial y el stack sobre la grilla; nunca una ilustración inventada), etiqueta de estado sobre la portada, título, resumen recortado a 3 líneas, tags y un pie con "Ver caso" y botones de ícono para demo y código. Toda la tarjeta enlaza al caso (enlace estirado del título); las métricas viven en el detalle.
- **Grillas de proyectos:** `align-items: stretch`, 3 columnas en escritorio: tarjetas de la misma altura por fila.
- **Experiencia:** la línea en negrita (`outcome`) es solo para resultados reales; la tecnología va en el resumen.
- **Detalle de proyecto:** sin imagen, texto a la izquierda y ficha (métricas y acciones) a la derecha. Termina con "Siguiente proyecto" y un bloque de contacto.
- **Tarjeta de repo:** toda la tarjeta es un enlace; estrellas y forks se ocultan cuando son 0, y la descripción cuando no existe.
- **Formularios:** etiquetas visibles, `aria-invalid` y `aria-describedby` en errores, contador de caracteres y una región `aria-live` siempre montada.

## Accesibilidad

- Íconos de Material Symbols siempre con `aria-hidden="true"` (si no, el lector de pantalla lee el nombre de la ligadura).
- Enlaces externos anuncian "(abre en una pestaña nueva)" con `.sr-only`.
- Enlace "Saltar al contenido" al inicio de la página.
- Títulos de pestaña con `SiteTitleStrategy`: "Página · Benjamín López".
- Foco: al cambiar de página va al `<h1>` de la vista nueva; al enviar un formulario inválido, al primer campo con error; las acciones que hacen scroll también mueven el foco.
- Imágenes de proyecto con `imageAlt` descriptivo (los diagramas describen el flujo completo).
- Movimiento: una sola entrada escalonada del hero (opacidad, 10px y desenfoque, 0.7 s, ease-out exponencial) y el punto de estado que pulsa. `prefers-reduced-motion` desactiva ambas.
