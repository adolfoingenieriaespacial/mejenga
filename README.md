# MEJENGA

Fútbol de recreativa con diez equipos inventados de Costa Rica y 48 selecciones: escogés equipo, jugás con los dos pulgares y vas por la copa, o por el Mundial.

**Jugar: https://adolfoingenieriaespacial.github.io/mejenga/**

Es gratis y se juega en el navegador, en el teléfono o en la computadora. Tiene copa, torneo, Mundial y partidos amistosos, con cinco niveles de dificultad, y doce partidos por rescatar: duran un minuto, o poco más, y empiezan casi perdidos. El avance se guarda en el aparato de cada quien; no hay cuentas ni servidor.

Cada equipo juega a su manera: uno sale a apretar arriba, otro espera y contragolpea, otro centra todo lo que puede. Una línea antes del partido dice qué esperar. El suyo lo para cada quien en una de seis formaciones, antes del partido o en la pausa.

En el Mundial, primero hay que clasificar: ocho selecciones por zona, todas contra todas, y las cuatro primeras van. Después son 24 en seis grupos, pasan las dos primeras y los cuatro mejores terceros, y de ahí en adelante quien pierde se va. Hasta la copa hay catorce partidos, o siete si se empieza en el Mundial.

Los nombres de los clubes y de todos los jugadores son inventados; los de los países, no. Los uniformes, los escudos y los estadios están dibujados para el juego, inspirados en lugares de Costa Rica, y el juego no tiene relación con ningún club, selección, jugador, liga ni federación. Cada quien puede cambiar los nombres de los equipos, los estadios y los jugadores en Opciones, y solo cambian en su aparato.

El número de versión se ve en la portada.

## Para quien quiera tocar el código

`index.html` es el juego completo y lo que se publica. No se edita a mano: lo arma `python3 src/build.py` con `nombres.js` y los archivos de `src/` y de `estadios/`. Lo que se sube a la rama `main` queda en línea en cerca de un minuto.

- `nombres.js`: cómo se llaman el juego, los equipos, los estadios y los jugadores, también los de las selecciones. Están todos aquí y en ningún otro lado: con otro `nombres.js`, el mismo juego lleva otros nombres. Los de los países están en `src/nations.js`.
- `estadios/`: un archivo por estadio, solo con datos. Agregar uno es agregar un archivo, sin tocar nada más: ver [estadios/LEEME.md](estadios/LEEME.md).
- `src/`: el juego por partes. El número de versión es la línea `const VERSION` de `core.js`. Los partidos por rescatar están en `rescues.js`, solo con datos: agregar uno es agregar una línea.
- `src/teams.js`: los uniformes y cómo juega cada equipo. `form` es su formación; `plays`, lo que hace más o menos que los demás, y `how`, la línea que lo avisa. Las formaciones están en `FORMS`, en `core.js`.
- `src/nations.js`: las 48 selecciones. Una línea para cada una: sus colores, lo que puede, sus dos cualidades, su formación, su manera de jugar, su tierra y su bandera, que se dibuja con ese texto. Cambiar una es cambiar su línea.
- `src/world.js`: la clasificatoria, el sorteo y el Mundial.
- `manifest.webmanifest` y los cuatro `icono-*.png`: lo que pide un teléfono para instalar el juego, con su nombre y su ícono. Instalado o no, al abrirlo y al volver a él pregunta cuál versión está en línea y arranca con esa (`newest`, en `ui.js`); si hay un partido a medias, espera.
- `figuras/`: el futbolista en tres dimensiones del que salen los 840 cuadros, contando los del público, con la posición del pie de apoyo en cada paso y la de la bola en cada dibujo del portero que la toca. Un cuadro tiene cuatro celdas por unidad de la vista, una por cada punto de la pantalla del juego. Dentro de esa carpeta, `gcc -O3 -march=native -ffast-math -fopenmp figura.c -o figura -lm` lo compila y `python3 pack.py` escribe `src/sprites.js` en una media hora con dos núcleos; con `CACHE=archivo` guarda lo que lleva y sigue donde iba.
- `src/drawings.js`: cómo se comprimen y se abren esos cuadros. Cada uno va por aparte y se abre cuando hace falta; `figuras/empaca.js` usa el mismo archivo para escribirlos, así que los dos lados nunca se separan.
- `pruebas/`: el juego se prueba solo, con Playwright (`npm install playwright`).

| Prueba | Qué revisa |
|---|---|
| `node pruebas/e2e.js` | Todo el juego a punta de toques, en ocho tamaños de pantalla |
| `node pruebas/rules.js` | Sesenta partidos en busca de reglas rotas |
| `node pruebas/soak.js` | Partidos sin parar, por si algo se traba |
| `node pruebas/bots.js` | La dificultad y cómo caen los goles, con jugadores simulados: contra todos, contra un rival, con una formación o en un Mundial completo |
| `node pruebas/estilos.js` | Las seis formaciones y la manera de jugar de cada equipo: que los once estén donde deben, que cada rival haga lo que su línea anuncia, y que la formación escogida se respete y se recuerde |
| `node pruebas/empates.js` | Los empates: qué partidos se definen, el tiempo extra y los penales |
| `node pruebas/jugabilidad.js` | Las jugadas de primera, el número en el borde, los cinco niveles y que lo guardado con versiones anteriores siga abriendo |
| `node pruebas/jugadas.js` | El botón «Cambiar», los cuatro remates en el aire, el momento de peligro, la estrella, el penal a media jugada, los goles contados, que el público solo se ponga de pie con un gol de los suyos y que el gol se vea sin nada encima |
| `node pruebas/recursos.js` | Lo que se puede hacer con la bola además de dar un toque: la fuerza, la comba y el globo; el pase al espacio y la pared; los tres amagues, y que al rival que viene a quitarla se le vea venir. También que quien solo da toques encuentre el juego de siempre |
| `node pruebas/barridas.js` | Las barridas: que nadie gane velocidad acostado, ni doble, ni vaya más lejos de lo que puede una persona; que haya un dibujo para cada momento, desde el último paso hasta estar otra vez de pie, y que todavía valga la pena barrerse |
| `node pruebas/jugadores.js` | Los nombres de los ciento diez jugadores y las cualidades de los que llevan marca: que se vean en la cancha, con quien juega y con la máquina, y cuánto vale cada una |
| `node pruebas/rescates.js` | Los partidos por rescatar: que cada uno empiece como dice, dure lo que dice y termine bien solo cuando debe; que el pito espere la última bola, y que lo rescatado se guarde |
| `node pruebas/mundial.js` | Las selecciones: que las 48 estén bien llenas; la clasificatoria, el sorteo y el Mundial, cientos de veces con números y una a punta de toques, de la portada a la copa; dónde se juega y ante quién, y lo que se guarda |
| `node pruebas/nombres.js` | Que cada quien pueda cambiar los nombres, también los de los jugadores, que nada de lo que escriba dañe el juego y que lo guardado con versiones anteriores siga abriendo. Con la carpeta de otra copia, `node pruebas/nombres.js ../otra`, que sea el mismo juego y que ninguno de sus nombres esté en esta |
| `node pruebas/teclas.js` | Las teclas de la computadora: A, S y espacio, y que cada quien pueda escoger las suyas, también a media jugada, sin mouse y con lo que ya tenía guardado; en el teléfono no cambia nada |
| `node pruebas/portero.js` | El portero: que los guantes y la bola se encuentren en cada parada, que la tenga en las manos hasta soltarla, una jugada para cada tiro y que nunca se quede como estatua |
| `node pruebas/penales.js` | Los penales: la rueda, el botón, las teclas, el mouse y el dedo sobre el marco, al patear y al atajar; los pasos de los dos porteros sobre la línea y el lado que dejan abierto; que lo que se ve sea lo que pasa, y qué tan difíciles son en cada nivel |
| `node pruebas/camara.js` | La cámara: una perspectiva real en la que quien lleva la bola siempre mide lo mismo, más cerca en el teléfono e igual en la tableta y la computadora; su jugador siempre a la vista, la rueda, la toma inicial y los penales |
| `node pruebas/instalar.js` | Que se pueda instalar en un teléfono y que siempre abra la versión que está en línea |
| `node pruebas/piernas.js` | Que el pie de apoyo se quede donde pisó |
| `node pruebas/kits.js` | Que en todos los cruces, de clubes y de selecciones, y en las dos canchas, se distingan los dos equipos, sus porteros y sus números, también en el mapa |
| `node pruebas/estadios.js` | Que las fichas estén bien llenas, que todo gire junto con la cancha y la gradería tenga profundidad y el tamaño de quien se sienta en ella, y que cada partido se juegue donde el local |

El jugador de la portada y de los íconos es el mismo modelo de los del partido, con uniforme neutro. Lo dibuja `python3 figuras/logo.py`, que escribe `src/jugador.png` y los cuatro `icono-*.png`.

Letra: Barlow Condensed, licencia SIL OFL 1.1 (ver `LICENCIA-letra-Barlow-Condensed.txt`).
