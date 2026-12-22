/* French texts for places, routes and legal pages (merged by js/content-merge.js). Part 1: north. */
window.CONTENT = window.CONTENT || {};
(function () {
  const C = (window.CONTENT.fr = window.CONTENT.fr || {});
  const P = (id, o) => {
    if (o.overview) C[`places.${id}.overview`] = o.overview;
    if (o.text) C[`places.${id}.text`] = o.text;
    for (const t of ["stay", "do", "eat"]) (o[t] || []).forEach(([a, b], i) => { C[`places.${id}.${t}.${i}.t`] = a; C[`places.${id}.${t}.${i}.d`] = b; });
  };
  window.CONTENT._P = window.CONTENT._P || {};
  window.CONTENT._P.fr = P;

  P("porto", {
    overview: "Des collines de granit, des façades d'azulejos et le Douro à ses pieds. Porto se découvre à pied, de la Ribeira aux caves de porto, de l'autre côté du pont, à Gaia.",
    stay: [
      ["Baixa, Aliados et Bolhão", "Une base centrale pour une première visite, avec les principaux sites, des cafés et le métro à deux pas."],
      ["Cedofeita", "Boutiques indépendantes, cafés et galeries. Un bon choix pour flâner à pied, loin des rues les plus fréquentées."],
      ["Boavista", "Mieux pour voyager en voiture : hôtels avec garage et accès faciles, avec le métro pour rejoindre le centre historique."]
    ],
    do: [
      ["Centre historique et Ribeira (une demi-journée)", "La gare de São Bento et ses panneaux d'azulejos, la cathédrale, la tour des Clérigos et la Ribeira au bord du fleuve. Pas besoin de réserver."],
      ["Caves de porto à Gaia (1–2 h)", "Traversez le pont Luís I à pied et visitez une cave avec dégustation. Réservation conseillée, surtout le week-end."],
      ["Foz, Serralves et Matosinhos (jusqu'à 10 km)", "Longez l'embouchure du Douro jusqu'à la mer, visitez le musée et les jardins de Serralves et finissez la journée près de la plage de Matosinhos."]
    ],
    eat: [
      ["Bolhão et Baixa", "Cherchez la cuisine de Porto et les maisons de petiscos : tripes à la mode de Porto, bifanas et la fameuse francesinha."],
      ["Ribeira", "Pour un repas au bord du Douro, face au pont et aux bateaux. Comparez les menus avant de choisir : le quartier est très touristique."],
      ["Matosinhos", "Près de la criée et dans la rue Heróis de França : poisson grillé et fruits de mer, à une courte distance du centre."]
    ]
  });
  P("braga", {
    text: "La capitale religieuse du Portugal. Montez l'escalier baroque du Bom Jesus do Monte, classé à l'UNESCO, et promenez-vous dans le centre historique autour de la cathédrale.",
    overview: "L'une des plus anciennes villes du Portugal, avec un centre historique animé, des églises baroques et le célèbre sanctuaire du Bom Jesus sur la colline.",
    stay: [
      ["Centre historique", "Logez entre la cathédrale et l'Avenida Central pour tout faire à pied, avec cafés et restaurants à la porte."],
      ["Colline du Bom Jesus", "Des hôtels au milieu des arbres, avec vue sur la ville. Plus calme et idéal si vous voyagez en voiture."],
      ["Tourisme rural dans le Minho", "Manoirs et quintas à moins de 20 minutes de la ville, pour des paysages verts et du vinho verde."]
    ],
    do: [
      ["Bom Jesus do Monte (2 h)", "Montez par le funiculaire à eau, le plus ancien du monde encore en service, et redescendez par l'escalier baroque."],
      ["Cathédrale et centre historique (une demi-journée)", "Visitez la plus ancienne cathédrale du Portugal, le jardin des Biscainhos et l'Arco da Porta Nova."],
      ["Sameiro et Guimarães (jusqu'à 20 km)", "Profitez de la vue depuis le sanctuaire du Sameiro et passez un après-midi à Guimarães, berceau du Portugal."]
    ],
    eat: [
      ["Centre historique", "La cuisine du Minho dans des restaurants familiaux : morue à la mode de Braga, rojões et riz au canard."],
      ["Cafés historiques", "Pour un café et une pâtisserie dans l'un des vieux cafés de l'Avenida Central. Goûtez le pudim abade de Priscos."],
      ["Vinho verde", "Demandez un vinho verde de la région avec le repas. Il est léger, frais et accompagne bien la cuisine locale."]
    ]
  });
  P("guimaraes", { text: "Le berceau du Portugal, où naquit le premier roi, Afonso Henriques. Visitez le château et le palais des Ducs, et promenez-vous dans le centre médiéval classé à l'UNESCO." });
  P("viana", {
    overview: "Une ville élégante où le fleuve Lima rejoint l'Atlantique, connue pour son filigrane d'or, ses costumes traditionnels colorés et la vue depuis Santa Luzia.",
    stay: [
      ["Centre historique", "Près de la Praça da República, pour tout faire à pied et profiter de la ville en soirée."],
      ["Colline de Santa Luzia", "Des hôtels au sommet de la colline, avec l'une des plus belles vues du Portugal sur le fleuve et la mer."],
      ["Près de la plage", "Appartements et chambres près de Cabedelo ou de la Praia Norte, pour ceux qui préfèrent la mer et le surf."]
    ],
    do: [
      ["Santa Luzia (1–2 h)", "Montez en funiculaire jusqu'à la basilique et grimpez à la coupole pour voir l'estuaire du Lima."],
      ["Centre historique et navire Gil Eannes (2 h)", "La Praça da República, le musée du Costume et l'ancien navire-hôpital amarré au port."],
      ["Plages et Caminha (jusqu'à 25 km)", "Cabedelo pour le surf et le kitesurf, Moledo pour de longues balades et le bourg de Caminha, à l'embouchure du Minho."]
    ],
    eat: [
      ["Centre historique", "Des restaurants familiaux à la cuisine du Minho : arroz de sarrabulho, morue et viandes grillées."],
      ["Près du port", "Poisson frais et fruits de mer près du port de pêche, avec un vinho verde de la vallée du Lima."],
      ["Douceurs", "Goûtez les bolas de Berlim de Viana, célèbres dans tout le nord, et les pâtisseries conventuelles locales."]
    ]
  });
  P("ponte-de-lima", { text: "L'une des plus anciennes villes du Portugal, avec un pont médiéval sur le Lima et des rives de sable. Promenez-vous au bord du fleuve et goûtez l'arroz de sarrabulho." });
  P("ponte-da-barca", { text: "Un bourg paisible au bord du fleuve, avec un pont du XVe siècle et un joli jardin le long du Lima. La porte d'entrée du parc national de Peneda-Gerês." });
  P("geres", {
    overview: "L'unique parc national du Portugal : montagnes de granit, cascades, chevaux sauvages et villages où le temps semble s'être arrêté.",
    stay: [
      ["Village du Gerês (Termas do Gerês)", "La base la plus pratique, avec hôtels, restaurants et accès facile aux cascades et sentiers du sud du parc."],
      ["Soajo et Lindoso", "Des maisons de pierre restaurées en tourisme rural, près des célèbres greniers. Idéal pour le silence et la nature."],
      ["Retenue de Caniçada", "Hôtels et maisons avec vue sur l'eau, pour se baigner, faire du kayak et des balades en bateau."]
    ],
    do: [
      ["Cascades et bassins naturels (une demi-journée)", "Arado, Tahiti et Portela do Homem. En été, partez tôt : le stationnement est limité et certaines zones ont des règles d'accès."],
      ["Greniers de Soajo et de Lindoso (2 h)", "Des greniers en pierre sur des dalles de granit et le château de Lindoso, deux des lieux les plus photographiés du nord."],
      ["Sentiers et voie romaine (2–4 h)", "Parcourez un tronçon de la voie romaine (Geira) et ses bornes milliaires, ou l'un des sentiers balisés, comme le Trilho da Preguiça."]
    ],
    eat: [
      ["Bœuf barrosã", "La viande de la région est la vedette : posta barrosã grillée au feu de bois, avec pommes de terre et grelos."],
      ["Restaurants de village", "À Soajo, Lindoso et Campo do Gerês, cherchez les petits restaurants familiaux avec chevreau et charcuterie fumée."],
      ["Pique-nique avec vue", "Emportez du pain, du fromage et de la charcuterie de la région pour un pique-nique près d'un bassin ou d'un point de vue."]
    ]
  });
  P("douro", {
    overview: "Des vignes en terrasses le long du fleuve, dans la plus ancienne région viticole délimitée au monde. Un paysage classé à l'UNESCO à savourer lentement, entre points de vue, quintas et fleuve.",
    stay: [
      ["Domaine viticole (quinta)", "Réveillez-vous au milieu des vignes, avec dégustations au chai. Vérifiez l'accès et le stationnement : certaines quintas sont sur des routes en pente raide."],
      ["Pinhão", "Un petit village au bord du fleuve, au cœur de la région, avec la gare et les balades en bateau à la porte."],
      ["Peso da Régua", "Une petite ville avec plus de services et de restaurants, et une bonne base pour combiner le Douro avec Lamego et Vila Real."]
    ],
    do: [
      ["Visite et dégustation dans une quinta (1–2 h)", "Visitez les vignes et le chai et goûtez les vins de Porto et du Douro. Sur réservation."],
      ["Balade en bateau sur le fleuve (1–2 h)", "En rabelo ou en croisière depuis Pinhão ou Régua, pour voir les terrasses depuis l'eau."],
      ["Points de vue et N222 (jusqu'à 20 km)", "Casal de Loivos, São Leonardo de Galafura et la N222 le long du fleuve, entre Régua et Pinhão, l'une des plus belles routes du monde."]
    ],
    eat: [
      ["Déjeuner dans une quinta", "Plusieurs domaines servent des déjeuners avec vue et accords mets et vins. Réservez à l'avance."],
      ["Cuisine régionale", "Chevreau rôti, posta, bola de carne et huile d'olive du Douro dans les restaurants familiaux des villages."],
      ["Au bord du fleuve", "À Pinhão et Régua, choisissez une terrasse au bord du Douro pour un déjeuner tardif ou un verre au coucher du soleil."]
    ]
  });
  P("vila-real", {
    overview: "Une ville de montagne aux portes du Douro, où se trouve la Casa de Mateus baroque, près du parc naturel de l'Alvão.",
    stay: [
      ["Centre-ville", "Pratique pour un court séjour, près des restaurants, de la cathédrale et du point de vue sur la vallée du Corgo."],
      ["Près de la Casa de Mateus", "Des hôtels et maisons d'hôtes plus calmes en périphérie, avec parking et environnement verdoyant."],
      ["Tourisme rural dans l'Alvão", "Des maisons de pierre dans des villages de montagne comme Lamas de Olo, pour la nature et les ciels étoilés."]
    ],
    do: [
      ["Casa de Mateus (1–2 h)", "Un palais baroque avec jardins et bassin miroir, la maison de la célèbre étiquette du Mateus rosé."],
      ["Fisgas de Ermelo (jusqu'à 30 km)", "L'une des plus hautes cascades du Portugal, dans le parc naturel de l'Alvão. Prévoyez de bonnes chaussures de marche."],
      ["Poterie noire de Bisalhães", "Cherchez la poterie noire de Bisalhães, patrimoine immatériel de l'humanité, fabriquée dans le village du même nom."]
    ],
    eat: [
      ["Cristas de galo", "La pâtisserie la plus célèbre de la ville, fourrée aux œufs et aux amandes. Goûtez-la dans une pâtisserie traditionnelle."],
      ["Cuisine de Trás-os-Montes", "Chevreau, posta et charcuterie fumée dans les restaurants du centre."],
      ["Vins du Douro", "Vila Real est aux portes du Douro : demandez un rouge de la région ou un porto au dessert."]
    ]
  });
  P("lamego", {
    overview: "Une ville noble aux portes du Douro, couronnée par l'escalier baroque de Nossa Senhora dos Remédios et connue pour son vin pétillant et son jambon.",
    stay: [
      ["Centre historique", "Près de la cathédrale et du bas de l'escalier du sanctuaire, pour tout visiter à pied."],
      ["Quintas des environs", "Des domaines avec vue sur les vignes, entre Lamego et le Douro."],
      ["Régua, à 12 km", "Une alternative au bord du fleuve, avec plus de choix d'hôtels."]
    ],
    do: [
      ["Sanctuaire de Nossa Senhora dos Remédios (1–2 h)", "Montez les 686 marches ornées d'azulejos et de fontaines, ou montez en voiture et redescendez à pied."],
      ["Caves de vin pétillant (1 h)", "Visitez l'une des caves de pétillant de Lamego, avec dégustation. Réservation conseillée."],
      ["Ucanha et Salzedas (jusqu'à 20 km)", "Un pont fortifié médiéval et un monastère cistercien dans la vallée du Varosa."]
    ],
    eat: [
      ["Jambon et bola de Lamego", "Goûtez le jambon et la bola de Lamego, un pain fourré à la viande, dans les cafés du centre."],
      ["Restaurants régionaux", "Chevreau rôti et plats des montagnes du Douro et de la Beira."],
      ["Vins du Douro", "Accompagnez le repas d'un rouge du Douro ou du pétillant de la région."]
    ]
  });
  P("viseu", {
    text: "La ville-jardin de la région du Dão, avec une belle place de la cathédrale et le musée Grão Vasco. Une bonne halte déjeuner : veau de Lafões et un verre de rouge du Dão.",
    overview: "La ville-jardin de la région du Dão, avec un centre historique soigné, le musée Grão Vasco et un rythme de vie paisible.",
    stay: [
      ["Centre historique", "Près de la cathédrale et de la Rua Direita, pour profiter de la ville à pied."],
      ["Quintas du Dão", "De l'œnotourisme dans des domaines autour de la ville, avec dégustations et vue sur les vignes."],
      ["Près du parc de Fontelo", "Des hôtels plus calmes avec parking, à deux pas du centre."]
    ],
    do: [
      ["Cathédrale et musée Grão Vasco (2 h)", "La place de la cathédrale et le musée consacré à Vasco Fernandes, maître de l'école de Viseu."],
      ["Dégustation de vins du Dão (1–2 h)", "Visitez une quinta ou le Solar do Vinho do Dão. Réservation conseillée."],
      ["Ecopista do Dão (jusqu'à 20 km)", "Une voie verte pour le vélo et la marche sur une ancienne ligne de chemin de fer, entre pinèdes et villages."]
    ],
    eat: [
      ["Veau de Lafões", "Le veau de la région, rôti au four, est incontournable dans les restaurants du centre."],
      ["Rua Direita et alentours", "Petits restaurants et tascas dans les vieilles rues de la ville."],
      ["Viriatos et vin du Dão", "Goûtez la pâtisserie viriato et terminez le repas avec un verre de Dão."]
    ]
  });
  P("mateus", { text: "Un palais baroque avec jardins et bassin miroir, la maison qui figure sur l'étiquette du célèbre Mateus rosé." });
  P("regua", { text: "Embarquez sur un rabelo, le bateau qui transportait les fûts de porto sur le fleuve, pour une croisière entre Régua et Pinhão." });
  P("sao-salvador", { text: "De petites chapelles sur une colline au-dessus d'un méandre du Douro, avec l'une des plus belles vues sur la vallée." });
  P("coa", { text: "Un art rupestre paléolithique en plein air, gravé il y a plus de 20 000 ans et classé à l'UNESCO. Les visites guidées se font sur réservation." });
})();
