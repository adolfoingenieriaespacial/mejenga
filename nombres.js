/* Cómo se llaman el juego, los equipos, sus estadios y sus jugadores. Los equipos y los jugadores son inventados, y quien juega les puede cambiar el nombre en Opciones.
   Todos los nombres están aquí y en ningún otro archivo: con otro nombres.js, el mismo juego lleva otros.

   JUEGO: en la portada y en lo que se comparte. Si son tres palabras, la del medio va en grande, con la rueda de carreta en la primera «o». El avance de cada persona se guarda con ese nombre: si se cambia, empieza de cero.
   APP: debajo del ícono y en una de las vallas.
   equipo: hasta 16 letras. siglas: hasta 3, para el escudo y el marcador. estadio: hasta 30.
   jugadores: los once, del 1 al 11, también inventados. Hasta 12 letras: el nombre va encima del que uno maneja, y uno largo sale más apretado. */
const JUEGO='Mejenga';
const APP='Mejenga';
const AVISO='Clubes y jugadores inventados, sin relación con ningún club, selección ni jugador. Se cambian en Opciones.';          // va en la portada, abajo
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
/* Las selecciones. Los países son los de verdad, y están en src/nations.js; los once de cada uno, del 1 al 11, son inventados como los de los clubes. */
const SELECCIONES={
  // Norte, Centro y Oceanía
  CRC:['Sequeda','Meyrie','Zalazar','Vargués','Calvet','Borja','Moraga','Sotela','Ugarriza','Menéndez','Alcázar'],  // Costa Rica
  MEX:['Rengel','Sanchís','Gallarza','Montera','Velásquez','Lirio','Alvaredo','Romay','Jimeno','Moral','Quiñonero'],  // México
  USA:['Frieze','Dexter','Robertson','Reams','Freeland','Richter','Tilson','Adamson','Balogan','McKendry','Pulaski'],  // Estados Unidos
  CAN:['Crépin','Johnson','Larue','Cornell','Bombardi','Eustache','Buchan','Salib','Davison','Conrad','Ahearn'],  // Canadá
  HON:['Menjura','Sacasa','Rosal','Maldonés','Martín','Florián','Rivero','Arreaga','Figueras','Rodrigal','Palmar'],  // Honduras
  SLV:['Gonzalo','Cibrián','Valladolid','Cruces','Clavell','Martell','Perera','Cerrato','Gila','Osuna','Enríquez'],  // El Salvador
  AUS:['Beachum','Vitaliano','Bosch','Souter','Cercati','Burgin','Volpano',"O'Neal",'Toussaint','Medcalf','Irakoze'],  // Australia
  NZL:['Crowcombe','Paine','Caccia','Boxwell','Sherman','Beale','McCovey','Stamenov','Woods','Sangha','Justin'],  // Nueva Zelanda

  // Sudamérica
  BRA:['Alisio','Danilson','Douglinhas','Gabrino','Marquito','Casimiro','Raphael','Guimaraens','Cunhal','Paquito','Vinicio'],  // Brasil
  ARG:['Martinotti','Molinari','Tagliaferro','Leandro','Romerio','Fernandino','De Paula','McAllen','Alvarenga','Messina','Almeda'],  // Argentina
  URU:['Musleri','Varesi','Sanabra','Casares','Oliveri','Ugartea','Canobra','Valverdi','Muñez','Betancor','Arauz'],  // Uruguay
  COL:['Barragán','Muñera','Mujica','Lucumil','Sancho','Lerner','Ariza','Puertas','Duarte','Jaimes','Diezma'],  // Colombia
  ECU:['Galindo','Preciat','Estupiña','Pacheco','Ordás','Hincapia','Vitelo','Caicero','Valenzuela','Platero','Yeboué'],  // Ecuador
  PAR:['Gilles','Cazares','Alonzi','Aldrete','Gomariz','Cubero','Almirall','Galarce','Ábalos','D. Gomila','Encina'],  // Paraguay
  BOL:['Lampert','Medinilla','Hernani','Joaquín','Moralejo','Cuesta','Paniego','Villamor','Montero','Vaquero','Terceiro'],  // Bolivia
  PER:['Gallesi','Sonner','Lopera','Garcerán','Araoz','Cartaya','Carrizo','Yotuel','Lapenta','Vílchez','Grimaldi'],  // Perú

  // Europa A
  ITA:['Donnarossa','De Lorenzi','Di Marzio','Bastiani','Scalvati','Tonini','Politani','Barelli','Keany','Raspanti','Chiesi'],  // Italia
  ENG:['Pickering','Spencer',"O'Rourke",'Guédy','Conza','Price','Sakar','Alderson','Kaine','Billingham','Gorman'],  // Inglaterra
  ESP:['Simó','Porrúa','Cucurull','Laprade','Cubells','Rodil','Jamal','Pedrín','Oyarbide','Olmedo','Baeza'],  // España
  NED:['Verbeek','Dunfries','Van der Veen','Van Dyck','Van Eyck','De Jager','Malone','Gravendijk','Brobbel','Reinders','Gakko'],  // Países Bajos
  SUI:['Kobler','Wittmer','Rodrigues','Elvetti','Akande','Shaka','Ndoya','Freudler','Ambolo','Riedel','Vardas'],  // Suiza
  NOR:['Nylund','Ryder','Wolff','Heggen','Ager','Bergen','Sørland','Borg','Halland','Østergaard','Nansen'],  // Noruega
  TUR:['Çakar','Çelen','Kadirli','Bardak','Demirel','Çalikoglu','Yalman','Kökten','Aktürk','Gülay','Yildan'],  // Turquía
  IRL:['Kelliher','Colman','Mannion',"O'Shane",'Collison','Moloney','Ogbuna','Wright','Perrott','Azar','Smodik'],  // Irlanda

  // Europa B
  GER:['Neuner','Kimmel','Braun','Rüdinger','Tahl','Pavlenko','Sanner','Nemitz','Hawerth','Musil','Wirth'],  // Alemania
  FRA:['Mignan','Kondé','Dignac','Umecano','Salignac','Tchouané','Dembaye','Rabier','Mbaffé','Olivet','Douet'],  // Francia
  BUL:['Naydenov','Turinov','Velkov','Antonov','Petrinov','Grudev','Petkanov','Kralev','Ilkov','Chonev','Mirchev'],  // Bulgaria
  SWE:['Nordfors','Bernardsson','Gudmarsson','Hiern','Lagerström','Lindeberg','Elonga','Ayadi','Gyllenberg','Bergdal','Isaac'],  // Suecia
  RUS:['Safronov','Silvanov','Krugov','Dineev','Osipov','Oblakov','Miranenko','Glebin','Tyukin','Golovko','Sadykov'],  // Rusia
  GRE:['Vlachos','Rotas','Tsimikos','Kouvelakis','Mavropoulos','Kourkoulis','Mastoras','Zafiris','Pavlakis','Bakalis','Tzortzis'],  // Grecia
  BEL:['Courtens','Castaigne','De Kuyper','Ngoma','Mechelen','Raskins','Troussard','Tillemans','Lukamba','De Bruin','Dokou'],  // Bélgica
  ROU:['Radulescu','Ratoiu','Bancila','Burcea','Dragomir','Marinescu','Manu','Stanescu','Dragan','Hagiu','Mihalcea'],  // Rumania

  // Asia
  KOR:['Seung-gi','Seok','Tae-soo','Min-jun','Han-bin','Ki-hyun','Kang-min','In-bae','Soon','Jae-sun','Hee-chul'],  // Corea del Sur
  JPN:['Suzuka','Sugahara','Nakamori','Ishii','Tomiyama','Taniuchi','Doi','Kamata','Ueno','Kubota','Maeno'],  // Japón
  KSA:['Al-Owain','Abdulhadi','Al-Harthi','Al-Tamimi','Al-Amiri','Al-Khaldi','Mandari','Kannan','Al-Bureidi','Al-Juhani','Al-Dawood'],  // Arabia Saudita
  TPE:['Huan','Ruey','Tiau','Ting-yu','Baudel','Chun-chieh','Yao-hsun','Po-lin','Kouakou','Esteve','Hao-wen'],  // China Taipéi
  CHN:['Yang','Hua','Liu Yun','Jiao','Brownlee','Weng','Xia','Wei Xin','Zheng','Sergino','Ling'],  // China
  IRN:['Beyravand','Rezvani','Mohammadian','Nemazi','Khalilpour','Kamani','Ghorbanpour','Ezatpour','Taheri','Ghodsi','Moheban'],  // Irán
  HKG:['Tsui','Yuen','Shinji','Vaz Nuno','Gerber','Tang','Everson','Woo','Orton','Julinho','Sung'],  // Hong Kong
  UAE:['Essa','Sayed','Canido','Al Hamdani','Antoine','Fayez','Habib','Hamid','Adel','Lemos','Al-Ghazali'],  // Emiratos Árabes

  // África
  CMR:['Epassa','Tchamba','Nouhoum','Woha','Boyama','Balembe','Bassoga','Onambe','Magrin','Mbemou','Nkoudé'],  // Camerún
  MAR:['Bennour','Hakim','Mezraoua','Dioum','Ryadi','Bouazza','Brahmi','El Aynaz','Saidari','Ounali','El Hannous'],  // Marruecos
  NGA:['Nwabueze','Osayi','Onyema','Bassett','Ajadi','Ndukwe','Chukwuma','Onyebuchi','Osamen','Iwuoma','Luckman'],  // Nigeria
  EGY:['Shoukry','Hanafy','Fattah','Ismail','Rabei','Atwa','Saleh','Lashkar','Marmash','Ashraf','Zakko'],  // Egipto
  RSA:['Williamson','Mudaly','Modibedi','Mbokodo','Okonji','Mokwena','Maseka','Mbathane','Makgoba','Mofoka','Apollon'],  // Sudáfrica
  CIV:['Fofané','Dougé','Kouman','Agbado','Kossou','Sangora','Pépin','Kessi','Bonnay','Oulaye','Diomandou'],  // Costa de Marfil
  GUI:['Konaré','Diakouma','Issiaka','Sowe','Diakhou','Diawo','Diabou','Morikaba','Guirassou','Morlaix','Baldet'],  // Guinea
  ZAM:['Mulonga','Mphanza','Chisenga','Sunda','Chomba','Chaila','Musenda','Kangwe','Daca','Sakata','Bandawe']  // Zambia
};
