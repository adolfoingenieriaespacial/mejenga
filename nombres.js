/* Cómo se llaman el juego, los equipos y sus estadios. Los equipos son inventados, y quien juega les puede cambiar el nombre en Opciones.
   Todos los nombres están aquí y en ningún otro archivo: con otro nombres.js, el mismo juego lleva otros.

   JUEGO: en la portada y en lo que se comparte. Si son tres palabras, la del medio va en grande, con la rueda de carreta en la primera «o». El avance de cada persona se guarda con ese nombre: si se cambia, empieza de cero.
   APP: debajo del ícono y en una de las vallas.
   equipo: hasta 16 letras. siglas: hasta 3, para el escudo y el marcador. estadio: hasta 30. */
const JUEGO='Mejenga';
const APP='Mejenga';
const AVISO='Los equipos son inventados. Sus nombres se cambian en Opciones.';          // va en la portada, abajo
const NOMBRES={
  HER:{ equipo:'Cafetal',  siglas:'CAF', estadio:'Estadio El Beneficio' },         // Heredia
  ALA:{ equipo:'Antorcha', siglas:'ANT', estadio:'Estadio La Hoguera' },           // Alajuela
  TIB:{ equipo:'Guaria',   siglas:'GUA', estadio:'Estadio El Invernadero' },       // Tibás
  CAR:{ equipo:'Irazú',    siglas:'IRZ', estadio:'Estadio El Cráter' },            // Cartago
  PUN:{ equipo:'Faro',     siglas:'FAR', estadio:'Estadio La Punta' },             // Puntarenas
  SIS:{ equipo:'Chirripó', siglas:'CHI', estadio:'Estadio Los Crestones' },        // San Isidro de El General
  GRE:{ equipo:'Trapiche', siglas:'TRA', estadio:'Estadio El Cañal' },             // Grecia
  QUE:{ equipo:'Aguacero', siglas:'AGU', estadio:'Estadio El Paraguas' },          // Ciudad Quesada
  PIT:{ equipo:'Piñal',    siglas:'PIÑ', estadio:'Estadio La Corona' },            // Pital
  BEL:{ equipo:'Colmena',  siglas:'COL', estadio:'Estadio El Panal' }              // Belén
};
