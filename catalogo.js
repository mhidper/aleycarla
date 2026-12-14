/*
  Catálogo de la web. Para añadir una app:
  1. Crea la carpeta  <persona>/<asignatura>/<nombre-app>/index.html
  2. Añádela aquí en la lista "apps" de esa asignatura.
  "tono" es el color de la tapa del cuaderno (0-360).
*/
window.CATALOGO = {
  ale: {
    nombre: 'Ale', curso: '1º ESO',
    asignaturas: [
      {
        id: 'matematicas', nombre: 'Matemáticas', tono: 215, apps: [
          { titulo: 'Repaso de Matemáticas', descripcion: 'Potencias, divisibilidad, m.c.d. y m.c.m., fracciones, porcentajes, reglas de tres y problemas', ruta: 'ale/matematicas/tema1-repaso/' },
          { titulo: 'Fracciones', descripcion: 'Ver fracciones en dibujos (y colorearlas), fracción de una cantidad, fracción de una fracción, problemas de «lo que queda» y operaciones. Soluciones dibujadas paso a paso y prueba mixta', ruta: 'ale/matematicas/fracciones/' }
        ]
      },
      {
        id: 'ham', nombre: 'Historia del Arte y de la Música', tono: 300, apps: [
          { titulo: 'Arte y Música: Temas 1 a 3', descripcion: 'Arte del Paleolítico (T1) y megalitismo (T2); música de la Edad Media (T1) y del Barroco (T3). Fichas ilustradas, preguntas y prueba', ruta: 'ale/ham/temas-1-2/' },
          { titulo: 'Fichas animadas: Megalitismo y Barroco', descripcion: 'Megalitismo (arte, T2) y Barroco musical (T3) paso a paso, con animaciones y preguntas al final de cada ficha', ruta: 'ale/ham/tema2-animado/' },
          { titulo: 'Audiciones de Música', descripcion: 'Las audiciones de los temas 1, 2 y 3 (Edad Media, Renacimiento y Barroco): fichas, juego de reconocer fragmentos y prueba', ruta: 'ale/ham/audiciones/' },
          { titulo: 'Renacimiento musical (Tema 2)', descripcion: 'Los albores del siglo XV, el Renacimiento pleno, música religiosa, profana e instrumental, la danza y los compositores españoles (Encina, Flecha, Cetina, Cabezón, Mudarra, Narváez y Victoria). Esquema, 9 fichas animadas, 4 juegos y prueba', ruta: 'ale/ham/renacimiento/' },
          { titulo: 'Primeras civilizaciones: arte (Tema 3)', descripcion: 'Mesopotamia y Egipto: el arco, el zigurat de Ur, la Puerta de Ishtar, Gudea y Hammurabi, mastabas, pirámides e hipogeos, Abu Simbel, el canon y Nefertiti, y la pintura. Mapa, 8 fichas animadas, 4 juegos y prueba', ruta: 'ale/ham/primeras-civilizaciones/' }
        ]
      },
      { id: 'lengua', nombre: 'Lengua', tono: 0, apps: [] },
      {
        id: 'literatura', nombre: 'Literatura', tono: 320, apps: [
          { titulo: 'Taller de Literatura: Temas 1 y 2', descripcion: 'Géneros literarios, narración, poesía y teatro; Homero, Esopo, la tragedia griega y Jenofonte. Fichas resumidas, 6 juegos y prueba', ruta: 'ale/literatura/temas-1-2/' },
          { titulo: 'Literatura animada', descripcion: 'Once fichas animadas paso a paso: géneros, narrador, fábula, poesía, la Ilíada y la Odisea, el teatro y la tragedia griega', ruta: 'ale/literatura/animado/' },
          { titulo: 'Literaturas orientales: Tema 3', descripcion: 'Persa, egipcia, mesopotámica, china, india y hebrea. Mapa interactivo, Piedra Rosetta, Gilgamesh, la Biblia. 6 fichas, 4 juegos y prueba', ruta: 'ale/literatura/tema3/' }
        ]
      },
      {
        id: 'ingles', nombre: 'Inglés', tono: 265, apps: [
          { titulo: 'Verbos Irregulares', descripcion: 'De grow a send: infinitive, past simple y past participle con significado y pronunciación. Fichas, 7 juegos y prueba', ruta: 'ale/ingles/verbos-irregulares/' }
        ]
      },
      {
        id: 'geografia-historia', nombre: 'Historia', tono: 30, apps: [
          { titulo: 'Expedición Historia: Temas 1 y 2', descripcion: 'La Prehistoria y La Tierra y el Universo: estaciones con estrellas, juegos, tarjetas y prueba', ruta: 'ale/geografia-historia/temas-1-2/' },
          { titulo: 'Primeras civilizaciones: Tema 3', descripcion: 'Mesopotamia, Egipto, fenicios, hebreos, Tartessos, celtas, iberos, colonizaciones y personajes. 11 fichas con conceptos y reto, 7 juegos y prueba', ruta: 'ale/geografia-historia/tema3/' },
          { titulo: 'Historia animada: Tema 3', descripcion: 'Fichas animadas paso a paso: el Creciente Fértil, la ciudad-estado, la escritura, el Nilo, las momias, el alfabeto fenicio, Tartessos, celtas e iberos, las colonizaciones y 14 biografías y leyendas, con preguntas al final', ruta: 'ale/geografia-historia/tema3-animado/' },
          { titulo: 'Mediterráneo y España', descripcion: 'El esquema de Ale: fenicios, hebreos, Tartessos, celtas e iberos. Mapa interactivo, 5 fichas animadas, 4 juegos (¿de quién es?, factoría o colonia, castro u oppidum, ordena a los hebreos, mapa) y prueba de 15 preguntas', ruta: 'ale/geografia-historia/mediterraneo-espana/' }
        ]
      },
      {
        id: 'mapas-geografia', nombre: 'Mapas y Geografía', tono: 175, apps: [
          { titulo: 'Viaje por España: Tema 2', descripcion: 'Las 17 comunidades con sus provincias, pueblos, ríos, monumentos y personajes en un mapa interactivo, con juegos, prueba y pasaporte de 18 sellos', ruta: 'ale/mapas-geografia/tema2/' },
          { titulo: 'Atlas de Geografía: Temas 1 y 2', descripcion: 'Coordenadas, proyecciones y escalas; relieve, ríos, costas, climas y paisajes de España. Fichas con mapa físico, 8 juegos y prueba', ruta: 'ale/mapas-geografia/temas-1-2/' },
          { titulo: 'El Relieve: Tema 3', descripcion: 'Estructura de la Tierra, tectónica de placas, formas del relieve, agentes internos y externos, continentes, océanos y sostenibilidad. 6 fichas con dibujos, 4 juegos y prueba', ruta: 'ale/mapas-geografia/tema3/' },

        ]
      },
      {
        id: 'biologia', nombre: 'Biología y Geología', tono: 140, apps: [
          { titulo: 'Laboratorio de células', descripcion: 'Formados por células: el microscopio, partes de la célula, procariotas y eucariotas, célula animal y vegetal y tejidos. Fichas, 8 juegos y prueba', ruta: 'ale/biologia/celulas/' }
        ]
      },
      {
        id: 'fisica-quimica', nombre: 'Física y Química', tono: 330, apps: [
          { titulo: 'Laboratorio de Física y Química', descripcion: 'Densidad, cambio de unidades, clasificación de la materia, el átomo (Z y A) y la tabla periódica. Fichas, 7 juegos y prueba', ruta: 'ale/fisica-quimica/materia-atomo/' },
          { titulo: 'Física y Química animada', descripcion: 'Diez ejemplos resueltos paso a paso: medir una densidad, el triángulo, corcho y hierro, factores de conversión, mezclas, elementos y compuestos, el átomo, Z y A y la tabla', ruta: 'ale/fisica-quimica/animado/' },
          { titulo: 'Los hidruros', descripcion: 'Tema 3 · Formulación: los tres grupos de hidruros, el intercambio de valencias animado y los tres nombres (estequiométrica, nº de oxidación y nº de carga). 5 fichas con ejemplos que se mueven, 6 juegos y prueba', ruta: 'ale/fisica-quimica/hidruros/' }
        ]
      },
      { id: 'aleman', nombre: 'Alemán', tono: 190, apps: [] },
      {
        id: 'proyectos', nombre: 'Proyectos', tono: 28, apps: [
          { titulo: 'Your Ideal Breakfast', descripcion: 'Nuestra app de desayunos: el desayuno ideal de cada día según la estación y los festivos, recetas paso a paso, plan semanal con lista de la compra en PDF y registro de alergias. En español e inglés', ruta: 'ale/proyectos/your-ideal-breakfast/' }
        ]
      }
    ]
  },
  carla: {
    nombre: 'Carla', curso: '3º ESO',
    asignaturas: [
      { id: 'matematicas', nombre: 'Matemáticas', tono: 215, apps: [] },
      { id: 'lengua', nombre: 'Lengua y Literatura', tono: 0, apps: [] },
      { id: 'ingles', nombre: 'Inglés', tono: 265, apps: [] },
      { id: 'geografia-historia', nombre: 'Geografía e Historia', tono: 30, apps: [] },
      { id: 'biologia', nombre: 'Biología y Geología', tono: 140, apps: [] },
      { id: 'fisica-quimica', nombre: 'Física y Química', tono: 330, apps: [] },
      { id: 'tecnologia', nombre: 'Tecnología y Digitalización', tono: 50, apps: [] },
      { id: 'frances', nombre: 'Francés', tono: 190, apps: [] }
    ]
  }
};
