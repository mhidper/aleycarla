# Ale y Carla

Apps de estudio para Ale (1º ESO) y Carla (3º ESO). Cada app es una página HTML autónoma, sin dependencias ni instalación.

## Estructura

```
index.html            Web principal: elegir niña → asignatura → app
catalogo.js           Lista de niñas, asignaturas y apps (lo único que hay que editar)
ale/
  matematicas/
    tema1-repaso/     Repaso de Matemáticas (potencias, divisibilidad, fracciones, porcentajes, reglas de tres, problemas)
    fracciones/       Fracciones: dibujos para colorear, fracción de una cantidad y de una fracción, problemas de «lo que queda», operaciones
  ham/
    temas-1-2/        Historia del Arte y de la Música, temas 1 y 2 (Paleolítico, megalitismo, Edad Media, Barroco)
    tema2-animado/    Fichas animadas: megalitismo (arte, tema 2) y Barroco (música, tema 3), hechas con GSAP
    audiciones/       Audiciones de los temas 1 y 2. Los MP3 NO están en el repo: se cargan desde el dispositivo
    renacimiento/     Renacimiento musical (tema 2): esquema, fichas animadas, juegos y prueba (generada con la plantilla)
    primeras-civilizaciones/  Arte del tema 3: Mesopotamia y Egipto (generada con la plantilla)
  literatura/
    temas-1-2/        Taller de Literatura: géneros, narración, lírica, teatro y literatura griega
    animado/          Literatura animada: fichas paso a paso hechas con GSAP
    tema3/            Literaturas orientales: persa, egipcia, mesopotámica, china, india y hebrea
  ingles/
    verbos-irregulares/  Verbos Irregulares: de grow a send, con juegos y pronunciación
  geografia-historia/   (asignatura «Historia»)
    temas-1-2/        Expedición Historia: La Prehistoria y La Tierra y el Universo
    tema3/            Primeras civilizaciones: Mesopotamia, Egipto, fenicios, hebreos, Tartessos, celtas, iberos y colonizaciones
    tema3-animado/    Historia animada del Tema 3: fichas paso a paso hechas con GSAP
    mediterraneo-espana/  Mediterráneo y España: el esquema de Ale (fenicios, hebreos, Tartessos, celtas, iberos) con mapa, fichas animadas, juegos y prueba
  mapas-geografia/
    tema2/            Viaje por España: comunidades, provincias, pueblos y patrimonio (mapa del IGN vía es-atlas)
    temas-1-2/        Atlas de Geografía: conceptos geográficos y medio físico de España (temas 1 y 2)
    tema3/            El Relieve: estructura de la Tierra, tectónica, formas del relieve, agentes, continentes y sostenibilidad

  biologia/
    celulas/          Laboratorio de células: «Formados por células»
  fisica-quimica/
    materia-atomo/    Laboratorio de Física y Química: densidad, unidades, materia, átomo y tabla periódica
    animado/          Física y Química animada: ejemplos resueltos paso a paso con GSAP
    hidruros/         Los hidruros (Tema 3, Formulación): tres grupos, intercambio de valencias animado y las tres nomenclaturas
  proyectos/
    your-ideal-breakfast/  App «Your Ideal Breakfast» (compilada; el código fuente está en fuentes/)
carla/
fuentes/
  plantilla-fichas/        Plantilla de las apps con esquema, fichas animadas, juegos y prueba (ver su README)
  your-ideal-breakfast/    Código fuente React + Vite + Tailwind de esa app y guía para pasarla a Base44 (BASE44.md)
```

Para añadir una app:
1. Crear `<persona>/<asignatura>/<nombre-app>/index.html`.
2. Añadirla en `catalogo.js`, dentro de `apps` de esa asignatura (título, descripción y ruta).

Las asignaturas también se añaden, quitan o renombran en `catalogo.js`.

## Publicación

Con GitHub Pages activado (Settings → Pages → Deploy from a branch → `main`, carpeta `/ (root)`), la web queda en `https://mhidper.github.io/aleycarla/`.

## Apps con código fuente

Algunas apps no son un HTML suelto sino un proyecto React. Su código vive en `fuentes/<app>/` y al compilar se publica en la carpeta de la web:

```
cd fuentes/your-ideal-breakfast
npm install
npm run dev     # verla en local
npm run build   # regenera ale/proyectos/your-ideal-breakfast/
```

Después hay que hacer commit también de la carpeta compilada.
