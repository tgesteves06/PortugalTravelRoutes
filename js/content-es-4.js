/* Spanish texts, part 4: routes, road tips and legal pages. */
(function () {
  const C = window.CONTENT.es;
  const R = (id, o) => {
    for (const k of ["tagline", "summary", "logistics"]) if (o[k]) C[`routes.${id}.${k}`] = o[k];
    (o.advice || []).forEach((a, i) => (C[`routes.${id}.advice.${i}`] = a));
    for (const [i, t] of Object.entries(o.days || {})) C[`routes.${id}.stops.${i}.daysText`] = t;
  };

  R("lisbon-to-porto", {
    tagline: "Palacios, villas medievales, el Atlántico, una ciudad universitaria y el Duero",
    logistics: "Llegada a Lisboa y salida desde Oporto",
    summary: "Un viaje entre la luz de Lisboa, los palacios de Sintra y las calles medievales de Óbidos. Por el camino, el Atlántico se revela en Nazaré, Coimbra invita a descubrir su herencia universitaria y Aveiro añade canales, moliceiros y sabores dulces. La ruta termina en Oporto, entre las fachadas de la Ribeira, los puentes sobre el Duero y las bodegas de vino de Gaia. Un recorrido que combina patrimonio, paisajes y gastronomía, con tiempo para los pequeños placeres de viajar: pasear por las calles, probar especialidades regionales y disfrutar de la vida local.",
    days: { 2: "Día 3 y mañana del día 4", 4: "Día 4 y mañana del día 5" },
    advice: [
      "Pasa los dos primeros días en Lisboa a pie y en transporte público, y recoge el coche solo al salir de la ciudad.",
      "Las autopistas A8 y A1 hacen el recorrido rápido, pero las carreteras nacionales entre Sintra, Óbidos y Nazaré son más bonitas. La mayoría de las autopistas tienen peajes electrónicos: pide a la empresa de alquiler un dispositivo de peaje.",
      "En Sintra, deja el coche en los aparcamientos fuera del centro o usa el autobús a los palacios: las carreteras de la sierra son estrechas y hay poco aparcamiento.",
      "Reserva con antelación los palacios de Sintra y la Biblioteca Joanina de Coimbra, con hora fija.",
      "Confirma el aparcamiento en el alojamiento de Óbidos, Coimbra y Oporto: los centros históricos tienen calles estrechas y acceso restringido.",
      "Devuelve el coche al llegar a Oporto y descubre la ciudad a pie y en metro.",
      "Lleva calzado cómodo: Lisboa, Coimbra y Oporto son ciudades de cuestas y empedrado."
    ]
  });
  R("wonders-of-the-interior", {
    tagline: "Montañas, aldeas de granito y castillos del Gerês a Lisboa",
    logistics: "Inicio en el Gerês (desde Oporto) y final en Lisboa",
    summary: "Nueve días por el Portugal que pocos turistas conocen: el único parque nacional, las laderas del Duero en Lamego, las montañas más altas, aldeas entre rocas y un pueblo blanco en lo alto de un risco, para terminar en Lisboa.",
    advice: [
      "Recoge el coche en Oporto y devuélvelo en Lisboa: confirma con la empresa de alquiler el cargo por devolverlo en otra ciudad.",
      "Conduce de día en las zonas de montaña. En el Gerês, el Duero y la Serra da Estrela, cuenta con curvas, tramos estrechos y trayectos más lentos de lo que sugieren los kilómetros.",
      "En invierno, comprueba el estado de las carreteras a la Torre antes de subir a la Serra da Estrela: pueden cerrar por la nieve.",
      "En Monsanto y Marvão, deja el coche a la entrada del pueblo y sigue a pie: las calles son empinadas y estrechas.",
      "Llena el depósito antes de los tramos más interiores: en el interior, las gasolineras pueden estar lejos, sobre todo los domingos.",
      "Lleva ropa por capas y un impermeable: el tiempo cambia rápido en la montaña, incluso en verano."
    ]
  });
  R("portuguese-summer", {
    tagline: "De Lisboa al Algarve por playas salvajes y pueblos blancos",
    logistics: "Llegada a Lisboa y salida desde Faro",
    summary: "Doce días de sol, mar y comidas largas. Sal de Lisboa hacia los arrozales de Comporta, sigue la costa alentejana de playa en playa, descubre los pueblos surferos del oeste del Algarve y termina entre acantilados dorados y la tranquila ría de Tavira.",
    advice: [
      "Reserva el alojamiento con tiempo: en julio y agosto la costa se llena y los pueblos pequeños tienen poca oferta.",
      "Elige las carreteras de la costa (N261, N120, N268) en lugar de las autopistas: son más lentas, pero atraviesan los paisajes más bonitos.",
      "A algunas playas se llega por caminos de tierra. Conduce despacio y aparca solo en las zonas señalizadas: la costa es un parque natural protegido.",
      "El Atlántico en la costa oeste es frío y tiene corrientes fuertes. Báñate solo en playas vigiladas y respeta las banderas.",
      "La A22 del Algarve solo tiene peajes electrónicos: alquila el coche con dispositivo de peaje o registra la matrícula.",
      "Lleva protector solar, sombrero y agua en los senderos: hay poca sombra en los acantilados.",
      "Devuelve el coche en Faro, a 30 km de Tavira, y deja margen para el aeropuerto."
    ]
  });
  R("wonders-of-the-north", {
    tagline: "Oporto, el Minho, el Gerês y el Duero vinícola",
    logistics: "Inicio y final en Oporto",
    summary: "Una ruta de 7 días que combina Oporto, la ciudad Invicta, con las ciudades históricas del Minho, la costa, los pueblos junto al Lima, la naturaleza del Gerês y el paisaje del Duero.",
    advice: [
      "Reserva 7 días y 6 noches para conocer los lugares sin prisa, incluido un día completo en el Gerês y otro en el Duero.",
      "Descubre Oporto a pie y en transporte público, y alquila el coche solo al salir de la ciudad.",
      "Elige una base concreta en el Gerês y organiza las visitas cerca, para evitar trayectos largos dentro del parque.",
      "Conduce de día en las zonas de montaña. En el Gerês y el Duero, cuenta con curvas, tramos estrechos y trayectos más lentos de lo que sugieren los kilómetros.",
      "Confirma el aparcamiento y los accesos de los alojamientos, sobre todo en los centros históricos y en las quintas del Duero.",
      "Reserva con antelación las experiencias que más te interesen, como visitas a quintas, catas de vino y paseos en barco. En las catas, organiza transporte o ten un conductor que no beba.",
      "Lleva calzado cómodo, un impermeable y ropa por capas, y adapta los paseos a la previsión del tiempo.",
      "Deja margen para volver al aeropuerto de Oporto y evita un vuelo muy temprano después de la última noche en el Duero."
    ]
  });
  R("secrets-of-the-beiras", {
    tagline: "Ciudades históricas, aldeas de montaña, gastronomía y paisajes del interior",
    logistics: "Inicio y final en Oporto",
    summary: "Una ruta de 7 días que combina ciudades históricas, aldeas de montaña, gastronomía y paisajes del interior: Vila Real y el Alvão, los vinos del Dão en Viseu, la Serra da Estrela, la aldea de pizarra de Piódão y la ciudad universitaria de Coimbra.",
    advice: [
      "Descubre Oporto a pie el primer día y recoge el coche al salir hacia Vila Real.",
      "La A4 y la A24 son rápidas y bonitas, pero las carreteras de montaña a la Serra da Estrela y a Piódão son lentas: cuenta con más tiempo del que sugieren los kilómetros.",
      "La carretera a Piódão es estrecha y sinuosa, con barrancos. Conduce de día y despacio, y evítala con niebla.",
      "En invierno, comprueba las carreteras a la Torre antes de subir: pueden cerrar por nieve o hielo.",
      "Llena el depósito antes de los tramos de montaña y lleva agua y algo de comer.",
      "Reserva con antelación la Biblioteca Joanina de Coimbra y las catas de vino del Dão."
    ]
  });
  R("wonders-of-the-centre", {
    tagline: "Patrimonio religioso y templario, aldeas históricas y ciudades fortificadas",
    logistics: "Inicio y final en Lisboa",
    summary: "Una ruta de 7 días con patrimonio religioso y templario, aldeas históricas, ciudades fortificadas y el patrimonio alentejano de Estremoz y Évora en el regreso a Lisboa.",
    advice: [
      "El día más largo es entre Tomar y Monsanto: sal temprano y para en Abrantes para dividir el trayecto.",
      "Visita Fátima fuera de las grandes peregrinaciones (12–13 de mayo y octubre), cuando las carreteras y los aparcamientos se llenan.",
      "En Monsanto, Marvão y Castelo de Vide, deja el coche a la entrada del pueblo: las calles son empinadas y estrechas.",
      "En verano, el Alentejo es muy caluroso: haz las visitas por la mañana y al final de la tarde y lleva siempre agua.",
      "Llena el depósito antes de los tramos del interior: las gasolineras pueden estar lejos.",
      "El fin de semana, reserva con antelación el Convento de Cristo y los restaurantes de Évora."
    ]
  });
  R("secrets-of-the-south", {
    tagline: "Villas del mármol, el Alqueva y el valle del Guadiana",
    logistics: "Inicio y final en Lisboa",
    summary: "Una ruta de 7 días que atraviesa las villas del mármol, el Alqueva y el valle del Guadiana, y regresa por las llanuras del Baixo Alentejo.",
    advice: [
      "Evita los meses más calurosos (julio y agosto) o haz las visitas por la mañana y al final de la tarde: el interior alentejano puede superar los 40 °C.",
      "Las carreteras son tranquilas y rectas, pero atención a la maquinaria agrícola y a los animales, sobre todo al anochecer.",
      "Llena el depósito en los pueblos más grandes: entre Moura, Serpa y Mértola hay pocas gasolineras.",
      "Reserva con antelación el paseo en barco por el Alqueva y la observación de estrellas.",
      "Muchos pequeños museos y monumentos cierran los lunes y a la hora de comer: comprueba los horarios.",
      "Si visitas bodegas, acordad un conductor que no beba."
    ]
  });
  R("silver-coast", {
    tagline: "Canales, olas gigantes, un pueblo amurallado y palacios rumbo al sur",
    logistics: "Inicio en Aveiro y final en Lisboa",
    summary: "Cinco días por la costa atlántica, de los barcos de colores de Aveiro a las colinas de Lisboa, con dos monasterios Patrimonio Mundial, pueblos surferos y el punto más occidental de Europa por el camino.",
    advice: [
      "Usa las carreteras nacionales junto a la costa en los tramos más bonitos y la A8 cuando necesites ganar tiempo.",
      "Entre octubre y marzo, consulta la previsión de oleaje para Nazaré: los días de olas grandes se anuncian con antelación.",
      "En Sintra, deja el coche en los aparcamientos fuera del centro y usa el autobús a los palacios.",
      "Reserva los palacios de Sintra en línea, con hora fija.",
      "Devuelve el coche al llegar a Lisboa y descubre la ciudad a pie y en transporte público."
    ]
  });
  R("arrabida-and-troia", {
    tagline: "Castillos, moscatel, delfines y playas blancas al sur de Lisboa",
    logistics: "Inicio y final en Lisboa",
    summary: "Cinco días justo al sur de Lisboa: el castillo y los vinos de Palmela, el pescado de Setúbal, la arena blanca de la península de Tróia, los arrozales de Comporta y el pueblo ribereño de Alcácer do Sal.",
    advice: [
      "Para llegar a Tróia, toma el ferry con coche desde Setúbal (unos 30 minutos). Comprueba los horarios y compra el billete con antelación en verano.",
      "Cruza el puente 25 de Abril fuera de las horas punta: el tráfico es intenso los viernes por la tarde y los domingos por la noche.",
      "En verano, el acceso en coche a las playas de la Arrábida está restringido: usa el autobús desde Setúbal o llega muy temprano.",
      "Reserva con antelación el paseo en barco para ver delfines.",
      "Atención a las cigüeñas y a los ciclistas en las carreteras rectas entre Comporta y Alcácer."
    ]
  });
  R("lisbon-and-cascais", {
    tagline: "Dos días en la capital y dos junto al mar",
    logistics: "Inicio y final en Lisboa",
    summary: "Cinco días para conocer Lisboa con calma y después cambiar al mar, en Cascais, con playas, paseo marítimo, el Guincho y la sierra de Sintra cerca. Se puede hacer sin coche, en tren por la costa.",
    advice: [
      "Esta ruta se puede hacer sin coche: el tren Cais do Sodré–Cascais va junto al mar en unos 40 minutos.",
      "Si vas en coche, usa la Marginal (N6) junto al mar en lugar de la A5: es más lenta, pero mucho más bonita.",
      "Aparcar en Lisboa y Cascais es caro y difícil: elige alojamiento con garaje o deja el coche fuera del centro.",
      "Compra en línea las entradas a los monumentos de Belém para evitar colas.",
      "En el Guincho hace mucho viento: lleva una chaqueta incluso en verano."
    ]
  });
  R("douro-getaway", {
    tagline: "Dormir en una quinta y descubrir el valle a su alrededor",
    summary: "Dos días en la región vinícola demarcada más antigua del mundo. Alójate en una quinta entre las terrazas de viñedos y pasa los días en el río, en los miradores y en un palacio barroco.",
    advice: [
      "Las carreteras del Duero son sinuosas y estrechas: conduce de día y cuenta con más tiempo del que sugieren los kilómetros.",
      "En las catas, ten un conductor que no beba o reserva un paseo con transporte.",
      "La vendimia (septiembre) es la época más bonita, pero también la más solicitada: reserva con tiempo."
    ]
  });
  R("cascais-getaway", {
    tagline: "Junto al mar, con Sintra y Colares al lado",
    summary: "Un fin de semana con base en Cascais, con el mar a la puerta y visitas a los palacios de Sintra, los viñedos de Colares, el Cabo da Roca y el Guincho.",
    advice: [
      "La carretera entre Cascais, el Guincho y el Cabo da Roca es bonita, pero tiene mucho tráfico los fines de semana de verano: ve temprano.",
      "En Sintra, deja el coche fuera del centro y reserva los palacios en línea.",
      "Lleva una chaqueta: el viento en el Guincho y en el Cabo da Roca puede ser fuerte incluso en verano."
    ]
  });
  R("sintra-getaway", {
    tagline: "Palacios, bosque y la costa salvaje a su alrededor",
    summary: "Duerme en Sintra y disfruta del pueblo cuando los visitantes del día ya se han ido. Alrededor: un convento escondido, pueblos sobre el mar, el cabo más occidental de Europa, el palacio de Mafra y el pueblo surfero de Ericeira.",
    advice: [
      "Reserva los palacios en línea con hora fija y visita los más concurridos (Pena, Regaleira) a primera hora de la mañana.",
      "Las carreteras de la sierra de Sintra son estrechas y sinuosas, con poco aparcamiento: usa el autobús a los palacios.",
      "Sintra es más fresca y húmeda que Lisboa: lleva una chaqueta."
    ]
  });
  R("arrabida-getaway", {
    tagline: "Quintas, playas de agua turquesa y un paseo en barco por la costa",
    summary: "Una escapada de verano con base en una quinta de Azeitão, para descubrir desde el mar las maravillosas playas de la Arrábida, el pueblo pesquero de Sesimbra y el salvaje Cabo Espichel.",
    advice: [
      "En verano, el acceso en coche a las playas de la Arrábida está restringido: usa el autobús desde Setúbal o llega muy temprano.",
      "La carretera de la sierra junto a la costa es estrecha y sinuosa: conduce despacio y para solo en los lugares señalizados.",
      "Reserva con antelación el paseo en barco y las visitas a las bodegas."
    ]
  });
  R("porto-and-braga", {
    tagline: "Dos días en Oporto y dos en Braga, en el corazón del Minho",
    logistics: "Inicio y final en Oporto",
    summary: "Una escapada tranquila entre dos ciudades: el río, los puentes y las bodegas de Oporto, y los santuarios barrocos, el centro histórico y los paisajes verdes de Braga, con Guimarães por el camino.",
    advice: [
      "Esta escapada se puede hacer sin coche: hay trenes frecuentes entre Oporto (São Bento) y Braga y autobuses a Guimarães.",
      "Si vas en coche, la A3 une Oporto y Braga en unos 45 minutos. Las autopistas tienen peaje.",
      "Confirma el aparcamiento en el alojamiento: los centros históricos de Oporto y Braga tienen acceso restringido."
    ]
  });

  /* Legal pages */
  const S = (k, list) => list.forEach(([h, p], i) => { C[`legal.${k}.sections.${i}.h`] = h; C[`legal.${k}.sections.${i}.p`] = p; });
  C["legal.privacy.updated"] = "Última actualización: diciembre de 2026";
  S("privacy", [
    ["Quiénes somos", "Portugal Travel Routes (portugaltravelroutes.com) es un sitio web de sugerencias de viaje por Portugal. Contacto: {email}."],
    ["Datos que recogemos", "No recogemos datos personales. Este sitio no tiene cuentas de usuario, boletín ni estadísticas de visitas, y no usa cookies. El buzón de sugerencias solo envía el texto que escribas (ver más abajo)."],
    ["Qué se guarda en tu dispositivo", "El idioma que eliges y tus rutas favoritas se guardan solo en tu navegador (almacenamiento local). Nunca los recibimos. Puedes borrarlos eliminando los datos de este sitio en tu navegador."],
    ["Alojamiento del sitio", "El sitio está alojado en GitHub Pages (GitHub, Inc.). Por motivos de seguridad, el servidor puede registrar datos técnicos, como la dirección IP. Consulta la declaración de privacidad de GitHub para más información."],
    ["Enlaces externos y socios", "El sitio tiene enlaces a otros sitios, como Google Maps, Wikimedia Commons y socios de reservas. Al abrirlos, se aplican sus propias políticas de privacidad y de cookies. Los enlaces de socios pueden usar cookies del socio para registrar una reserva."],
    ["Si nos escribes un email", "Usamos tu dirección de email y el mensaje solo para responder, y los borramos cuando ya no son necesarios."],
    ["Buzón de sugerencias", "El buzón de sugerencias envía el texto que escribes y la dirección de la página en la que estás a nuestro email, a través del servicio Web3Forms. No pide tu nombre ni tu email. Como cualquier sitio web, el servicio recibe tu dirección IP para entregar el mensaje y bloquear el spam. No escribas datos personales en la sugerencia. Usamos las sugerencias solo para mejorar las rutas y borramos los emails cuando ya no son necesarios."],
    ["Tus derechos", "Puedes pedir el acceso, la corrección o la eliminación de tus datos escribiendo a {email}. También puedes reclamar ante la autoridad portuguesa de protección de datos (CNPD, www.cnpd.pt)."]
  ]);
  C["legal.affiliates.updated"] = "Última actualización: diciembre de 2026";
  S("affiliates", [
    ["Cómo funcionan los enlaces de socios", "Algunas páginas tienen enlaces de socios, por ejemplo para reservar alojamiento o alquilar un coche. Si reservas a través de estos enlaces, podemos recibir una pequeña comisión, sin ningún coste adicional para ti."],
    ["Nuestras recomendaciones", "Recomendamos los lugares por su interés para el viajero, haya o no colaboración. Los enlaces de socios están identificados como tales."],
    ["Reservas", "Las reservas, los pagos y las cancelaciones se hacen directamente con el socio, según sus condiciones."]
  ]);
})();
