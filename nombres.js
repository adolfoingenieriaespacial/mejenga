/* Cómo se llaman el juego, los equipos, sus estadios y sus jugadores. Los equipos son inventados, y quien juega les puede cambiar el nombre en Opciones.
   Todos los nombres están aquí y en ningún otro archivo: con otro nombres.js, el mismo juego lleva otros.

   JUEGO: en la portada y en lo que se comparte. Si son tres palabras, la del medio va en grande, con la rueda de carreta en la primera «o». El avance de cada persona se guarda con ese nombre: si se cambia, empieza de cero.
   APP: debajo del ícono y en una de las vallas.
   equipo: hasta 16 letras. siglas: hasta 3, para el escudo y el marcador. estadio: hasta 30.
   jugadores: los once, del 1 al 11, también inventados. Hasta 10 letras: el nombre va encima del que uno maneja, y uno largo sale más apretado. */
const JUEGO='Mejenga';
const APP='Mejenga';
const AVISO='Nombres inventados: el juego no tiene relación con ningún club ni jugador. Los de los equipos se cambian en Opciones.';          // va en la portada, abajo
const NOMBRES={
  HER:{ equipo:'Cafetal',  siglas:'CAF', estadio:'Estadio El Beneficio',  // Heredia
    jugadores:['Carvallo','Quirol','Arana','Rubino','Brawn','Juarros','Fulton','Cruces','Lesmes','Aguilera','Bravino'] },
  ALA:{ equipo:'Antorcha', siglas:'ANT', estadio:'Estadio La Hoguera',    // Alajuela
    jugadores:['Ortegal','Piñero','Matarranz','Gonzalvo','Molinar','Wilton','Micheli','Sousa','Cisternas','Peris','Díez'] },
  TIB:{ equipo:'Guaria',   siglas:'GUA', estadio:'Estadio El Invernadero', // Tibás
    jugadores:['Madrigal','Traylor','Morla','Weston','Escobedo','Vicuña','Gerston','Sotelo','Willems','Torrens','Paradelo'] },
  CAR:{ equipo:'Irazú',    siglas:'IRZ', estadio:'Estadio El Cráter',     // Cartago
    jugadores:['Briones','Barajas','Quiroga','Cordeiro','Mesía','Florit','Morante','Lopera','Hernando','Villalba','Gonzaga'] },
  PUN:{ equipo:'Faro',     siglas:'FAR', estadio:'Estadio La Punta',      // Puntarenas
    jugadores:['Pinedo','Gomis','Villalonga','Degas','Cordón','Tejera','Castrejón','Segarra','Rodrigo','Camacho','Coll'] },
  SIS:{ equipo:'Chirripó', siglas:'CHI', estadio:'Estadio Los Crestones', // San Isidro de El General
    jugadores:['Ayú','Rodero','Nuño','Ferrándiz','Aguiló','Aguerre','Amado','Rentero','Alvaredo','Porres','Sequera'] },
  GRE:{ equipo:'Trapiche', siglas:'TRA', estadio:'Estadio El Cañal',      // Grecia
    jugadores:['Moreda','Salés','Chávez','Espinel','Sotillo','Pinell','Pintos','Mendía','Jorge','Lope','Caraballo'] },
  QUE:{ equipo:'Aguacero', siglas:'AGU', estadio:'Estadio El Paraguas',   // Ciudad Quesada
    jugadores:['Veiga','Evers','Castilla','Piedrola','Agüera','Valverdú','Vanegas','Martino','Vidales','Cerdán','Cordovez'] },
  PIT:{ equipo:'Piñal',    siglas:'PIÑ', estadio:'Estadio La Corona',     // Pital
    jugadores:['Cruzado','Martins','Rodeiro','Perea','Ramis','Azofra','Bolaño','Villar','Torralba','Campell','Vegas'] },
  BEL:{ equipo:'Colmena',  siglas:'COL', estadio:'Estadio El Panal',      // Belén
    jugadores:['Alvariño','Mera','Moraleda','Ordoño','Morella','Muñiz','Fidalgo','Salgar','Pimentel','Foncea','Fernanz'] }
};
