/* French texts, part 4: routes, road tips and legal pages. */
(function () {
  const C = window.CONTENT.fr;
  const R = (id, o) => {
    for (const k of ["tagline", "summary", "logistics"]) if (o[k]) C[`routes.${id}.${k}`] = o[k];
    (o.advice || []).forEach((a, i) => (C[`routes.${id}.advice.${i}`] = a));
    for (const [i, t] of Object.entries(o.days || {})) C[`routes.${id}.stops.${i}.daysText`] = t;
  };

  R("lisbon-to-porto", {
    tagline: "Palais, villes médiévales, l'Atlantique, une ville universitaire et le Douro",
    logistics: "Arrivée à Lisbonne et départ de Porto",
    summary: "Un voyage entre la lumière de Lisbonne, les palais de Sintra et les ruelles médiévales d'Óbidos. En chemin, l'Atlantique se révèle à Nazaré, Coimbra invite à découvrir son héritage universitaire et Aveiro ajoute des canaux, des moliceiros et des saveurs sucrées. L'itinéraire se termine à Porto, entre les façades de la Ribeira, les ponts sur le Douro et les caves de Gaia. Un parcours qui associe patrimoine, paysages et gastronomie, avec du temps pour les petits plaisirs du voyage : flâner dans les rues, goûter les spécialités régionales et profiter de la vie locale.",
    days: { 2: "Jour 3 et matinée du jour 4", 4: "Jour 4 et matinée du jour 5" },
    advice: [
      "Passez les deux premiers jours à Lisbonne à pied et en transports en commun, et ne prenez la voiture qu'en quittant la ville.",
      "Les autoroutes A8 et A1 rendent le trajet rapide, mais les routes nationales entre Sintra, Óbidos et Nazaré sont plus belles. La plupart des autoroutes ont des péages électroniques : demandez un badge de péage au loueur.",
      "À Sintra, laissez la voiture dans les parkings hors du centre ou prenez le bus pour les palais : les routes de la montagne sont étroites et les places rares.",
      "Réservez à l'avance les palais de Sintra et la bibliothèque Joanina de Coimbra, avec un créneau horaire.",
      "Vérifiez le stationnement de votre hébergement à Óbidos, Coimbra et Porto : les centres historiques ont des rues étroites et un accès limité.",
      "Rendez la voiture en arrivant à Porto et découvrez la ville à pied et en métro.",
      "Portez des chaussures confortables : Lisbonne, Coimbra et Porto sont des villes de pentes et de pavés."
    ]
  });
  R("wonders-of-the-interior", {
    tagline: "Montagnes, villages de granit et châteaux, du Gerês à Lisbonne",
    logistics: "Départ du Gerês (depuis Porto) et arrivée à Lisbonne",
    summary: "Neuf jours dans le Portugal que peu de touristes connaissent : l'unique parc national, les coteaux du Douro à Lamego, les plus hautes montagnes, des villages entre les rochers et un village blanc perché sur une falaise, avant de finir à Lisbonne.",
    advice: [
      "Prenez la voiture à Porto et rendez-la à Lisbonne : vérifiez auprès du loueur les frais d'abandon dans une autre ville.",
      "Roulez de jour en montagne. Dans le Gerês, le Douro et la Serra da Estrela, attendez-vous à des virages, des passages étroits et des trajets plus lents que ne le laissent penser les kilomètres.",
      "En hiver, vérifiez l'état des routes vers la Torre avant de monter dans la Serra da Estrela : elles peuvent fermer à cause de la neige.",
      "À Monsanto et à Marvão, laissez la voiture à l'entrée du village et continuez à pied : les rues sont raides et étroites.",
      "Faites le plein avant les tronçons les plus isolés : à l'intérieur du pays, les stations-service peuvent être éloignées, surtout le dimanche.",
      "Emportez des vêtements chauds et un imperméable : le temps change vite en montagne, même en été."
    ]
  });
  R("portuguese-summer", {
    tagline: "De Lisbonne à l'Algarve par des plages sauvages et des villages blancs",
    logistics: "Arrivée à Lisbonne et départ de Faro",
    summary: "Douze jours de soleil, de mer et de longs déjeuners. Quittez Lisbonne pour les rizières de Comporta, suivez la côte de l'Alentejo de plage en plage, découvrez les villages de surfeurs de l'ouest de l'Algarve et terminez entre falaises dorées et la lagune paisible de Tavira.",
    advice: [
      "Réservez l'hébergement tôt : en juillet et en août, la côte se remplit et les petits villages ont peu de choix.",
      "Choisissez les routes côtières (N261, N120, N268) plutôt que les autoroutes : elles sont plus lentes, mais traversent les plus beaux paysages.",
      "Certaines plages se rejoignent par des chemins de terre. Roulez doucement et ne vous garez que dans les zones prévues : la côte est un parc naturel protégé.",
      "Sur la côte ouest, l'Atlantique est froid et les courants sont forts. Ne vous baignez que sur les plages surveillées et respectez les drapeaux.",
      "L'A22 en Algarve n'a que des péages électroniques : louez la voiture avec un badge ou enregistrez votre plaque.",
      "Emportez crème solaire, chapeau et eau sur les sentiers : il y a peu d'ombre sur les falaises.",
      "Rendez la voiture à Faro, à 30 km de Tavira, et prévoyez de la marge pour l'aéroport."
    ]
  });
  R("wonders-of-the-north", {
    tagline: "Porto, le Minho, le Gerês et la vallée viticole du Douro",
    logistics: "Départ et arrivée à Porto",
    summary: "Un itinéraire de 7 jours qui associe Porto, la ville « Invicta », aux villes historiques du Minho, à la côte, aux bourgs le long du Lima, à la nature du Gerês et aux paysages du Douro.",
    advice: [
      "Prévoyez 7 jours et 6 nuits pour découvrir les lieux sans vous presser, dont une journée complète dans le Gerês et une autre dans le Douro.",
      "Découvrez Porto à pied et en transports en commun, et ne louez la voiture qu'en quittant la ville.",
      "Choisissez une base précise dans le Gerês et organisez les visites à proximité, pour éviter de longs trajets dans le parc.",
      "Roulez de jour en montagne. Dans le Gerês et le Douro, attendez-vous à des virages, des passages étroits et des trajets plus lents que ne le laissent penser les kilomètres.",
      "Vérifiez le stationnement et l'accès des hébergements, surtout dans les centres historiques et les quintas du Douro.",
      "Réservez à l'avance les expériences qui vous tiennent à cœur, comme les visites de quintas, les dégustations et les balades en bateau. Pour les dégustations, prévoyez un transport ou un conducteur qui ne boit pas.",
      "Emportez de bonnes chaussures, un imperméable et des vêtements à superposer, et adaptez les balades à la météo.",
      "Prévoyez de la marge pour le retour à l'aéroport de Porto et évitez un vol très matinal après la dernière nuit dans le Douro."
    ]
  });
  R("secrets-of-the-beiras", {
    tagline: "Villes historiques, villages de montagne, gastronomie et paysages de l'intérieur",
    logistics: "Départ et arrivée à Porto",
    summary: "Un itinéraire de 7 jours qui associe villes historiques, villages de montagne, gastronomie et paysages de l'intérieur : Vila Real et l'Alvão, les vins du Dão à Viseu, la Serra da Estrela, le village de schiste de Piódão et la ville universitaire de Coimbra.",
    advice: [
      "Découvrez Porto à pied le premier jour et prenez la voiture en partant vers Vila Real.",
      "L'A4 et l'A24 sont rapides et belles, mais les routes de montagne vers la Serra da Estrela et Piódão sont lentes : comptez plus de temps que ne le laissent penser les kilomètres.",
      "La route de Piódão est étroite et sinueuse, au bord de ravins. Roulez de jour, doucement, et évitez-la par temps de brouillard.",
      "En hiver, vérifiez les routes vers la Torre avant de monter : elles peuvent fermer à cause de la neige ou du verglas.",
      "Faites le plein avant les tronçons de montagne et emportez de l'eau et de quoi manger.",
      "Réservez à l'avance la bibliothèque Joanina de Coimbra et les dégustations de vins du Dão."
    ]
  });
  R("wonders-of-the-centre", {
    tagline: "Patrimoine religieux et templier, villages historiques et villes fortifiées",
    logistics: "Départ et arrivée à Lisbonne",
    summary: "Un itinéraire de 7 jours entre patrimoine religieux et templier, villages historiques et villes fortifiées, avec le patrimoine de l'Alentejo à Estremoz et Évora sur le chemin du retour vers Lisbonne.",
    advice: [
      "La journée la plus longue est entre Tomar et Monsanto : partez tôt et faites une pause à Abrantes.",
      "Visitez Fátima en dehors des grands pèlerinages (12–13 mai et octobre), quand les routes et les parkings sont saturés.",
      "À Monsanto, Marvão et Castelo de Vide, laissez la voiture à l'entrée du village : les rues sont raides et étroites.",
      "En été, il fait très chaud en Alentejo : visitez le matin et en fin d'après-midi, et ayez toujours de l'eau.",
      "Faites le plein avant les tronçons de l'intérieur : les stations-service peuvent être éloignées.",
      "Le week-end, réservez à l'avance le couvent du Christ et les restaurants d'Évora."
    ]
  });
  R("secrets-of-the-south", {
    tagline: "Villes du marbre, le lac d'Alqueva et la vallée du Guadiana",
    logistics: "Départ et arrivée à Lisbonne",
    summary: "Un itinéraire de 7 jours à travers les villes du marbre, le lac d'Alqueva et la vallée du Guadiana, avec un retour par les plaines du Baixo Alentejo.",
    advice: [
      "Évitez les mois les plus chauds (juillet et août) ou visitez le matin et en fin d'après-midi : l'intérieur de l'Alentejo peut dépasser 40 °C.",
      "Les routes sont calmes et droites, mais attention aux engins agricoles et aux animaux, surtout à la tombée de la nuit.",
      "Faites le plein dans les villes les plus grandes : entre Moura, Serpa et Mértola, les stations-service sont rares.",
      "Réservez à l'avance la balade en bateau sur l'Alqueva et l'observation des étoiles.",
      "Beaucoup de petits musées et monuments ferment le lundi et à l'heure du déjeuner : vérifiez les horaires.",
      "Si vous visitez des caves, prévoyez un conducteur qui ne boit pas."
    ]
  });
  R("silver-coast", {
    tagline: "Canaux, vagues géantes, village fortifié et palais en route vers le sud",
    logistics: "Départ d'Aveiro et arrivée à Lisbonne",
    summary: "Cinq jours le long de la côte atlantique, des bateaux colorés d'Aveiro aux collines de Lisbonne, avec deux monastères classés à l'UNESCO, des villages de surf et le point le plus occidental de l'Europe en chemin.",
    advice: [
      "Prenez les routes nationales le long de la côte pour les plus beaux tronçons et l'A8 quand vous devez gagner du temps.",
      "D'octobre à mars, consultez les prévisions de houle pour Nazaré : les jours de grosses vagues sont annoncés à l'avance.",
      "À Sintra, laissez la voiture dans les parkings hors du centre et prenez le bus pour les palais.",
      "Réservez les palais de Sintra en ligne, avec un créneau horaire.",
      "Rendez la voiture en arrivant à Lisbonne et découvrez la ville à pied et en transports en commun."
    ]
  });
  R("arrabida-and-troia", {
    tagline: "Châteaux, moscatel, dauphins et plages blanches au sud de Lisbonne",
    logistics: "Départ et arrivée à Lisbonne",
    summary: "Cinq jours juste au sud de Lisbonne : le château et les vins de Palmela, le poisson de Setúbal, le sable blanc de la presqu'île de Tróia, les rizières de Comporta et la ville fluviale d'Alcácer do Sal.",
    advice: [
      "Pour rejoindre Tróia, prenez le ferry avec la voiture depuis Setúbal (environ 30 minutes). Vérifiez les horaires et achetez le billet à l'avance en été.",
      "Traversez le pont du 25 Avril en dehors des heures de pointe : la circulation est dense le vendredi après-midi et le dimanche soir.",
      "En été, l'accès en voiture aux plages de l'Arrábida est limité : prenez la navette depuis Setúbal ou arrivez très tôt.",
      "Réservez à l'avance la sortie en bateau pour voir les dauphins.",
      "Attention aux cigognes et aux cyclistes sur les routes droites entre Comporta et Alcácer."
    ]
  });
  R("lisbon-and-cascais", {
    tagline: "Deux jours dans la capitale et deux au bord de la mer",
    logistics: "Départ et arrivée à Lisbonne",
    summary: "Cinq jours pour découvrir Lisbonne tranquillement puis rejoindre la mer à Cascais, avec ses plages, sa promenade, le Guincho et la serra de Sintra à proximité. Faisable sans voiture, en train le long de la côte.",
    advice: [
      "Cet itinéraire se fait sans voiture : le train Cais do Sodré–Cascais longe la mer en 40 minutes environ.",
      "En voiture, prenez la route du bord de mer (N6) plutôt que l'A5 : elle est plus lente, mais bien plus belle.",
      "Se garer à Lisbonne et à Cascais est cher et difficile : choisissez un hébergement avec garage ou laissez la voiture hors du centre.",
      "Achetez en ligne les billets des monuments de Belém pour éviter les files.",
      "Le Guincho est très venté : emportez une veste, même en été."
    ]
  });
  R("douro-getaway", {
    tagline: "Dormir dans un domaine viticole et explorer la vallée autour",
    summary: "Deux jours dans la plus ancienne région viticole délimitée au monde. Séjournez dans une quinta au milieu des vignes en terrasses et passez vos journées sur le fleuve, aux points de vue et dans un palais baroque.",
    advice: [
      "Les routes du Douro sont sinueuses et étroites : roulez de jour et comptez plus de temps que ne le laissent penser les kilomètres.",
      "Pour les dégustations, prévoyez un conducteur qui ne boit pas ou réservez une excursion avec transport.",
      "Les vendanges (septembre) sont la plus belle période, mais aussi la plus demandée : réservez tôt."
    ]
  });
  R("cascais-getaway", {
    tagline: "Au bord de la mer, avec Sintra et Colares à deux pas",
    summary: "Un week-end avec Cascais pour base, la mer à la porte et des visites aux palais de Sintra, aux vignes de Colares, au Cabo da Roca et au Guincho.",
    advice: [
      "La route entre Cascais, le Guincho et le Cabo da Roca est belle, mais très fréquentée les week-ends d'été : partez tôt.",
      "À Sintra, laissez la voiture hors du centre et réservez les palais en ligne.",
      "Emportez une veste : le vent au Guincho et au Cabo da Roca peut être fort, même en été."
    ]
  });
  R("sintra-getaway", {
    tagline: "Palais, forêt et côte sauvage tout autour",
    summary: "Dormez à Sintra et profitez du village une fois les visiteurs de la journée partis. Tout autour : un couvent caché, des villages au-dessus de la mer, le cap le plus occidental d'Europe, le palais de Mafra et le village de surf d'Ericeira.",
    advice: [
      "Réservez les palais en ligne avec un créneau horaire et visitez les plus fréquentés (Pena, Regaleira) tôt le matin.",
      "Les routes de la serra de Sintra sont étroites et sinueuses, avec peu de places : prenez le bus pour les palais.",
      "Sintra est plus fraîche et plus humide que Lisbonne : emportez une veste."
    ]
  });
  R("arrabida-getaway", {
    tagline: "Domaines viticoles, plages turquoise et balade en bateau le long de la côte",
    summary: "Une escapade d'été avec pour base un domaine viticole à Azeitão, pour découvrir depuis la mer les magnifiques plages de l'Arrábida, le village de pêcheurs de Sesimbra et le sauvage Cabo Espichel.",
    advice: [
      "En été, l'accès en voiture aux plages de l'Arrábida est limité : prenez la navette depuis Setúbal ou arrivez très tôt.",
      "La route de montagne le long de la côte est étroite et sinueuse : roulez doucement et ne vous arrêtez qu'aux endroits prévus.",
      "Réservez à l'avance la balade en bateau et les visites de caves."
    ]
  });
  R("porto-and-braga", {
    tagline: "Deux jours à Porto et deux à Braga, au cœur du Minho",
    logistics: "Départ et arrivée à Porto",
    summary: "Une escapade tranquille entre deux villes : le fleuve, les ponts et les caves de Porto, puis les sanctuaires baroques, le centre historique et les paysages verts de Braga, avec Guimarães en chemin.",
    advice: [
      "Cette escapade se fait sans voiture : il y a des trains fréquents entre Porto (São Bento) et Braga, et des bus pour Guimarães.",
      "En voiture, l'A3 relie Porto à Braga en 45 minutes environ. Les autoroutes sont à péage.",
      "Vérifiez le stationnement de votre hébergement : les centres historiques de Porto et de Braga ont un accès limité."
    ]
  });

  /* Legal pages */
  const S = (k, list) => list.forEach(([h, p], i) => { C[`legal.${k}.sections.${i}.h`] = h; C[`legal.${k}.sections.${i}.p`] = p; });
  C["legal.privacy.updated"] = "Dernière mise à jour : décembre 2026";
  S("privacy", [
    ["Qui sommes-nous", "Portugal Travel Routes (portugaltravelroutes.com) est un site de suggestions de voyage au Portugal. Contact : {email}."],
    ["Données collectées", "Nous ne collectons pas de données personnelles. Ce site n'a ni compte utilisateur, ni newsletter, ni statistiques de visite, et il n'utilise pas de cookies. La boîte à suggestions n'envoie que le texte que vous écrivez (voir ci-dessous)."],
    ["Ce qui est conservé sur votre appareil", "La langue choisie et vos itinéraires favoris sont conservés uniquement dans votre navigateur (stockage local). Nous ne les recevons jamais. Vous pouvez les supprimer en effaçant les données de ce site dans votre navigateur."],
    ["Hébergement", "Le site est hébergé sur GitHub Pages (GitHub, Inc.). Pour des raisons de sécurité, le serveur peut enregistrer des données techniques, comme votre adresse IP. Consultez la déclaration de confidentialité de GitHub pour en savoir plus."],
    ["Liens externes et partenaires", "Le site contient des liens vers d'autres sites, comme Google Maps, Wikimedia Commons et des partenaires de réservation. Lorsque vous les ouvrez, leurs propres politiques de confidentialité et de cookies s'appliquent. Les liens partenaires peuvent utiliser des cookies du partenaire pour enregistrer une réservation."],
    ["Si vous nous écrivez", "Nous utilisons votre adresse e-mail et votre message uniquement pour vous répondre, et nous les supprimons lorsqu'ils ne sont plus nécessaires."],
    ["Boîte à suggestions", "La boîte à suggestions envoie le texte que vous écrivez et l'adresse de la page où vous êtes à notre adresse e-mail, via le service Web3Forms. Elle ne demande ni votre nom ni votre e-mail. Comme tout site web, le service reçoit votre adresse IP pour transmettre le message et bloquer le spam. N'écrivez pas de données personnelles dans la suggestion. Nous utilisons les suggestions uniquement pour améliorer les itinéraires et supprimons les e-mails lorsqu'ils ne sont plus nécessaires."],
    ["Vos droits", "Vous pouvez demander l'accès à vos données, leur rectification ou leur suppression en écrivant à {email}. Vous pouvez aussi saisir l'autorité portugaise de protection des données (CNPD, www.cnpd.pt)."]
  ]);
  C["legal.affiliates.updated"] = "Dernière mise à jour : décembre 2026";
  S("affiliates", [
    ["Comment fonctionnent les liens partenaires", "Certaines pages contiennent des liens partenaires, par exemple pour réserver un hébergement ou louer une voiture. Si vous réservez par ces liens, nous pouvons recevoir une petite commission, sans aucun coût supplémentaire pour vous."],
    ["Nos recommandations", "Nous recommandons les lieux pour leur intérêt pour le voyageur, qu'il y ait un partenariat ou non. Les liens partenaires sont signalés comme tels."],
    ["Réservations", "Les réservations, les paiements et les annulations se font directement auprès du partenaire, selon ses conditions."]
  ]);
})();
