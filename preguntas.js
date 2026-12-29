'use strict';
/* Preguntas del trivial. Una por línea, y la PRIMERA respuesta es siempre la correcta (el juego las baraja):
   pregunta|respuesta correcta|otra|otra|otra
   Para añadir las vuestras, copia una línea dentro de la categoría que quieras y cámbiala. */
const PREGUNTAS = {
'🌍 Geografía': `
¿Cuál es la capital de Portugal?|Lisboa|Oporto|Coímbra|Faro
¿Cuál es el pico más alto de España?|Teide|Mulhacén|Aneto|Veleta
¿Cuál es el río más largo de la península ibérica?|Tajo|Ebro|Duero|Guadalquivir
¿Qué río pasa por Zaragoza?|Ebro|Tajo|Duero|Segura
¿Qué río pasa por Sevilla?|Guadalquivir|Guadiana|Tajo|Júcar
¿En qué ciudad está la Alhambra?|Granada|Córdoba|Sevilla|Málaga
¿En qué ciudad está el acueducto romano más famoso de España?|Segovia|Ávila|Toledo|Burgos
¿Cuál es la capital de Australia?|Canberra|Sídney|Melbourne|Perth
¿Cuál es la capital de Canadá?|Ottawa|Toronto|Montreal|Vancouver
¿Cuál es la capital de Italia?|Roma|Milán|Venecia|Florencia
¿Cuál es la capital de Suiza?|Berna|Zúrich|Ginebra|Basilea
¿Cuál es la capital de Turquía?|Ankara|Estambul|Esmirna|Antalya
¿Cuál es el océano más grande del mundo?|Pacífico|Atlántico|Índico|Ártico
¿Cuál es el país más grande del mundo?|Rusia|Canadá|China|Estados Unidos
¿Cuál es el país más pequeño del mundo?|Ciudad del Vaticano|Mónaco|San Marino|Malta
¿En qué continente está Egipto?|África|Asia|Europa|Oceanía
¿En qué país está Machu Picchu?|Perú|Bolivia|México|Chile
¿En qué país está la Torre de Pisa?|Italia|Francia|Grecia|España
¿Cuál es la montaña más alta del mundo sobre el nivel del mar?|Everest|K2|Mont Blanc|Kilimanjaro
¿Qué estrecho separa España de Marruecos?|Gibraltar|Bósforo|Magallanes|Bering
¿Cuál es la isla más grande de las Baleares?|Mallorca|Menorca|Ibiza|Formentera
¿Cuál de estas islas es canaria?|La Gomera|Cabrera|Formentera|Menorca
¿Con qué país tiene España la frontera más larga?|Portugal|Francia|Andorra|Marruecos
¿Qué cordillera separa España de Francia?|Pirineos|Alpes|Sierra Morena|Picos de Europa
¿Cuál es la capital de Extremadura?|Mérida|Badajoz|Cáceres|Plasencia
¿En qué provincia está Benidorm?|Alicante|Valencia|Murcia|Castellón
¿En qué país está la ciudad de Marrakech?|Marruecos|Túnez|Argelia|Egipto
¿Qué país tiene forma de bota?|Italia|Grecia|Croacia|Noruega
¿Cuál es el desierto cálido más grande del mundo?|Sáhara|Gobi|Atacama|Kalahari
¿Qué ciudad es famosa por sus canales y góndolas?|Venecia|Praga|Viena|Nápoles`,

'🏛️ Historia': `
¿En qué año llegó Colón a América?|1492|1482|1512|1592
¿Cómo se llamaba una de las tres naves de Colón?|La Pinta|La Victoria|La Invencible|La Perla
¿En qué año empezó la Guerra Civil española?|1936|1931|1939|1945
¿En qué año aprobaron los españoles la Constitución actual?|1978|1975|1982|1986
¿Qué reina se casó con Fernando el Católico en 1469?|Isabel de Castilla|Juana la Loca|María Tudor|Isabel II
¿Quién fue el primer ser humano en pisar la Luna?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins
¿En qué año llegó el ser humano a la Luna?|1969|1959|1975|1981
¿En qué año cayó el Muro de Berlín?|1989|1979|1991|1985
¿En qué año terminó la Segunda Guerra Mundial?|1945|1939|1918|1950
¿En qué año empezó la Primera Guerra Mundial?|1914|1918|1905|1939
¿Qué civilización construyó las pirámides de Guiza?|La egipcia|La romana|La maya|La griega
¿Qué volcán sepultó Pompeya?|Vesubio|Etna|Teide|Estrómboli
¿Qué pueblo construyó el Coliseo?|Los romanos|Los griegos|Los fenicios|Los vikingos
¿Quién era Cleopatra?|Una reina de Egipto|Una diosa griega|Una emperatriz romana|Una poetisa persa
¿Qué revolución empezó en 1789?|La francesa|La rusa|La mexicana|La cubana
¿Quién fue derrotado en Waterloo?|Napoleón|Julio César|Nelson|Carlomagno
¿En qué ciudad mataron al presidente Kennedy?|Dallas|Nueva York|Washington|Chicago
¿Qué barco se hundió en 1912 tras chocar con un iceberg?|Titanic|Lusitania|Bismarck|Britannic
¿Quién completó la primera vuelta al mundo que inició Magallanes?|Elcano|Pizarro|Colón|Cortés
¿Qué conquistador derrotó al Imperio azteca?|Hernán Cortés|Francisco Pizarro|Núñez de Balboa|Orellana
¿En qué año se celebró la Expo de Sevilla?|1992|1982|1998|2008
¿Quién fue el primer presidente del Gobierno de la democracia actual?|Adolfo Suárez|Felipe González|José María Aznar|Manuel Fraga
¿Qué moneda tenía España antes del euro?|La peseta|El escudo|El franco|La lira
¿En qué año entraron en circulación los billetes de euro?|2002|1999|2005|1995
¿Quién fue el primer presidente de Estados Unidos?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams
¿Con qué rey de Francia estaba casada María Antonieta?|Luis XVI|Luis XIV|Enrique IV|Francisco I
¿Qué líder luchó sin violencia por la independencia de la India?|Gandhi|Mandela|Nehru|Buda
¿En qué país nació Nelson Mandela?|Sudáfrica|Kenia|Nigeria|Etiopía
¿En qué material escribían los antiguos egipcios?|Papiro|Plástico|Cartón|Cartulina
¿Qué pueblo del norte viajaba en barcos llamados drakkar?|Los vikingos|Los íberos|Los hunos|Los persas`,

'🔬 Ciencia y naturaleza': `
¿Cuál es el planeta más grande del sistema solar?|Júpiter|Saturno|Neptuno|La Tierra
¿Cuál es el planeta más cercano al Sol?|Mercurio|Venus|Marte|La Tierra
¿Qué planeta se conoce como el planeta rojo?|Marte|Venus|Júpiter|Mercurio
¿Cuál es el animal más grande del mundo?|La ballena azul|El elefante africano|El tiburón ballena|El calamar gigante
¿Cuál es el animal terrestre más rápido?|El guepardo|El león|El caballo|El galgo
¿Cuál es el animal más alto?|La jirafa|El elefante|El avestruz|El camello
¿Cuántas patas tiene una araña?|8|6|10|12
¿Cuántas patas tiene una hormiga?|6|8|4|10
¿Cuántos corazones tiene un pulpo?|3|1|2|5
¿Qué animal es un mamífero que vuela?|El murciélago|El pingüino|El avestruz|El pez volador
¿Cuál es el símbolo químico del oro?|Au|Ag|Or|Fe
¿Cuál es el símbolo químico del hierro?|Fe|Hi|Ir|Au
¿Qué gas necesitamos respirar para vivir?|Oxígeno|Helio|Dióxido de carbono|Hidrógeno
¿Qué gas es el más abundante en el aire?|Nitrógeno|Oxígeno|Dióxido de carbono|Helio
¿De qué está hecha el agua?|Hidrógeno y oxígeno|Hidrógeno y carbono|Oxígeno y nitrógeno|Helio y oxígeno
¿A cuántos grados hierve el agua al nivel del mar?|100 °C|90 °C|80 °C|120 °C
¿Cuál es el órgano más grande del cuerpo humano?|La piel|El hígado|El corazón|El cerebro
¿Cuál es el hueso más largo del cuerpo?|El fémur|La tibia|El húmero|La clavícula
¿Cuántos huesos tiene aproximadamente un adulto?|206|106|306|406
¿Cuántos dientes tiene un adulto, con las muelas del juicio?|32|28|30|36
¿Qué órgano bombea la sangre?|El corazón|El pulmón|El hígado|El riñón
¿Qué científico formuló la teoría de la relatividad?|Einstein|Newton|Galileo|Darwin
¿A quién se asocia con la caída de una manzana?|Newton|Einstein|Pasteur|Edison
¿Quién descubrió la penicilina?|Alexander Fleming|Louis Pasteur|Marie Curie|Ramón y Cajal
¿Por qué ganó el Nobel Ramón y Cajal?|Por estudiar el sistema nervioso|Por inventar la vacuna|Por descubrir un planeta|Por una novela
¿Qué estudia un ornitólogo?|Las aves|Los insectos|Los huesos|Las rocas
¿Cómo se llama la cría de la vaca?|Ternero|Potro|Cordero|Lechón
¿De qué se alimentan sobre todo los koalas?|Eucalipto|Bambú|Peces|Plátanos
¿Qué insecto fabrica la miel?|La abeja|La avispa|La hormiga|La mosca
¿Cuánto tarda la Tierra en dar una vuelta al Sol?|Un año|Un día|Un mes|Una semana`,

'🎨 Arte y literatura': `
¿Quién escribió «Don Quijote de la Mancha»?|Miguel de Cervantes|Lope de Vega|Francisco de Quevedo|Calderón de la Barca
¿Cómo se llama el escudero de don Quijote?|Sancho Panza|Lázaro|Ciutti|Dulcinea
¿Cómo se llama el caballo de don Quijote?|Rocinante|Babieca|Bucéfalo|Platero
¿Cómo se llamaba el caballo del Cid?|Babieca|Rocinante|Pegaso|Bucéfalo
¿Quién pintó el «Guernica»?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco de Goya
¿Quién pintó «Las meninas»?|Velázquez|Goya|El Greco|Murillo
¿Quién pintó «La Gioconda»?|Leonardo da Vinci|Miguel Ángel|Rafael|Botticelli
¿Quién pintó «La noche estrellada»?|Van Gogh|Monet|Picasso|Dalí
¿Qué pintor es famoso por sus relojes blandos?|Salvador Dalí|Joan Miró|Pablo Picasso|Joaquín Sorolla
¿Quién pintó «El grito»?|Edvard Munch|Gustav Klimt|Van Gogh|Paul Cézanne
¿En qué ciudad está el Museo del Prado?|Madrid|Barcelona|Bilbao|Valencia
¿En qué ciudad está el Museo del Louvre?|París|Londres|Roma|Bruselas
¿Qué arquitecto diseñó la Sagrada Familia?|Antoni Gaudí|Santiago Calatrava|Rafael Moneo|Norman Foster
¿Quién esculpió el «David» de mármol más famoso, que está en Florencia?|Miguel Ángel|Rodin|Leonardo da Vinci|Fidias
¿Quién escribió «Romeo y Julieta»?|William Shakespeare|Charles Dickens|Oscar Wilde|Molière
¿Quién escribió «Cien años de soledad»?|Gabriel García Márquez|Mario Vargas Llosa|Pablo Neruda|Jorge Luis Borges
¿Quién escribió «La casa de Bernarda Alba»?|Federico García Lorca|Antonio Machado|Valle-Inclán|Benito Pérez Galdós
¿Qué animal es Platero?|Un burro|Un perro|Un caballo|Un gato
¿Quién escribió «Platero y yo»?|Juan Ramón Jiménez|Rafael Alberti|Miguel Hernández|Gustavo Adolfo Bécquer
¿Quién escribió la saga de «Harry Potter»?|J. K. Rowling|J. R. R. Tolkien|Suzanne Collins|Roald Dahl
¿Quién escribió «El señor de los anillos»?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|J. K. Rowling
¿Quién escribió «El principito»?|Antoine de Saint-Exupéry|Julio Verne|Victor Hugo|Alejandro Dumas
¿Quién escribió «La vuelta al mundo en ochenta días»?|Julio Verne|H. G. Wells|Mark Twain|Emilio Salgari
¿Qué detective vive en Baker Street?|Sherlock Holmes|Hércules Poirot|Pepe Carvalho|Miss Marple
¿Quién creó a Hércules Poirot?|Agatha Christie|Arthur Conan Doyle|Edgar Allan Poe|Stephen King
¿Qué le crecía a Pinocho al mentir?|La nariz|Las orejas|Los pies|El pelo
¿Qué perdió Cenicienta al salir del baile?|Un zapato|Un anillo|La corona|Un guante
¿Quién dibujó a Mortadelo y Filemón?|Ibáñez|Quino|Hergé|Escobar
¿Quién creó a Mafalda?|Quino|Ibáñez|Uderzo|Forges
¿Qué colores mezclas para obtener verde?|Azul y amarillo|Rojo y azul|Rojo y amarillo|Negro y blanco`,

'⚽ Deportes': `
¿Cuántos jugadores de un equipo empiezan en el campo en fútbol?|11|10|9|12
¿Cuántos jugadores tiene en pista un equipo de baloncesto?|5|6|7|4
¿En qué año ganó España su primer Mundial masculino de fútbol?|2010|2006|2008|2014
¿Quién marcó el gol de España en la final del Mundial de 2010?|Andrés Iniesta|Fernando Torres|David Villa|Xavi Hernández
¿En qué país se jugó el Mundial masculino de fútbol de 2010?|Sudáfrica|Brasil|Alemania|Japón
¿En qué año ganó España su primer Mundial femenino de fútbol?|2023|2019|2015|2011
¿En qué ciudad fueron los Juegos Olímpicos de 1992?|Barcelona|Madrid|Sevilla|Atlanta
¿Cada cuántos años se celebran los Juegos Olímpicos de verano?|4|2|3|5
¿Cuántos anillos tiene la bandera olímpica?|5|4|6|7
¿Qué torneo ganó Rafa Nadal 14 veces?|Roland Garros|Wimbledon|US Open|Open de Australia
¿Sobre qué superficie se juega Wimbledon?|Hierba|Tierra batida|Cemento|Moqueta
¿Con qué deporte se hizo famoso Michael Jordan?|Baloncesto|Boxeo|Atletismo|Tenis
¿Qué deporte practicaba Pau Gasol?|Baloncesto|Balonmano|Fútbol|Waterpolo
¿Cuántos Tours de Francia ganó Miguel Induráin?|5|3|4|7
¿De qué color es el maillot del líder del Tour de Francia?|Amarillo|Rojo|Verde|Rosa
¿En qué deporte destacó Fernando Alonso?|Fórmula 1|Motociclismo|Ciclismo|Golf
¿En qué deporte destacó Carolina Marín?|Bádminton|Tenis|Natación|Judo
¿En qué deporte destacó Mireia Belmonte?|Natación|Gimnasia|Atletismo|Esgrima
¿En qué deporte destacó Usain Bolt?|Atletismo|Natación|Boxeo|Fútbol
¿Cuánto dura un partido de fútbol sin prórroga ni descuento?|90 minutos|80 minutos|60 minutos|100 minutos
¿Cuántos puntos vale un triple en baloncesto?|3|2|1|4
¿Cuántos kilómetros mide aproximadamente un maratón?|42|21|35|50
¿En qué deporte se hace un «hoyo en uno»?|Golf|Billar|Bolos|Tenis
¿Cuántos bolos hay que tirar para hacer un pleno en la bolera?|10|9|12|8
¿Qué pieza de ajedrez se mueve en forma de L?|El caballo|El alfil|La torre|El rey
¿Qué pieza hay que atrapar para ganar al ajedrez?|El rey|La dama|La torre|El peón
¿En qué deporte se usa un kimono y un tatami?|Judo|Boxeo|Esgrima|Halterofilia
¿En qué ciudad juega el Athletic Club?|Bilbao|Madrid|San Sebastián|Vitoria
¿En qué ciudad juega el Real Betis?|Sevilla|Málaga|Córdoba|Cádiz
¿Qué tarjeta expulsa directamente a un futbolista?|La roja|La amarilla|La azul|La negra`,

'🎬 Espectáculos': `
¿Quién dirigió «Todo sobre mi madre»?|Pedro Almodóvar|Alejandro Amenábar|Fernando Trueba|Santiago Segura
¿Quién dirigió «Tiburón» y «E. T.»?|Steven Spielberg|George Lucas|James Cameron|Tim Burton
¿Quién dirigió y protagonizó «Torrente»?|Santiago Segura|Álex de la Iglesia|José Mota|Paco León
¿Quién dirigió «Los otros»?|Alejandro Amenábar|Pedro Almodóvar|Juan Antonio Bayona|Luis García Berlanga
¿Qué actor interpretó a Jack en «Titanic»?|Leonardo DiCaprio|Brad Pitt|Tom Cruise|Johnny Depp
¿Cómo se llama el vaquero de «Toy Story»?|Woody|Buzz|Andy|Rex
¿Cómo se llama el pez payaso al que busca su padre en la película de Pixar?|Nemo|Dory|Marlin|Flounder
¿Cómo se llama el padre de Simba en «El rey león»?|Mufasa|Scar|Rafiki|Pumba
¿Cómo se llama la hermana de Elsa en «Frozen»?|Anna|Olaf|Bella|Ariel
¿De qué color es Shrek?|Verde|Azul|Rojo|Morado
¿Quién es el padre de Luke Skywalker?|Darth Vader|Obi-Wan Kenobi|Han Solo|Yoda
¿Qué famoso agente tiene el número 007?|James Bond|Jason Bourne|Ethan Hunt|Anacleto
¿De qué ciudad es el grupo The Beatles?|Liverpool|Londres|Mánchester|Dublín
¿Quién era el cantante de Queen?|Freddie Mercury|David Bowie|Mick Jagger|Elton John
¿A quién llamaban «el rey del pop»?|Michael Jackson|Elvis Presley|Prince|Madonna
¿Quién canta «Mediterráneo»?|Joan Manuel Serrat|Joaquín Sabina|Víctor Manuel|Raphael
¿Quién canta «19 días y 500 noches»?|Joaquín Sabina|Joan Manuel Serrat|Alejandro Sanz|Miguel Ríos
¿Quién canta «Corazón partío»?|Alejandro Sanz|David Bisbal|Pablo Alborán|Enrique Iglesias
¿De qué país es Shakira?|Colombia|México|Venezuela|Argentina
¿Qué grupo cantaba «Hijo de la Luna»?|Mecano|Alaska y Dinarama|Nacha Pop|Presuntos Implicados
¿Qué grupo sueco cantaba «Dancing Queen» y «Mamma Mia»?|ABBA|Roxette|Boney M.|Europe
¿Con qué canción ganó Massiel Eurovisión en 1968?|La, la, la|Vivo cantando|Eres tú|Bailar pegados
¿Cuántas cuerdas tiene una guitarra española?|6|4|5|8
¿Cuántas teclas tiene un piano normal?|88|66|100|72
¿Dónde vive Bob Esponja?|En una piña|En una concha|En una roca|En un barco
¿De qué color es la piel de Los Simpson?|Amarilla|Azul|Verde|Naranja
¿De qué color son los pitufos?|Azules|Verdes|Amarillos|Rojos
¿Qué robaba la banda en la primera temporada de «La casa de papel»?|La Fábrica de Moneda y Timbre|El Museo del Prado|El Congreso|Un casino
¿Cómo se llama el conserje original de «Aquí no hay quien viva»?|Emilio|Juan|Paco|Mariano
¿Cómo se llama el hermano pequeño de Peppa Pig?|George|Pedro|Danny|Freddy`
};

// Se mezclan con las demás cuando está puesta esa temática.
const PREGUNTAS_TEMA = {
navidad: ['🎄 Navidad', `
¿Qué día se celebra la lotería de Navidad en España?|22 de diciembre|24 de diciembre|25 de diciembre|6 de enero
¿Cómo se llama el primer premio de la lotería de Navidad?|El Gordo|El Niño|La Primitiva|El Pleno
¿Quiénes cantan los números de la lotería de Navidad?|Los niños de San Ildefonso|Los niños cantores de Viena|El coro de la Almudena|La Escolanía de Montserrat
¿De qué color tiene la nariz el reno Rudolph?|Roja|Negra|Verde|Azul
¿Qué fruto seco lleva el turrón de Jijona?|Almendra|Cacahuete|Nuez|Pistacho
¿De qué pueblo son famosos los mantecados y polvorones?|Estepa|Jijona|Teruel|Soria
¿En qué ciudad nació Jesús según la Biblia?|Belén|Nazaret|Jerusalén|Roma
¿Dónde beben los peces, según el villancico?|En el río|En el mar|En la fuente|En el pozo
¿Qué figura catalana del belén está haciendo sus necesidades?|El caganer|La lavandera|El pastor|El ángel
¿En qué fecha se gastan las bromas de los Santos Inocentes?|28 de diciembre|26 de diciembre|31 de diciembre|1 de enero`],
finano: ['🥂 Fin de Año', `
¿Cuántas uvas se comen en Nochevieja?|12|10|13|24
¿Desde qué plaza se retransmiten las campanadas más famosas de España?|La Puerta del Sol|La Plaza Mayor|Cibeles|Colón
¿En qué comunidad se toman las uvas una hora más tarde que en Madrid?|Canarias|Baleares|Galicia|Andalucía
¿Qué suena justo antes de las doce campanadas en la Puerta del Sol?|Los cuartos|El himno|Una sirena|Un gallo
¿Qué legumbre se come en Italia en Nochevieja para atraer el dinero?|Lentejas|Garbanzos|Judías|Guisantes
¿Qué santo se celebra el 31 de diciembre?|San Silvestre|San Esteban|San Antón|San Nicolás
¿De qué color se dice que hay que llevar la ropa interior en Nochevieja?|Rojo|Negro|Azul|Verde
¿Cuántos días tiene un año bisiesto?|366|365|364|367`],
reyes: ['👑 Reyes', `
¿Qué día se celebra la fiesta de Reyes?|6 de enero|5 de enero|1 de enero|7 de enero
¿Cuál de estos es un Rey Mago?|Gaspar|Herodes|Salomón|David
¿Qué regalos llevaron los Reyes Magos?|Oro, incienso y mirra|Oro, plata y bronce|Pan, vino y miel|Seda, oro y sal
¿Qué reciben los niños que se han portado mal?|Carbón|Piedras|Cebollas|Castañas
¿Qué dulce se come el día de Reyes?|Roscón|Torrijas|Buñuelos|Panellets
¿Qué le toca hacer, según la tradición, a quien encuentra el haba del roscón?|Pagar el roscón|Llevar la corona|Fregar los platos|Cantar
¿Qué guio a los Reyes Magos hasta Belén?|Una estrella|Un mapa|Un ángel con farol|Un río
¿En qué animales suelen ir montados los Reyes Magos?|Camellos|Renos|Elefantes|Bueyes`]
};
