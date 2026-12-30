/* Cómo se llaman el juego, los equipos, sus estadios y sus jugadores. Los equipos son inventados, y quien juega les puede cambiar el nombre en Opciones.
   Todos los nombres están aquí y en ningún otro archivo: con otro nombres.js, el mismo juego lleva otros.

   JUEGO: en la portada y en lo que se comparte. Si son tres palabras, la del medio va en grande, con la rueda de carreta en la primera «o». El avance de cada persona se guarda con ese nombre: si se cambia, empieza de cero.
   APP: debajo del ícono y en una de las vallas.
   equipo: hasta 16 letras. siglas: hasta 3, para el escudo y el marcador. estadio: hasta 30.
   jugadores: los once, del 1 al 11, también inventados. Cortos, porque el nombre va encima del que uno maneja: hasta 7 letras, y el portero 8. */
const JUEGO='Mejenga';
const APP='Mejenga';
const AVISO='Equipos y jugadores inventados. Los nombres de los equipos se cambian en Opciones.';          // va en la portada, abajo
const NOMBRES={
  HER:{ equipo:'Cafetal',  siglas:'CAF', estadio:'Estadio El Beneficio',  // Heredia
    jugadores:['Sabas','Toño','Lorenzo','Bernabé','Moncho','Elio','Quique','Dago','Polo','Ciro','Rafa'] },
  ALA:{ equipo:'Antorcha', siglas:'ANT', estadio:'Estadio La Hoguera',    // Alajuela
    jugadores:['Fermín','Chalo','Urías','Goyo','Tomás','Noel','Bruno','Lino','Jacobo','Milo','Isra'] },
  TIB:{ equipo:'Guaria',   siglas:'GUA', estadio:'Estadio El Invernadero', // Tibás
    jugadores:['Macario','Güicho','Timoteo','Pancho','Roque','Cheo','Valdo','Nicanor','Lucho','Samu','Eloy'] },
  CAR:{ equipo:'Irazú',    siglas:'IRZ', estadio:'Estadio El Cráter',     // Cartago
    jugadores:['Horacio','Lencho','Ulises','Rogelio','Chema','Gaspar','Nando','Mateo','Tito','Joaco','Edo'] },
  PUN:{ equipo:'Faro',     siglas:'FAR', estadio:'Estadio La Punta',      // Puntarenas
    jugadores:['Onel','Camilo','Nazario','Fico','Medardo','Santi','Tavo','Gero','Beto','Dimas','Román'] },
  SIS:{ equipo:'Chirripó', siglas:'CHI', estadio:'Estadio Los Crestones', // San Isidro de El General
    jugadores:['Valente','Chus','Pascual','Tadeo','Rufino','Lázaro','Gabo','Memo','Nacho','Simón','Fabio'] },
  GRE:{ equipo:'Trapiche', siglas:'TRA', estadio:'Estadio El Cañal',      // Grecia
    jugadores:['Trino','Pepe','Donato','Marcial','Cundo','Saúl','Guille','Lalo','Juancho','Nico','Ramiro'] },
  QUE:{ equipo:'Aguacero', siglas:'AGU', estadio:'Estadio El Paraguas',   // Ciudad Quesada
    jugadores:['Zenón','Paco','Félix','Chente','Hilario','Tulio','Maxi','Rufo','Nolasco','Luca','Otto'] },
  PIT:{ equipo:'Piñal',    siglas:'PIÑ', estadio:'Estadio La Corona',     // Pital
    jugadores:['Quintín','Gonza','Teófilo','Plácido','Cirilo','Mauro','Ivo','Sixto','Beltrán','Nano','Eladio'] },
  BEL:{ equipo:'Colmena',  siglas:'COL', estadio:'Estadio El Panal',      // Belén
    jugadores:['Zacarías','Eliseo','Pastor','Tello','Genaro','Liborio','Rómulo','Modesto','Chepe','Abel','Fausto'] }
};
