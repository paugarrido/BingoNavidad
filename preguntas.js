'use strict';
/* Preguntas del trivial. Una por línea, y la PRIMERA respuesta es siempre la correcta (el juego las baraja):
   pregunta|respuesta correcta|otra|otra|otra
   Para añadir las vuestras, copia una línea dentro de la categoría que quieras y cámbiala. */
const PREGUNTAS = {
'🌍 Geografía': `
¿Cuál es la capital de Kazajistán?|Astaná|Almatý|Taskent|Biskek
¿Cuál es la capital de Nueva Zelanda?|Wellington|Auckland|Christchurch|Hamilton
¿Cuál es la capital de Myanmar?|Naipyidó|Rangún|Mandalay|Vientián
¿Cuál es la capital de Nigeria?|Abuya|Lagos|Kano|Ibadán
¿Cuál es la capital de Mongolia?|Ulán Bator|Astaná|Biskek|Lhasa
¿Cuál es la capital de Burkina Faso?|Uagadugú|Bamako|Niamey|Cotonú
¿Cuál es la capital de Eslovenia?|Liubliana|Zagreb|Bratislava|Sarajevo
¿Cuál es el lago más profundo del mundo?|Baikal|Tanganica|Superior|Titicaca
¿Qué país tiene más islas?|Suecia|Indonesia|Filipinas|Grecia
¿Qué país está rodeado solo por países sin salida al mar?|Uzbekistán|Mongolia|Suiza|Paraguay
¿Qué estrecho separa Sumatra de la península malaya?|Malaca|Sonda|Ormuz|Torres
¿En qué provincia nace el Tajo?|Teruel|Cuenca|Guadalajara|Soria
¿En qué provincia nace el Duero?|Soria|Burgos|León|Segovia
¿Cuál es el pico más alto de la península ibérica?|Mulhacén|Aneto|Veleta|Torre de Cerredo
¿Qué provincia española tiene más municipios?|Burgos|Salamanca|Barcelona|Zaragoza
¿Cuál es la provincia española más extensa?|Badajoz|Cáceres|Ciudad Real|Zaragoza
¿En qué país está Tombuctú?|Malí|Níger|Chad|Mauritania
¿En qué país está la ciudad de Petra?|Jordania|Siria|Líbano|Egipto
¿En qué país está Angkor Wat?|Camboya|Tailandia|Vietnam|Laos
¿Cuál es la montaña más alta de África?|Kilimanjaro|Monte Kenia|Toubkal|Ras Dashen
¿Cuál es la montaña más alta de América?|Aconcagua|Denali|Chimborazo|Huascarán
Contando sus territorios, ¿qué país tiene más husos horarios?|Francia|Rusia|Estados Unidos|Reino Unido
¿A qué provincia pertenece Llívia, rodeada por Francia?|Girona|Lleida|Huesca|Barcelona
¿A qué provincia pertenece el condado de Treviño?|Burgos|Álava|La Rioja|Navarra
¿Qué mar baña Venecia y Dubrovnik?|Adriático|Egeo|Tirreno|Mar Negro
¿En qué país está la mayor parte del desierto de Atacama?|Chile|Perú|Bolivia|Argentina
¿Cuál de estos países no tiene salida al mar?|Bolivia|Ecuador|Uruguay|Guatemala
¿Cuál es la moneda de Polonia?|Esloti|Corona|Forinto|Leu
¿Qué río pasa por Viena, Budapest y Belgrado?|Danubio|Rin|Elba|Vístula
¿A qué reino pertenece Groenlandia?|Dinamarca|Noruega|Suecia|Reino Unido`,

'🏛️ Historia': `
¿En qué año cayó el Imperio romano de Occidente?|476|410|395|527
¿En qué año cayó Constantinopla en manos otomanas?|1453|1492|1204|1517
¿En qué año fue la batalla de las Navas de Tolosa?|1212|1085|1340|1492
¿Qué rey visigodo fue derrotado en Guadalete en 711?|Rodrigo|Recaredo|Leovigildo|Witiza
¿Quién fue el primer emperador romano?|Augusto|Julio César|Nerón|Tiberio
¿Qué emperador romano nació en Itálica, junto a Sevilla?|Trajano|Nerón|Constantino|Calígula
¿En qué año fue la batalla de Trafalgar?|1805|1808|1798|1812
¿En qué ciudad se aprobó la Constitución de «la Pepa»?|Cádiz|Madrid|Sevilla|Bayona
¿Quién fue el último rey de España de la casa de Austria?|Carlos II|Felipe IV|Felipe III|Carlos I
¿Quién fue el primer rey Borbón de España?|Felipe V|Fernando VI|Carlos III|Luis I
¿En qué año perdió España Cuba y Filipinas?|1898|1868|1874|1909
¿A qué guerra puso fin la Paz de Westfalia?|Los Treinta Años|Los Cien Años|Sucesión española|Las napoleónicas
¿Qué rey de España era de la casa de Saboya?|Amadeo I|José I|Alfonso XII|Carlos IV
¿Quién fue el primer presidente de la Primera República española?|Figueras|Pi y Margall|Salmerón|Castelar
¿Quién presidía la República durante la Guerra Civil?|Manuel Azaña|Alcalá-Zamora|Juan Negrín|Largo Caballero
¿Quién mató al archiduque Francisco Fernando en 1914?|Gavrilo Princip|Leon Czolgosz|François Ravaillac|Lee Harvey Oswald
¿En qué mes de 1944 fue el desembarco de Normandía?|Junio|Mayo|Agosto|Abril
¿Qué máquina de cifrado nazi ayudó a descifrar Alan Turing?|Enigma|Colossus|Ultra|Púrpura
¿A qué emperador inca capturó Pizarro en Cajamarca?|Atahualpa|Moctezuma|Huáscar|Cuauhtémoc
¿Qué mujer reinó como faraón y levantó el templo de Deir el-Bahari?|Hatshepsut|Nefertiti|Cleopatra|Nefertari
¿Cuántos años duró la guerra de los Cien Años?|116|100|99|130
¿Qué esposa de Enrique VIII era hija de los Reyes Católicos?|Catalina de Aragón|Ana Bolena|Juana Seymour|Catalina Parr
¿Quién se proclamó primer califa de Córdoba en 929?|Abderramán III|Almanzor|Alhakén II|Abderramán I
¿Qué dinastía levantó la mayor parte de la Gran Muralla que hoy se ve?|Ming|Qing|Han|Tang
¿Qué rey inglés firmó la Carta Magna en 1215?|Juan sin Tierra|Ricardo Corazón de León|Enrique II|Eduardo I
¿Con qué rey estalló el motín de Esquilache?|Carlos III|Carlos IV|Fernando VI|Felipe V
¿Cómo se llamaba el avión que lanzó la bomba de Hiroshima?|Enola Gay|Bockscar|Memphis Belle|Spirit of St. Louis
¿En qué año se disolvió la Unión Soviética?|1991|1989|1993|1985
¿Quién lideró la revolución de los esclavos de Haití?|Toussaint Louverture|Simón Bolívar|José Martí|Frantz Fanon
¿En qué batalla aplastó Aníbal a Roma en 216 a. C.?|Cannas|Zama|Accio|Farsalia`,

'🔬 Ciencia y naturaleza': `
¿Cuál es el símbolo químico del wolframio?|W|Wo|Tu|Wf
¿Cuál es el símbolo químico del potasio?|K|P|Po|Pt
¿Cuál es el símbolo químico del sodio?|Na|So|S|Sd
¿Qué metal es líquido a 20 °C?|Mercurio|Galio|Plomo|Estaño
¿Qué planeta gira prácticamente tumbado?|Urano|Neptuno|Saturno|Venus
¿Qué planeta tarda más en girar sobre sí mismo que en rodear el Sol?|Venus|Mercurio|Marte|Urano
¿Cuál es la luna más grande del sistema solar?|Ganímedes|Titán|Calisto|Europa
¿Cuál es el hueso más pequeño del cuerpo?|El estribo|El yunque|El martillo|El coxis
¿Qué órgano produce la insulina?|El páncreas|El hígado|El riñón|El bazo
¿Qué grupo es el donante universal de glóbulos rojos?|0 negativo|AB positivo|A positivo|0 positivo
¿Cuántos cromosomas tiene una célula humana normal?|46|23|48|44
¿Qué partícula confirmó el CERN en 2012?|El bosón de Higgs|El neutrino|El gluon|El positrón
¿Quién publicó la tabla periódica en 1869?|Mendeléyev|Lavoisier|Dalton|Bohr
¿A cuántos km por segundo viaja la luz, aproximadamente?|300.000|150.000|1.000.000|30.000
¿En qué unidad se mide la resistencia eléctrica?|Ohmio|Voltio|Amperio|Vatio
¿Qué enfermedad causa la falta de vitamina C?|Escorbuto|Raquitismo|Beriberi|Pelagra
¿Cuál de estos mamíferos pone huevos?|Ornitorrinco|Canguro|Armadillo|Oso hormiguero
¿Qué animal hace las cacas con forma de cubo?|El wómbat|El koala|El tejón|El castor
¿De qué color es la sangre del pulpo?|Azul|Verde|Roja|Amarilla
¿Qué gas forma casi toda la atmósfera de Venus?|Dióxido de carbono|Nitrógeno|Metano|Hidrógeno
¿En qué capa de la atmósfera está la capa de ozono?|Estratosfera|Troposfera|Mesosfera|Termosfera
¿Cuál es el mineral más blando de la escala de Mohs?|Talco|Yeso|Calcita|Cuarzo
¿Cuál de estos números es primo?|97|91|87|93
¿Cuál es la raíz cuadrada de 196?|14|13|16|12
¿Quién ganó el Nobel en dos ciencias distintas?|Marie Curie|Albert Einstein|Niels Bohr|Rosalind Franklin
¿Quién creó la vacuna de la viruela?|Edward Jenner|Louis Pasteur|Alexander Fleming|Robert Koch
¿Cuál es la estrella más cercana después del Sol?|Próxima Centauri|Sirio|Betelgeuse|Vega
¿Qué estudia la micología?|Los hongos|Las hormigas|Los músculos|Los musgos
¿Qué parte del encéfalo controla sobre todo el equilibrio?|El cerebelo|El hipotálamo|La amígdala|El hipocampo
¿A cuántos grados Celsius está, más o menos, el cero absoluto?|−273|−100|−459|−196`,

'🎨 Arte y literatura': `
¿Quién escribió «La Regenta»?|Clarín|Benito Pérez Galdós|Emilia Pardo Bazán|Juan Valera
¿Quién escribió «Fortunata y Jacinta»?|Benito Pérez Galdós|Clarín|Pío Baroja|Blasco Ibáñez
¿Quién escribió «Luces de bohemia»?|Valle-Inclán|García Lorca|Jacinto Benavente|Buero Vallejo
¿Quién escribió «El árbol de la ciencia»?|Pío Baroja|Miguel de Unamuno|Azorín|Antonio Machado
¿Quién escribió «Nada», ganadora del primer Nadal?|Carmen Laforet|Ana María Matute|Carmen Martín Gaite|Mercè Rodoreda
¿Quién escribió «La familia de Pascual Duarte»?|Camilo José Cela|Miguel Delibes|Sánchez Ferlosio|Torrente Ballester
¿Quién escribió «Los santos inocentes»?|Miguel Delibes|Camilo José Cela|Juan Marsé|Francisco Umbral
¿Quién escribió «Niebla», a la que llamó «nivola»?|Miguel de Unamuno|Pío Baroja|Azorín|Ortega y Gasset
¿Quién escribió «Crimen y castigo»?|Dostoyevski|Tolstói|Chéjov|Gógol
¿Quién escribió el «Ulises» que transcurre en Dublín?|James Joyce|Samuel Beckett|Virginia Woolf|Oscar Wilde
¿Cómo se llama el protagonista de «La metamorfosis»?|Gregor Samsa|Josef K.|Hans Castorp|Harry Haller
¿Quién escribió «Un mundo feliz»?|Aldous Huxley|George Orwell|Ray Bradbury|Isaac Asimov
¿Quién escribió «Rayuela»?|Julio Cortázar|Jorge Luis Borges|Ernesto Sabato|Carlos Fuentes
¿Quién escribió «Pedro Páramo»?|Juan Rulfo|Octavio Paz|Carlos Fuentes|Mario Vargas Llosa
¿Quién escribió «Moby Dick»?|Herman Melville|Jack London|Joseph Conrad|Mark Twain
¿Quién escribió «Frankenstein»?|Mary Shelley|Bram Stoker|Edgar Allan Poe|Emily Brontë
¿Quién escribió «Cumbres borrascosas»?|Emily Brontë|Charlotte Brontë|Jane Austen|George Eliot
¿Quién pintó «El jardín de las delicias»?|El Bosco|Brueghel el Viejo|Durero|Van Eyck
¿Quién pintó «La ronda de noche»?|Rembrandt|Vermeer|Rubens|Frans Hals
¿Quién pintó «La joven de la perla»?|Vermeer|Rembrandt|Rubens|Van Dyck
¿Quién pintó «El matrimonio Arnolfini»?|Jan van Eyck|Van der Weyden|Hans Memling|El Bosco
¿Quién pintó «El nacimiento de Venus», con la diosa en una concha?|Botticelli|Tiziano|Rafael|Tintoretto
¿Quién pintó «La balsa de la Medusa»?|Géricault|Delacroix|Jacques-Louis David|Ingres
¿Quién pintó «El beso» cubierto de pan de oro?|Gustav Klimt|Egon Schiele|Alfons Mucha|Oskar Kokoschka
¿En qué ciudad está «El entierro del conde de Orgaz»?|Toledo|Madrid|Sevilla|Valladolid
¿Quién esculpió «El pensador»?|Rodin|Bernini|Canova|Brancusi
¿Quién esculpió el «Éxtasis de santa Teresa»?|Bernini|Miguel Ángel|Donatello|Canova
¿Quién diseñó el Guggenheim de Bilbao?|Frank Gehry|Norman Foster|Rafael Moneo|Santiago Calatrava
¿Quién pintó «Nighthawks», el bar de noche con trasnochadores?|Edward Hopper|Andy Warhol|Mark Rothko|Jackson Pollock
¿Quién hizo la cúpula de la catedral de Florencia?|Brunelleschi|Bramante|Miguel Ángel|Alberti`,

'⚽ Deportes': `
¿En qué país se jugó el primer Mundial de fútbol, en 1930?|Uruguay|Brasil|Italia|Francia
¿Quién marcó 13 goles en un solo Mundial, el de 1958?|Just Fontaine|Gerd Müller|Pelé|Eusebio
¿A quién ganó España la final de la Eurocopa de 1964?|Unión Soviética|Italia|Hungría|Yugoslavia
¿Quién marcó el gol de la final de la Eurocopa de 2008?|Fernando Torres|David Villa|Andrés Iniesta|David Silva
¿Qué club ganó la Copa de Europa de 1979 y la de 1980?|Nottingham Forest|Liverpool|Aston Villa|Hamburgo
¿En qué Eurocopa lanzó Panenka su famoso penalti?|1976|1980|1972|1968
¿Qué español ganó el Balón de Oro en 1960?|Luis Suárez|Paco Gento|Amancio|Zarra
¿Qué portero ganó el Balón de Oro?|Lev Yashin|Gianluigi Buffon|Iker Casillas|Dino Zoff
¿Quién ganó cuatro oros en los Juegos de Berlín de 1936?|Jesse Owens|Carl Lewis|Paavo Nurmi|Emil Zátopek
¿En qué Juegos logró Nadia Comaneci el primer 10?|Montreal 1976|Múnich 1972|Moscú 1980|Los Ángeles 1984
¿Cuántos oros ganó Michael Phelps en Pekín 2008?|8|7|6|9
¿Cuánto mide exactamente un maratón?|42,195 km|42,500 km|41,195 km|42,915 km
¿Quién fue el primer español en ganar el Tour de Francia?|Bahamontes|Luis Ocaña|Perico Delgado|Miguel Induráin
¿Cómo es el maillot de la montaña del Tour?|Blanco con lunares rojos|Verde|Blanco|Rojo con lunares blancos
¿De qué color es el maillot del líder del Giro de Italia?|Rosa|Amarillo|Azul|Rojo
¿Cuál es la tacada máxima habitual en snooker?|147|180|100|200
¿Cuál es la máxima puntuación con tres dardos?|180|150|170|200
¿Cuántos puntos tiene una partida perfecta de bolos en la bolera?|300|200|250|400
¿Cuántos jugadores por equipo hay en el campo en rugby union?|15|13|11|14
¿Cuántos puntos vale un ensayo en rugby union?|5|3|7|6
¿Cuántos jugadores por equipo hay en el agua en un partido olímpico de waterpolo?|7|6|5|8
¿Cuántos jugadores por equipo hay en pista en balonmano, con el portero?|7|6|5|8
¿Cuántos Mundiales de motociclismo ganó Ángel Nieto?|13|11|10|15
¿En qué deporte ganó Miriam Blasco el oro en Barcelona 92?|Judo|Vela|Natación|Atletismo
¿En qué prueba ganó Fermín Cacho el oro en Barcelona 92?|1.500 metros|800 metros|5.000 metros|3.000 obstáculos
¿Qué equipo ganó la Liga española 1999-2000?|Deportivo|Valencia|Barcelona|Real Madrid
¿Qué equipo ganó la primera Liga española, en 1929?|Barcelona|Real Madrid|Athletic Club|Real Unión
¿Quién ganó los cuatro Grand Slam y el oro olímpico en 1988?|Steffi Graf|Martina Navratilova|Monica Seles|Chris Evert
¿Con qué equipo ganó Bill Russell 11 anillos de la NBA?|Boston Celtics|Los Angeles Lakers|New York Knicks|Chicago Bulls
¿Contra quién peleó Ali en el «Thrilla in Manila»?|Joe Frazier|George Foreman|Sonny Liston|Ken Norton`,

'🎬 Espectáculos': `
¿Quién dirigió «El verdugo»?|Luis García Berlanga|Juan Antonio Bardem|Luis Buñuel|Carlos Saura
¿Quién dirigió «Viridiana»?|Luis Buñuel|Carlos Saura|Luis García Berlanga|Víctor Erice
¿Qué película dio a España su primer Óscar de habla no inglesa?|Volver a empezar|Belle Époque|Todo sobre mi madre|Mar adentro
¿Quién dirigió «Belle Époque»?|Fernando Trueba|José Luis Garci|Pedro Almodóvar|Bigas Luna
¿Cuál fue la primera película en ganar 11 Óscar?|Ben-Hur|Lo que el viento se llevó|West Side Story|El padrino
¿Cómo se apellida el dueño del motel de «Psicosis»?|Bates|Torrance|Myers|Voorhees
¿Cómo se llama el hotel de «El resplandor»?|Overlook|Bates|Grand Budapest|Continental
¿Cómo se llama el ordenador de «2001: Una odisea del espacio»?|HAL 9000|Skynet|Madre|WOPR
¿Quién dirigió «Blade Runner» (1982)?|Ridley Scott|James Cameron|Stanley Kubrick|David Lynch
¿Quién dirigió «El séptimo sello»?|Ingmar Bergman|Andréi Tarkovski|Carl Dreyer|Akira Kurosawa
¿Quién dirigió «La dolce vita»?|Federico Fellini|Luchino Visconti|Vittorio De Sica|Antonioni
¿Quién compuso la música de «El bueno, el feo y el malo»?|Ennio Morricone|John Williams|Nino Rota|Hans Zimmer
¿Quién compuso la música de «El padrino»?|Nino Rota|Ennio Morricone|Henry Mancini|Bernard Herrmann
¿Quién hace de Vito Corleone joven en «El padrino II»?|Robert De Niro|Al Pacino|James Caan|Joe Pesci
¿Qué actriz ganó cuatro Óscar a la mejor actriz?|Katharine Hepburn|Meryl Streep|Ingrid Bergman|Bette Davis
¿Quién compuso «La flauta mágica»?|Mozart|Verdi|Rossini|Wagner
¿Quién compuso la ópera «Carmen»?|Georges Bizet|Manuel de Falla|Verdi|Puccini
¿Qué ópera dejó Puccini sin terminar?|Turandot|Tosca|La bohème|Madama Butterfly
¿Quién compuso «El amor brujo»?|Manuel de Falla|Isaac Albéniz|Enrique Granados|Joaquín Turina
¿Quién compuso el «Concierto de Aranjuez»?|Joaquín Rodrigo|Manuel de Falla|Francisco Tárrega|Isaac Albéniz
¿Quién compuso «Las cuatro estaciones»?|Vivaldi|Bach|Händel|Corelli
¿Cuántas sinfonías terminó Beethoven?|9|7|5|12
¿Qué disco de Pink Floyd tiene un prisma en la portada?|The Dark Side of the Moon|The Wall|Animals|Wish You Were Here
¿En qué disco de Queen está «Bohemian Rhapsody»?|A Night at the Opera|Innuendo|The Game|News of the World
¿Qué batería de Nirvana fundó Foo Fighters?|Dave Grohl|Krist Novoselic|Taylor Hawkins|Lars Ulrich
¿Quién era el batería de los Beatles antes de Ringo Starr?|Pete Best|Stuart Sutcliffe|Brian Epstein|Keith Moon
¿Qué país ganó el primer Festival de Eurovisión, en 1956?|Suiza|Francia|Italia|Países Bajos
¿Cuántos países empataron como ganadores de Eurovisión en 1969?|4|2|3|5
¿Qué alias usa Walter White en «Breaking Bad»?|Heisenberg|Einstein|Oppenheimer|Escobar
¿Quién dirigió «Los siete samuráis»?|Akira Kurosawa|Yasujiro Ozu|Hayao Miyazaki|Takeshi Kitano`
};

// Se mezclan con las demás cuando está puesta esa temática (en Preguntas rápidas).
const PREGUNTAS_TEMA = {
navidad: ['🎄 Navidad', `
¿En qué país se compuso «Noche de paz»?|Austria|Alemania|Suiza|Inglaterra
¿En qué pueblo hizo san Francisco el primer belén viviente?|Greccio|Asís|Gubbio|Nápoles
¿De qué ciudad fue obispo san Nicolás?|Mira|Bari|Éfeso|Antioquía
¿En qué ciudad se hizo en 1812 el primer sorteo de la lotería de Navidad?|Cádiz|Madrid|Sevilla|Barcelona
¿Cómo se llamaba el socio muerto de Scrooge?|Jacob Marley|Bob Cratchit|Fezziwig|Oliver Twist
¿Quién compuso «El cascanueces»?|Chaikovski|Stravinski|Prokófiev|Rajmáninov
¿De qué país es originaria la flor de Pascua?|México|Países Bajos|Brasil|China
¿Qué país regala cada año el árbol de Trafalgar Square?|Noruega|Suecia|Finlandia|Canadá
¿Cómo se llama el carbonero que trae regalos en el País Vasco?|Olentzero|Apalpador|Esteru|Anguleru`],
finano: ['🥂 Fin de Año', `
¿De qué provincia es la uva del Vinalopó?|Alicante|Valencia|Murcia|Almería
¿Quién construyó el reloj de la Puerta del Sol?|Losada|Canseco|Breguet|Harrison
¿Qué papa implantó el calendario que usamos?|Gregorio XIII|Pío V|Julio II|León X
¿Qué país es el primero en recibir el Año Nuevo?|Kiribati|Nueva Zelanda|Australia|Japón
¿Con qué pieza termina el Concierto de Año Nuevo de Viena?|Marcha Radetzky|El Danubio azul|Vals del emperador|Marcha turca
¿Qué dios romano da nombre a enero?|Jano|Marte|Juno|Júpiter
¿Cómo llaman los escoceses a la Nochevieja?|Hogmanay|Samhain|Beltane|Ceilidh
¿Cuál de estos años NO fue bisiesto?|1900|2000|1996|1904`],
reyes: ['👑 Reyes', `
¿Qué catedral dice guardar los restos de los Reyes Magos?|Colonia|Milán|Reims|Santiago
¿Qué evangelio canónico habla de los magos de Oriente?|Mateo|Lucas|Marcos|Juan
¿Cuántos magos eran, según ese evangelio?|No lo dice|Tres|Cuatro|Doce
¿Qué ciudad presume de la cabalgata de Reyes más antigua?|Alcoy|Sevilla|Granada|Toledo
¿Qué es la mirra?|Una resina|Una piedra|Un metal|Una especia en grano
¿Quién reparte regalos en Italia la noche de Reyes?|La Befana|Santa Lucía|Krampus|Pulcinella
¿Con qué fiestas romanas se relaciona el origen del roscón?|Saturnales|Lupercales|Bacanales|Floralia
¿Qué significa «epifanía»?|Manifestación|Regalo|Estrella|Viaje`]
};
