/* Spanish texts for places, routes and legal pages (merged by js/content-merge.js). */
window.CONTENT = window.CONTENT || {};
(function () {
  const C = (window.CONTENT.es = window.CONTENT.es || {});
  // P(placeId, { overview, text, stay: [[title, text] x3], do: [...], eat: [...] })
  const P = (id, o) => {
    if (o.overview) C[`places.${id}.overview`] = o.overview;
    if (o.text) C[`places.${id}.text`] = o.text;
    for (const t of ["stay", "do", "eat"]) (o[t] || []).forEach(([a, b], i) => { C[`places.${id}.${t}.${i}.t`] = a; C[`places.${id}.${t}.${i}.d`] = b; });
  };
  window.CONTENT._P = window.CONTENT._P || {};
  window.CONTENT._P.es = P;

  /* ------------------------------------------------------------ NORTH */
  P("porto", {
    overview: "Colinas de granito, fachadas de azulejo y el Duero a sus pies. Oporto se descubre a pie, de la Ribeira a las bodegas de vino de Oporto, al otro lado del puente, en Gaia.",
    stay: [
      ["Baixa, Aliados y Bolhão", "Una base céntrica para una primera visita, con los principales lugares de interés, cafés y el metro a pocos pasos."],
      ["Cedofeita", "Comercio independiente, cafés y galerías. Buena opción para quien prefiere pasear a pie, lejos de las calles más concurridas."],
      ["Boavista", "Mejor para quien viaja en coche: hoteles con garaje y accesos fáciles, usando el metro para llegar al centro histórico."]
    ],
    do: [
      ["Centro histórico y Ribeira (medio día)", "La estación de São Bento y sus paneles de azulejos, la Catedral, la Torre de los Clérigos y la Ribeira junto al río. No hace falta reservar."],
      ["Bodegas de vino de Oporto en Gaia (1–2 h)", "Cruza a pie el puente Luís I y visita una bodega con cata. Reserva recomendada, sobre todo el fin de semana."],
      ["Foz, Serralves y Matosinhos (hasta 10 km)", "Pasea junto a la desembocadura del Duero hasta el mar, visita el museo y los jardines de Serralves y termina el día junto a la playa de Matosinhos."]
    ],
    eat: [
      ["Bolhão y Baixa", "Busca cocina de Oporto y casas de tapas: callos a la moda de Oporto, bifanas y la famosa francesinha."],
      ["Ribeira", "Para comer junto al Duero, con vistas al puente y a los barcos. Compara cartas antes de elegir, porque es una zona muy turística."],
      ["Matosinhos", "Junto a la lonja y en la Rua Heróis de França: pescado a la brasa y marisco, a poca distancia del centro."]
    ]
  });
  P("braga", {
    text: "La capital religiosa de Portugal. Sube la escalinata barroca del Bom Jesus do Monte, Patrimonio Mundial, y pasea por el centro histórico alrededor de la Catedral.",
    overview: "Una de las ciudades más antiguas de Portugal, con un centro histórico animado, iglesias barrocas y el famoso santuario del Bom Jesus en lo alto del monte.",
    stay: [
      ["Centro histórico", "Alójate entre la Catedral y la Avenida Central para hacerlo todo a pie, con cafés y restaurantes a la puerta."],
      ["Monte del Bom Jesus", "Hoteles entre los árboles, con vistas sobre la ciudad. Más tranquilo e ideal si viajas en coche."],
      ["Turismo rural en el Minho", "Casas señoriales y quintas a menos de 20 minutos de la ciudad, para paisajes verdes y vinho verde."]
    ],
    do: [
      ["Bom Jesus do Monte (2 h)", "Sube en el funicular movido por agua, el más antiguo del mundo en funcionamiento, y baja por la escalinata barroca."],
      ["Catedral y centro histórico (medio día)", "Visita la catedral más antigua de Portugal, el jardín de los Biscainhos y el Arco da Porta Nova."],
      ["Sameiro y Guimarães (hasta 20 km)", "Disfruta de la vista desde el santuario del Sameiro y pasa una tarde en Guimarães, la cuna de Portugal."]
    ],
    eat: [
      ["Centro histórico", "Cocina del Minho en restaurantes familiares: bacalao a la Braga, rojões y arroz de pato."],
      ["Cafés históricos", "Para un café y un dulce en uno de los cafés antiguos de la Avenida Central. Prueba el pudim abade de Priscos."],
      ["Vinho verde", "Pide un vinho verde de la región con la comida. Es ligero, fresco y acompaña bien la cocina local."]
    ]
  });
  P("guimaraes", { text: "La cuna de Portugal, donde nació el primer rey, Afonso Henriques. Visita el castillo y el Palacio de los Duques y pasea por el centro medieval, Patrimonio Mundial." });
  P("viana", {
    overview: "Una ciudad elegante donde el río Lima se encuentra con el Atlántico, conocida por la filigrana de oro, sus trajes tradicionales de colores y la vista desde Santa Luzia.",
    stay: [
      ["Centro histórico", "Junto a la Praça da República, para hacerlo todo a pie y disfrutar de la ciudad al atardecer."],
      ["Monte de Santa Luzia", "Hoteles en lo alto del monte, con una de las vistas más bonitas de Portugal sobre el río y el mar."],
      ["Junto a la playa", "Apartamentos y alojamientos cerca de Cabedelo o de la Praia Norte, para quien prefiere el mar y el surf."]
    ],
    do: [
      ["Santa Luzia (1–2 h)", "Sube en funicular hasta la basílica y llega a la cúpula para ver el estuario del Lima."],
      ["Centro histórico y buque Gil Eannes (2 h)", "La Praça da República, el Museo del Traje y el antiguo buque hospital amarrado en el puerto."],
      ["Playas y Caminha (hasta 25 km)", "Cabedelo para surf y kitesurf, Moledo para largos paseos y el pueblo de Caminha, en la desembocadura del Miño."]
    ],
    eat: [
      ["Centro histórico", "Restaurantes familiares con cocina del Minho: arroz de sarrabulho, bacalao y carnes a la brasa."],
      ["Junto al puerto", "Pescado fresco y marisco cerca del puerto pesquero, con vinho verde del valle del Lima."],
      ["Dulces", "Prueba las bolas de Berlín de Viana, famosas en todo el norte, y la repostería conventual local."]
    ]
  });
  P("ponte-de-lima", { text: "Una de las villas más antiguas de Portugal, con un puente medieval sobre el río Lima y orillas de arena. Pasea junto al río y prueba el arroz de sarrabulho." });
  P("ponte-da-barca", { text: "Una villa tranquila junto al río, con un puente del siglo XV y un bonito jardín junto al Lima. La puerta de entrada al Parque Nacional da Peneda-Gerês." });
  P("geres", {
    overview: "El único parque nacional de Portugal: montañas de granito, cascadas, caballos salvajes y aldeas donde el tiempo parece haberse detenido.",
    stay: [
      ["Villa del Gerês (Termas do Gerês)", "La base más práctica, con hoteles, restaurantes y acceso fácil a las cascadas y senderos del sur del parque."],
      ["Soajo y Lindoso", "Casas de piedra convertidas en turismo rural, junto a los famosos hórreos. Ideal para silencio y naturaleza."],
      ["Embalse de Caniçada", "Hoteles y casas con vistas al agua, para bañarse, hacer kayak y paseos en barco."]
    ],
    do: [
      ["Cascadas y pozas (medio día)", "Arado, Tahiti y Portela do Homem. En verano, ve temprano: el aparcamiento es limitado y algunas zonas tienen normas de acceso."],
      ["Hórreos de Soajo y Lindoso (2 h)", "Hórreos de piedra sobre losas de granito y el castillo de Lindoso, dos de los lugares más fotografiados del norte."],
      ["Senderos y calzada romana (2–4 h)", "Recorre un tramo de la Geira romana con sus miliarios o uno de los senderos señalizados, como el Trilho da Preguiça."]
    ],
    eat: [
      ["Carne barrosã", "La carne de la región es la estrella: posta barrosã a la brasa, con patatas y grelos."],
      ["Restaurantes de aldea", "En Soajo, Lindoso y Campo do Gerês, busca pequeños restaurantes familiares con cabrito y embutidos ahumados."],
      ["Pícnic con vistas", "Lleva pan, queso y embutidos de la región para un pícnic junto a una poza o un mirador."]
    ]
  });
  P("douro", {
    overview: "Terrazas de viñedos a lo largo del río, en la región vinícola demarcada más antigua del mundo. Un paisaje Patrimonio Mundial para disfrutar sin prisa, entre miradores, quintas y el río.",
    stay: [
      ["Quinta vinícola", "Despierta entre viñedos, con catas en la bodega. Confirma el acceso y el aparcamiento, porque algunas quintas están en carreteras empinadas."],
      ["Pinhão", "Un pequeño pueblo junto al río, en el corazón de la región, con la estación de tren y los paseos en barco a la puerta."],
      ["Peso da Régua", "Una pequeña ciudad con más servicios y restaurantes, y una buena base para combinar el Duero con Lamego y Vila Real."]
    ],
    do: [
      ["Visita y cata en una quinta (1–2 h)", "Visita los viñedos y la bodega y prueba vinos de Oporto y del Duero. Requiere reserva."],
      ["Paseo en barco por el río (1–2 h)", "Barco rabelo o crucero desde Pinhão o Régua, para ver las terrazas desde el río."],
      ["Miradores y la N222 (hasta 20 km)", "Casal de Loivos, São Leonardo de Galafura y la N222 junto al río, entre Régua y Pinhão, una de las carreteras más bonitas del mundo."]
    ],
    eat: [
      ["Comida en una quinta", "Varias quintas sirven comidas con vistas y vinos para acompañar. Reserva con antelación."],
      ["Cocina regional", "Cabrito asado, posta, bola de carne y aceite del Duero en los restaurantes familiares de los pueblos."],
      ["Junto al río", "En Pinhão y Régua, elige una terraza junto al Duero para una comida tardía o una copa al atardecer."]
    ]
  });
  P("vila-real", {
    overview: "Una ciudad de montaña a las puertas del Duero, donde se encuentra la barroca Casa de Mateus, cerca del Parque Natural del Alvão.",
    stay: [
      ["Centro de la ciudad", "Práctico para una estancia corta, cerca de restaurantes, de la catedral y del mirador sobre el valle del Corgo."],
      ["Junto a la Casa de Mateus", "Hoteles y alojamientos más tranquilos en las afueras, con aparcamiento y entorno verde."],
      ["Turismo rural en el Alvão", "Casas de piedra en aldeas de montaña como Lamas de Olo, para naturaleza y cielos estrellados."]
    ],
    do: [
      ["Casa de Mateus (1–2 h)", "Palacio barroco con jardines y un estanque espejo, la casa de la famosa etiqueta del Mateus Rosé."],
      ["Fisgas de Ermelo (hasta 30 km)", "Una de las cascadas más altas de Portugal, en el Parque Natural del Alvão. Lleva calzado adecuado para caminar."],
      ["Cerámica negra de Bisalhães", "Busca la loza negra de Bisalhães, Patrimonio Inmaterial de la Humanidad, hecha en la aldea del mismo nombre."]
    ],
    eat: [
      ["Cristas de galo", "El dulce más famoso de la ciudad, relleno de huevo y almendra. Pruébalo en una de las pastelerías tradicionales."],
      ["Cocina de Trás-os-Montes", "Cabrito, posta y embutidos ahumados en los restaurantes del centro."],
      ["Vinos del Duero", "Vila Real está a las puertas del Duero: pide un tinto de la región o un oporto con el postre."]
    ]
  });
  P("lamego", {
    overview: "Una ciudad señorial a las puertas del Duero, coronada por la escalinata barroca de Nossa Senhora dos Remédios y conocida por su espumoso y su jamón.",
    stay: [
      ["Centro histórico", "Cerca de la Catedral y del inicio de la escalinata del santuario, para recorrerlo todo a pie."],
      ["Quintas de los alrededores", "Quintas con vistas sobre los viñedos, entre Lamego y el río Duero."],
      ["Régua, a 12 km", "Alternativa junto al río, con más oferta de hoteles."]
    ],
    do: [
      ["Santuario de Nossa Senhora dos Remédios (1–2 h)", "Sube los 686 escalones decorados con azulejos y fuentes, o sube en coche y baja a pie."],
      ["Bodegas de espumoso (1 h)", "Visita una de las bodegas de espumoso de Lamego, con cata. Reserva recomendada."],
      ["Ucanha y Salzedas (hasta 20 km)", "Un puente fortificado medieval y un monasterio cisterciense en el valle del Varosa."]
    ],
    eat: [
      ["Jamón y bola de Lamego", "Prueba el jamón y la bola de Lamego, un pan relleno de carne, en los cafés del centro."],
      ["Restaurantes regionales", "Cabrito asado y platos de las sierras del Duero y de la Beira."],
      ["Vinos del Duero", "Acompaña la comida con un tinto del Duero o con el espumoso de la región."]
    ]
  });
  P("viseu", {
    text: "La ciudad jardín de la región del Dão, con una bonita plaza de la Catedral y el Museo Grão Vasco. Buena parada para comer: ternera de Lafões y una copa de tinto del Dão.",
    overview: "La ciudad jardín de la región del Dão, con un centro histórico cuidado, el Museo Grão Vasco y un ritmo de vida tranquilo.",
    stay: [
      ["Centro histórico", "Cerca de la Catedral y de la Rua Direita, para disfrutar de la ciudad a pie."],
      ["Quintas del Dão", "Enoturismo en quintas alrededor de la ciudad, con catas y vistas a los viñedos."],
      ["Junto al parque de Fontelo", "Hoteles más tranquilos y con aparcamiento, a poca distancia del centro."]
    ],
    do: [
      ["Catedral y Museo Grão Vasco (2 h)", "La plaza de la Catedral y el museo con la pintura de Vasco Fernandes, maestro de la escuela de Viseu."],
      ["Cata de vinos del Dão (1–2 h)", "Visita una quinta o el Solar do Vinho do Dão. Reserva recomendada."],
      ["Ecopista do Dão (hasta 20 km)", "Un recorrido para bicicleta y caminata por una antigua línea de tren, entre pinares y aldeas."]
    ],
    eat: [
      ["Ternera de Lafões", "La ternera de la región, asada al horno, es imprescindible en los restaurantes del centro."],
      ["Rua Direita y alrededores", "Pequeños restaurantes y tascas en las calles antiguas de la ciudad."],
      ["Viriatos y vino del Dão", "Prueba el dulce viriato y termina la comida con una copa de Dão."]
    ]
  });
  P("mateus", { text: "Un palacio barroco con jardines y un estanque espejo, la casa que aparece en la etiqueta del famoso Mateus Rosé." });
  P("regua", { text: "Sube a un barco rabelo, el barco que llevaba los barriles de vino de Oporto río abajo, para un crucero entre Régua y Pinhão." });
  P("sao-salvador", { text: "Pequeñas capillas en un monte sobre una curva del Duero, con una de las vistas más amplias del valle." });
  P("coa", { text: "Arte rupestre paleolítico al aire libre, grabado hace más de 20 000 años y Patrimonio Mundial. Las visitas guiadas requieren reserva." });
})();
