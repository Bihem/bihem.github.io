/* Données réelles récupérées sur truffieresderabasse.com (WooCommerce), décembre 2026 */
const U = 'https://truffieresderabasse.com/wp-content/uploads/';
const IMG = {
  LOGO: U + '2023/07/Truffieres-de-Rabasse-logo-retina.png',
  HERO: U + '2024/09/Truffieres-de-Rabasse-truffes-fraiches-3.webp',
  MAINS2: U + '2024/09/Truffieres-de-Rabasse-truffes-fraiches-2.webp',
  TRUFFIERE: U + '2024/09/Truffieres-de-Rabasse-truffes-fraiches-1.webp',
  MACRO: U + '2023/07/Banniere-produits-Truffieres-de-Rabasse.jpg',
  BAN2: U + '2023/07/Banniere-produits-Truffieres-de-Rabasse-2.jpg',
  BAN3: U + '2023/07/Banniere-produits-Truffieres-de-Rabasse-3.jpg',
  BAN4: U + '2023/07/Banniere-produits-Truffieres-de-Rabasse-4.jpg',
  BANT: U + '2023/07/Banniere-truffes-Truffieres-de-Rabasse.webp',
  PORTRAIT: U + '2023/07/Christiane-Etienne-Truffieres-de-Rabasse.jpg',
  CHEF: U + '2023/07/Truffieres-de-Rabasse-slide-2-chef.webp',
  EPI: U + '2025/11/Truffieres-de-Rabasse-L-art-de-la-truffe-en-cuisine.webp',
  PARTAGE: U + '2025/11/Truffieres-de-Rabasse-Partagez-le-gout-unique-de-la-truffe.webp',
  ZOOM: U + '2024/11/zoom-truffe-scaled.jpg',
  CAJOU2: U + '2024/11/DSC8003-scaled.jpg',
  // Photos Pexels (licence Pexels, usage commercial gratuit) pour les cartes des gammes
  GAM1: 'https://images.pexels.com/photos/37181391/pexels-photo-37181391.jpeg?auto=compress&cs=tinysrgb&w=2400',
  GAM3: 'https://images.pexels.com/photos/18876242/pexels-photo-18876242.jpeg?auto=compress&cs=tinysrgb&w=2400',
  FRAICHE: 'https://images.pexels.com/photos/28442611/pexels-photo-28442611.jpeg?auto=compress&cs=tinysrgb&w=2400',
  AMB: U + '2025/10/Ambiance-CAT-4-refs-scaled.jpg',
  BRIE: U + '2023/07/Truffieres-de-Rabasse-slide-3-recettes.webp',
  CAVAGE: U + '2024/09/DSC_4998-scaled.jpg',
  TERRE: U + '2023/07/Truffe-dans-la-terre.jpg',
  T_NOIRE: U + '2023/07/Truffe-noire.jpg',
  T_BRUM: U + '2023/07/Truffe-noire-dhiver-ou-truffe-brumale.jpg',
  T_ETE: U + '2023/07/Truffe-dete.jpg',
  LEGENDE: U + '2023/07/Histoires-dune-legende-Truffieres-de-Rabasse.jpg',
  CANIF: U + '2023/07/LArt-de-la-truffe-Truffieres-de-Rabasse.jpg',
  CONTACT: U + '2023/07/Contacter-Truffieres-de-Rabasse.jpg',
  CHOP: U + '2023/07/Produits-Truffieres-de-rabasse.webp',
  COUPE: U + '2024/09/Truffieres-de-Rabasse-671.jpg',
  IFS: U + '2026/11/ifs-food.png',
  PME: U + '2026/11/logo-pmeplus.png',
  W_FRESH: U + '2024/09/Truffes-noires-entieres.webp',
  W_ENT1: U + '2024/09/Truffe-noire-entiere-2.webp',
  W_MORC: U + '2024/09/TRUFFE-DETOURE-2.png',
  W_KIT: U + '2026/10/DSC1354-scaled.jpg',
  W_PASTA: U + '2024/09/Coffret-Pasta-scaled.jpg',
  W_INDISP: U + '2024/09/Coffret-Indispensable-scaled.jpg',
  W_ELEG: U + '2024/09/Coffret-Elegance-scaled.jpg',
};

const CATS = [
  ['fraiche', 'Truffe fraîche'],
  ['verrine', 'Truffes en verrine'],
  ['condiments', 'Huiles, sels et condiments'],
  ['sauces', 'Sauces'],
  ['aperitif', 'Apéritifs et tartinables'],
  ['coffrets', 'Coffrets cadeaux'],
];

/* [id, nom, format, prix (centimes), image, catégorie, tag] */
const RAW = [
  ['truffes-noires-fraiches-entieres', 'Truffes noires fraîches entières', 'Catégorie I, dès 50 g', 9250, IMG.W_FRESH, 'fraiche', 'Récolte en cours'],
  ['truffe-noire-fraiche-en-morceaux', 'Truffe noire fraîche en morceaux', 'Catégorie II, dès 50 g', 7600, IMG.W_MORC, 'fraiche', 'Récolte en cours'],
  ['rape-a-truffe', 'Râpe à truffe Truffières de Rabasse', 'Inox', 990, U + '2024/09/Rape-a-truffe-Truffieres-de-Rabasse.jpg', 'fraiche', '', 'cov'],
  ['carpaccio-truffe-ete', 'Carpaccio de truffe d’été', '40 g', 1390, U + '2025/10/3527904430025-Lamelles-de-Truffe-d-ete-40g.webp', 'verrine', '', 'b0'],
  ['brisures-truffe-ete', 'Brisures de truffe d’été', '25 g', 1190, U + '2025/11/3527904430032-Brisures-de-Truffes-25g.webp', 'verrine'],
  ['sel-camargue-truffe', 'Sel de Camargue IGP saveur truffe', '50 g', 450, U + '2025/11/3527904430513-Sel-de-Camargue-IGP-saveur-Truffe.webp', 'condiments'],
  ['moutarde-truffe-ete', 'Moutarde à la truffe d’été', '100 g', 550, U + '2025/10/3527904430094-Moutarde-a-la-Truffe-d-ete-100g.webp', 'condiments'],
  ['huile-vegetale-truffe', 'Huiles végétales saveur truffe', '100 ml', 650, U + '2025/11/3527904430506-Bouteille-Huile-Vegetale-Saveur-Truffe-100ml.webp', 'condiments'],
  ['huile-olive-truffe', 'Huile d’olive saveur truffe', '250 ml', 1390, U + '2025/11/3527904430346-Bouteille-Huile-d-Olive-Saveur-Truffe-250ml.webp', 'condiments'],
  ['mayonnaise-truffe-ete', 'Mayonnaise à la truffe d’été', '100 g', 550, U + '2025/11/3527904430131-Mayonnaise-a-la-Truffe-d-ete-100g.webp', 'condiments'],
  ['assaisonnement-truffe-ete', 'Assaisonnement à la truffe d’été', '45 g', 950, U + '2025/11/3527904430421-Assaisonnement-a-la-truffe-d-ete-45g.webp', 'condiments'],
  ['miel-acacia-truffe-ete', 'Miel d’acacia à la truffe d’été', '80 g', 720, U + '2025/11/3527904430520-Miel-dAcacia-a-la-Truffe-d-ete.webp', 'condiments', '', 'b2'],
  ['sauce-parmesan-truffe', 'Sauce crémeuse au parmesan et à la truffe d’été', '190 g', 690, U + '2025/10/3527904430117-Sauce-Cremeuse-au-Parmesan-et-a-la-Truffe-d-ete.webp', 'sauces'],
  ['tartuffade', 'Tartuffade, sauce aux champignons et à la truffe d’été', '185 g', 690, U + '2025/11/3527904420354-Tartuffade-Sauce-aux-Champignons-et-a-la-Truffe-d-ete-185g.webp', 'sauces', '', 'b1'],
  ['pesto-truffe-ete', 'Sauce pesto basilic à la truffe d’été', '180 g', 690, U + '2025/11/3527904430445-Sauce-Pesto-Basilic-a-la-Truffe-d-ete.webp', 'sauces'],
  ['torsades-truffe-ete', 'Torsades apéritives à la truffe d’été', '60 g', 590, U + '2026/10/3527904430742-CATGD-TORSADES-TRUFFE-60G-05-2026-scaled.jpg', 'aperitif', '', 'b0'],
  ['noix-cajou-truffe-ete', 'Noix de cajou à la truffe d’été', '100 g', 690, U + '2025/10/3527904430186-Noix-de-cajou-a-la-Truffe-d-ete.webp', 'aperitif', '', 'b0'],
  ['truffenade-olives-noires', 'Truffenade aux olives noires saveur truffe', '100 g', 590, U + '2025/11/3527904430216-Truffenade-aux-Olives-Noires-Saveur-Truffe-100g.webp', 'aperitif'],
  ['houmous-truffe-ete', 'Houmous à la truffe d’été', '100 g', 590, U + '2025/11/3527904430483-Houmous-a-la-Truffe-d-ete-100g.webp', 'aperitif'],
  ['gaufrettes-truffe-ete', 'Gaufrettes apéritives à la truffe d’été', '60 g', 590, U + '2025/11/3527904430735-CATGD-Gaufrettes-Truffe-60g.webp', 'aperitif', '', 'b0'],
  ['kit-brouillade', 'Kit Brouillade', 'Coffret cadeau', 1590, IMG.W_KIT, 'coffrets', 'Idée cadeau'],
  ['coffret-elegance', 'L’Élégance', 'Coffret cadeau', 3790, IMG.W_ELEG, 'coffrets', 'Idée cadeau', 'b3 z13'],
  ['coffret-special-pasta', 'Le Spécial Pasta', 'Coffret cadeau', 2090, IMG.W_PASTA, 'coffrets', 'Idée cadeau', 'b3 z13'],
  ['coffret-indispensable', 'L’Indispensable', 'Coffret cadeau', 1790, IMG.W_INDISP, 'coffrets', 'Idée cadeau', 'b3 z13'],
  ['carte-cadeau', 'La carte cadeau', 'E-carte, de 30 à 150 €', 3000, 'img/carte-cadeau.webp', 'coffrets', 'Nouveau'],
];
const GC_AMOUNTS = [30, 50, 100, 150];
const PRODUCTS = RAW.map(([id, nm, fmt, pr, img, cat, tag, fx]) => ({ id, nm, fmt, pr, img, cat, tag: tag || '', fx: fx || '', fresh: cat === 'fraiche' && id !== 'rape-a-truffe' }));
const P = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
/* Cadrage des photos produits : contour du produit dans l'image (gauche, haut, droite, bas en fractions) et rapport largeur/hauteur de l'image. Sert à afficher tous les produits à la même taille. */
const BOX = {
  'truffes-noires-fraiches-entieres': [0.055,0.117,0.93,0.887, 1.3333],
  'truffe-noire-fraiche-en-morceaux': [0,0,0.998,0.997, 1.0471],
  'carpaccio-truffe-ete': [0.12,0.113,0.877,0.915, 1.0],
  'brisures-truffe-ete': [0.083,0.185,0.88,0.795, 1.0],
  'sel-camargue-truffe': [0.145,0.233,0.84,0.813, 1.0],
  'moutarde-truffe-ete': [0.172,0.14,0.813,0.875, 1.0],
  'huile-vegetale-truffe': [0.372,0.063,0.62,0.927, 1.0],
  'huile-olive-truffe': [0.407,0.022,0.598,0.97, 1.0],
  'mayonnaise-truffe-ete': [0.203,0.158,0.818,0.92, 1.0],
  'assaisonnement-truffe-ete': [0.320,0.037,0.672,0.948, 1.0],
  'miel-acacia-truffe-ete': [0.102,0.087,0.880,0.948, 1.0],
  'sauce-parmesan-truffe': [0.250,0.100,0.735,0.953, 1.0],
  'tartuffade': [0.292,0.100,0.748,0.910, 1.0],
  'pesto-truffe-ete': [0.250,0.087,0.738,0.950, 1.0],
  'torsades-truffe-ete': [0.230,0.021,0.785,0.958, 1.2002],
  'noix-cajou-truffe-ete': [0.217,0.035,0.782,0.927, 1.0],
  'truffenade-olives-noires': [0.182,0.090,0.840,0.910, 1.0],
  'houmous-truffe-ete': [0.177,0.113,0.823,0.912, 1.0],
  'gaufrettes-truffe-ete': [0.170,0.022,0.848,0.975, 1.0],
  'kit-brouillade': [0.068,0.087,0.941,0.935, 0.7664],
  'coffret-elegance': [0.223,0.150,0.917,0.996, 1.4997],
  'coffret-special-pasta': [0.230,0.142,0.915,0.985, 1.4997],
  'coffret-indispensable': [0.228,0.146,0.917,0.989, 1.4997],
  'carte-cadeau': [0.139,0.338,0.866,0.86, 1],
};


/* Truffe fraîche : prix au gramme relevés sur truffieresderabasse.com le 14/12/2026 (50 g = 92,50 € et 76,00 €). Le cours change chaque semaine. */
const WEIGHTS = [50, 100, 200, 400];
const PER_G = { 'truffes-noires-fraiches-entieres': 185, 'truffe-noire-fraiche-en-morceaux': 152 }; // centimes par gramme

/* Descriptions réelles des fiches produits (truffieresderabasse.com, déc. 2026) : [accroche, texte, ingrédients ou composition] */
const DESC = {
  'truffes-noires-fraiches-entieres': ['La pleine saison de la truffe noire fraîche « Tuber melanosporum Vitt. » a commencé.', 'Pour les truffes de catégorie I, la forme est arrondie et plus ou moins régulière. Elle présente suivant sa maturité une chair grisâtre à brun/noir foncé et libère des arômes complexes. Récoltée dans des régions reconnues pour la qualité exceptionnelle de leurs sols, la truffe noire ou « diamant noir » est idéale pour sublimer vos plats. Une à une et à la main, dans un esprit de « haute couture », nos collaborateurs expérimentés trient, lavent, brossent et canifent chaque truffe dans nos ateliers.', ''],
  'truffe-noire-fraiche-en-morceaux': ['La pleine saison de la truffe noire fraîche « Tuber melanosporum Vitt. » a commencé.', 'Nos morceaux de catégorie II sont issus d’un canifage méticuleux. Ils présentent une coupe franche laissant apparaître la chair et les veines de la truffe. Une à une et à la main, dans un esprit de « haute couture », nos collaborateurs expérimentés trient, lavent, brossent et canifent chaque truffe dans nos ateliers.', ''],
  'rape-a-truffe': ['L’outil incontournable pour sublimer vos truffes.', 'Chez Truffières de Rabasse, nous avons conçu un modèle raffiné et élégant. Cet ustensile permet de trancher vos truffes en fines lamelles, ajustables selon vos préférences. Son design pratique et convivial en fait un accessoire idéal pour le service à table, où chacun pourra râper quelques lamelles selon ses envies.', ''],
  'carpaccio-truffe-ete': ['L’essence de la truffe d’été prête à l’emploi.', 'Lamelles de truffe d’été 37,5 % dans une huile de tournesol saveur truffe. Notre carpaccio est élaboré à partir de véritables truffes d’été (Tuber aestivum Vitt.), finement tranchées puis conservées dans une huile de tournesol. Ce format de 40 g est parfait pour une entrée à deux ou pour agrémenter plusieurs assiettes. L’huile peut être récupérée pour une touche finale pleine de caractère.', 'Huile de tournesol 61 %, truffe d’été (Tuber aestivum Vitt.) 37,5 %, arômes, sel.'],
  'brisures-truffe-ete': ['Le goût authentique de la truffe d’été, à portée de cuillère.', 'Découvrez la saveur naturelle et généreuse de la truffe d’été (Tuber aestivum Vitt.) dans un format pratique. Ces brisures s’intègrent facilement dans des recettes salées, des sauces, ou en garniture, et apportent instantanément à vos plats un parfum délicat.', 'Truffe d’été (Tuber aestivum Vitt.) 83 %, eau, arômes naturels, sel.'],
  'sel-camargue-truffe': ['Le sel de Camargue sublimé par la truffe d’été.', 'Issu des marais salants de Camargue, ce sel IGP s’enrichit d’une touche de truffe d’été pour offrir un condiment d’exception. Ce sel fin révèle les saveurs de vos plats tout en apportant une note élégante et parfumée. Un indispensable pour découvrir la truffe sans complexité.', 'Sel de Camargue IGP 99 %, truffe d’été (Tuber aestivum Vitt.) lyophilisée 0,28 %, arôme.'],
  'moutarde-truffe-ete': ['Le piquant de la moutarde adouci par la truffe d’été.', 'Cette moutarde associe le caractère relevé de la moutarde à la finesse aromatique de la truffe. Facile à utiliser, elle se marie aussi bien avec des viandes froides qu’avec des recettes plus élaborées.', 'Moutarde de Dijon 68 % (eau, graines de moutarde*, vinaigre d’alcool, sel, conservateur : sulfite* acide de sodium), huile de colza, arômes naturels, truffe d’été 2 % (Tuber aestivum Vitt.), épaississant : gomme xanthane. *Allergènes'],
  'huile-vegetale-truffe': ['Une touche de truffe toujours à portée de main.', 'Cette huile végétale aromatisée à la truffe d’été vous permet d’ajouter facilement une note gourmande à vos plats. Elle s’utilise en assaisonnement ou en finition : une salade, une purée, des pâtes fraîches.', 'Huile d’olive vierge extra 51 %, huiles végétales 48 % (tournesol, colza) en proportion variable, arômes, truffe d’été (Tuber aestivum Vitt.) lyophilisée.'],
  'huile-olive-truffe': ['L’alliance parfaite entre l’huile d’olive et la truffe noire.', 'Cette huile d’olive de qualité est subtilement parfumée à la truffe noire (Tuber melanosporum Vitt.). Elle offre une manière simple et élégante de découvrir la saveur de la truffe au quotidien, tout en conservant la typicité de l’huile d’olive.', 'Huile d’olive vierge extra 99 %, arômes, truffe noire (Tuber melanosporum Vitt.) épuisée et/ou lyophilisée.'],
  'mayonnaise-truffe-ete': ['La mayonnaise revisitée avec la truffe d’été.', 'Retrouvez la douceur et l’onctuosité de la mayonnaise traditionnelle, relevée par l’arôme délicat de la truffe. Une alternative élégante à la mayonnaise classique, prête à l’emploi.', 'Huile de colza 68 %, eau, vinaigre d’alcool, jaune d’œuf* 6 %, moutarde* (graines de moutarde, eau, vinaigre, sel, sucre, conservateur : sulfite* acide de sodium), truffe d’été (Tuber aestivum Vitt.) 2 %, sel, arôme, épaississant : gomme xanthane, amidon modifié, antioxydant : extrait de romarin, conservateur : sorbate de potassium, arômes naturels. *Allergènes'],
  'assaisonnement-truffe-ete': ['Un assaisonnement pratique pour découvrir la truffe au quotidien.', 'Prêt à l’emploi, il se saupoudre directement sur vos préparations, chaudes ou froides. Un indispensable pour cuisiner la truffe facilement et sans appréhension.', 'Maltodextrine, préparation déshydratée aromatisée 30 % [amidon, maltodextrines, sel, extraits de levure, tomate, extrait de malt d’orge (contient gluten*), huiles végétales : colza-tournesol, arômes, jus concentré d’oignon, plantes aromatiques, fécule de pomme de terre, poivre], arômes, sel, cèpe déshydraté, truffe d’été 1,1 % (Tuber aestivum Vitt.) lyophilisée, ail, épices. *Allergènes'],
  'miel-acacia-truffe-ete': ['La douceur du miel d’acacia relevée par la truffe.', 'Une alliance inattendue et gourmande : la rondeur sucrée du miel d’acacia mariée au parfum subtil de la truffe. Idéal pour agrémenter une assiette de fromages ou apporter une note surprenante à une viande rôtie.', 'Miel d’acacia 98 %, arôme, truffe d’été (Tuber aestivum Vitt.) 1,1 %, arôme naturel.'],
  'sauce-parmesan-truffe': ['Quand l’Italie rencontre la truffe d’été.', 'Cette sauce crémeuse associe le goût intense du parmesan à l’arôme délicat de la truffe. Idéale pour napper des pâtes fraîches, enrichir un risotto ou servir avec une viande.', 'Crème* 41 % (crème de lait, stabilisant : carraghénanes), eau, parmigiano reggiano* 5 %, amidon modifié, vin blanc (contient sulfites*), truffe d’été 2 % (Tuber aestivum Vitt.), arôme, ail, sel, poivre noir, arômes naturels. *Allergènes'],
  'tartuffade': ['Un mariage gourmand entre champignons et truffe d’été.', 'La Tartuffade associe la douceur des champignons à l’intensité parfumée de la truffe. Une sauce généreuse et onctueuse, polyvalente, parfaite pour découvrir la truffe dans des recettes accessibles à tous.', 'Champignons de Paris 64 %, huile de tournesol, champignon noir 9 %, amidon modifié, truffe d’été (Tuber aestivum Vitt.) 1,1 %, sel, vinaigre d’alcool, eau, arômes, ail, épices, arômes naturels.'],
  'pesto-truffe-ete': ['Le pesto traditionnel revisité par la truffe.', 'Basilic, fromage, huile et une touche de truffe d’été : un pesto gourmand et parfumé, qui s’utilise aussi bien chaud que froid.', 'Basilic 35 %, huile de colza, eau, huile d’olive vierge extra, arômes, parmigiano reggiano*, fibre d’agrumes, truffe d’été (Tuber aestivum Vitt.) 1,1 %, acidifiant : acide citrique, ail, sel, poivre. *Allergènes'],
  'torsades-truffe-ete': ['Une touche d’originalité pour vos apéritifs.', 'Délicatement dorées, avec leur forme originale et leur texture croustillante, nos torsades offrent une alternative élégante aux biscuits apéritifs classiques. Idéales avec un verre ou un plateau de fromages et de charcuteries.', 'Farine de blé*, beurre*, arômes, emmental*, arômes naturels, sel, truffe d’été (Tuber aestivum Vitt.) 1,4 %, cacao maigre, poudre de lait entier*, poivre noir, poudres à lever. *Allergènes'],
  'noix-cajou-truffe-ete': ['Un apéritif croustillant et gourmand.', 'Craquantes, dorées et délicatement parfumées, nos noix de cajou à la truffe d’été transforment chaque apéritif en un moment d’exception. Également pour vos recettes maison : salades, plats mijotés, garnitures.', 'Noix de cajou* 92 %, arômes, truffe d’été (Tuber aestivum Vitt.) 1,1 %, agent d’enrobage : gomme d’acacia, sel. *Allergènes'],
  'truffenade-olives-noires': ['Un tartinable gourmand aux accents méditerranéens.', 'La richesse des olives noires rencontre le parfum délicat de la truffe d’été. Une texture onctueuse et une saveur intense, parfaites pour vos apéritifs et recettes rapides.', 'Champignons de Paris, olives noires 30 % (olives noires, sel), échalote, câpre (câpre, eau, sel, vinaigre d’alcool), huile d’olive vierge extra, arômes, truffe d’été 0,5 % (Tuber aestivum Vitt.), ail, épices, sel. Peut contenir quelques éclats de noyaux.'],
  'houmous-truffe-ete': ['Un classique revisité par la truffe.', 'Pois chiches, tahini et une touche de truffe d’été : une alternative originale et savoureuse pour l’apéritif, à la texture crémeuse.', 'Pois chiche 39 %, eau, jus de citron, huile de colza, huile d’olive vierge extra, pâte de sésame*, truffe d’été 1,1 % (Tuber aestivum Vitt.), ail, sel, poivre, arômes naturels. *Allergènes'],
  'gaufrettes-truffe-ete': ['Un biscuit croustillant pour vos moments partagés.', 'Délicatement dorées et relevées d’une touche de truffe, nos gaufrettes séduisent par leur texture fine et leur goût unique. Parfaites pour un apéritif ou un plateau de fromages ou de charcuteries.', 'Farine de blé*, beurre pâtissier*, sirop de blé*, poudre de lait entier*, comté AOP (lait*), œufs* entiers, arômes, sel de Guérande, fibre de blé*, truffe d’été (Tuber aestivum Vitt.) 1,2 %, émulsifiant : lécithine de colza, huile de tournesol, poivre noir. *Allergènes'],
  'kit-brouillade': ['Une invitation à la gourmandise.', 'Le coffret « Brouillade à la truffe d’été » : une recette savoureuse, à préparer en quelques minutes pour un moment de plaisir et de partage.', 'Composition : préparation culinaire d’huiles végétales saveur truffe (100 ml) ; préparation pour brouillade à la truffe d’été 3 % aromatisée (80 g).'],
  'coffret-elegance': ['Une invitation à l’excellence.', 'Laissez-vous séduire et offrez des moments de dégustation empreints de plaisir et de raffinement.', 'Composition : huiles végétales saveur truffe (100 ml) ; lamelles de truffe d’été 37,5 % dans une huile de tournesol saveur truffe (40 g) ; sel de Camargue saveur truffe (50 g) ; moutarde à la truffe d’été 2 % (100 g) ; miel d’acacia à la truffe d’été 1,1 % (80 g).'],
  'coffret-special-pasta': ['Pour sublimer vos pâtes.', 'Une expérience ensoleillée et gourmande, alliant élégance et simplicité.', 'Composition : huiles végétales saveur truffe (100 ml) ; Tartuffade, sauce aux champignons et à la truffe d’été 1,1 % (185 g) ; sauce crémeuse au parmesan et à la truffe d’été 2 % (190 g).'],
  'coffret-indispensable': ['Une touche raffinée à chacun de vos plats.', 'Un coffret alliant élégance et simplicité, pour cuisiner la truffe au quotidien.', 'Composition : huiles végétales saveur truffe (100 ml) ; sel de Camargue saveur truffe (50 g) ; moutarde à la truffe d’été 2 % (100 g).'],
  'carte-cadeau': ['Offrez la truffe, simplement.', 'Une e-carte élégante, envoyée par e-mail au destinataire de votre choix, à la date de votre choix, avec votre message. Elle se dépense sur toute la boutique, en une ou plusieurs fois, et reste valable un an.', ''],
};

/* Dénomination légale, taux de truffe et valeurs nutritionnelles moyennes pour 100 g (fiches produits de truffieresderabasse.com, relevées le 14/12/2026) */
const NUTRI = {
 "sel-camargue-truffe": [
  "Sel de Camargue IGP saveur truffe (dont 0,28 % de truffe Tuber aestivum Vitt. lyophilisée), 50 g",
  "Truffe d’été 0,28 %",
  [
   "15 kJ / 4 kcal",
   "< 0,5 g",
   "0,1 g",
   "0,5 g",
   "0 g",
   "< 0,5 g",
   "< 0,5 g",
   "99,2 g"
  ]
 ],
 "carpaccio-truffe-ete": [
  "Lamelles de truffe d’été 37,5 % dans une huile de tournesol saveur truffe, 40 g",
  "Truffe d’été 37,5 %",
  [
   "2 409 kJ / 586 kcal",
   "62 g",
   "7,6 g",
   "2,4 g",
   "< 0,5 g",
   "4 g",
   "2,5 g",
   null
  ]
 ],
 "moutarde-truffe-ete": [
  "Moutarde à la truffe d’été 2 % aromatisée, 100 g",
  "Truffe d’été 2 %",
  [
   "1 357 kJ / 329 kcal",
   "31 g",
   "2,2 g",
   "5,3 g",
   "1,7 g",
   "2,7 g",
   "5,8 g",
   "4,2 g"
  ]
 ],
 "brisures-truffe-ete": [
  "Brisures de truffe d’été 83 %, aromatisées, 25 g",
  "Truffe d’été 83 %",
  [
   "179 kJ / 43 kcal",
   "< 0,5 g",
   "< 0,1 g",
   "3,9 g",
   "< 0,5 g",
   "5,7 g",
   "3,3 g",
   "0,97 g"
  ]
 ],
 "huile-vegetale-truffe": [
  "Huiles végétales saveur truffe (dont 0,10 % de truffe Tuber aestivum Vitt. lyophilisée), 100 ml",
  "Truffe d’été 0,10 %",
  [
   "3 700 kJ / 900 kcal",
   "100 g",
   "14 g",
   "0 g",
   "0 g",
   "0 g",
   "0 g",
   "0 g"
  ]
 ],
 "huile-olive-truffe": [
  "Huile d’olive saveur truffe, 250 ml",
  "Truffe noire",
  [
   "3 700 kJ / 900 kcal",
   "100 g",
   "17 g",
   "0 g",
   "0 g",
   "0 g",
   "0 g",
   "0 g"
  ]
 ],
 "gaufrettes-truffe-ete": [
  "Gaufrettes apéritives à la truffe d’été 1,2 %, aromatisées, 60 g",
  "Truffe d’été 1,2 %",
  [
   "2 077 kJ / 496 kcal",
   "26 g",
   "16 g",
   "54 g",
   "6,3 g",
   "6,2 g",
   "11 g",
   "2,7 g"
  ]
 ],
 "tartuffade": [
  "Tartuffade, sauce aux champignons et à la truffe d’été 1,1 %, aromatisée, 185 g",
  "Truffe d’été 1,1 %",
  [
   "715 kJ / 173 kcal",
   "16 g",
   "2 g",
   "4,8 g",
   "< 0,5 g",
   "1,1 g",
   "1,9 g",
   "1,3 g"
  ]
 ],
 "pesto-truffe-ete": [
  "Sauce pesto basilic à la truffe d’été 1,1 % aromatisée, 180 g",
  "Truffe d’été 1,1 %",
  [
   "1 641 kJ / 399 kcal",
   "41 g",
   "4,1 g",
   "3,1 g",
   "0,6 g",
   "3,4 g",
   "2,6 g",
   "1,3 g"
  ]
 ],
 "miel-acacia-truffe-ete": [
  "Miel d’acacia à la truffe d’été 1,1 %, aromatisé, 80 g",
  "Truffe d’été 1,1 %",
  [
   "1 400 kJ / 330 kcal",
   "< 0,5 g",
   "0 g",
   "82 g",
   "69 g",
   "< 0,5 g",
   "< 0,5 g",
   "0 g"
  ]
 ],
 "sauce-parmesan-truffe": [
  "Sauce crémeuse au parmesan et à la truffe d’été 2 % aromatisée, 190 g",
  "Truffe d’été 2 %",
  [
   "676 kJ / 163 kcal",
   "14 g",
   "9,7 g",
   "6,4 g",
   "1,3 g",
   "< 0,5 g",
   "2,8 g",
   "0,95 g"
  ]
 ],
 "truffenade-olives-noires": [
  "Truffenade aux olives noires saveur truffe, 100 g. Peut contenir quelques éclats de noyaux.",
  "Truffe d’été 0,5 %",
  [
   "866 kJ / 210 kcal",
   "19 g",
   "3,6 g",
   "4,4 g",
   "1,4 g",
   "4,9 g",
   "2,9 g",
   "2,9 g"
  ]
 ],
 "houmous-truffe-ete": [
  "Houmous à la truffe d’été 1,1 %, aromatisé, 100 g",
  "Truffe d’été 1,1 %",
  [
   "1 253 kJ / 303 kcal",
   "27 g",
   "3,4 g",
   "8,1 g",
   "< 0,5 g",
   "3,9 g",
   "5,0 g",
   "1 g"
  ]
 ],
 "mayonnaise-truffe-ete": [
  "Mayonnaise à la truffe d’été 2 %, aromatisée, 100 g",
  "Truffe d’été 2 %",
  [
   "2 653 kJ / 645 kcal",
   "70 g",
   "5,3 g",
   "2,1 g",
   "< 0,5 g",
   "< 0,5 g",
   "1,5 g",
   "1,3 g"
  ]
 ],
 "assaisonnement-truffe-ete": [
  "Assaisonnement à la truffe d’été 1,1 % aromatisé, 45 g",
  "Truffe d’été 1,1 %",
  [
   "1 445 kJ / 341 kcal",
   "3,2 g",
   "1 g",
   "74 g",
   "5,6 g",
   "1,5 g",
   "3,3 g",
   null
  ]
 ],
 "noix-cajou-truffe-ete": [
  "Noix de cajou à la truffe d’été 1,1 %, aromatisées, 100 g",
  "Truffe d’été 1,1 %",
  [
   "2 529 kJ / 609 kcal",
   "47 g",
   "9,4 g",
   "24 g",
   "6,2 g",
   "5,2 g",
   "20 g",
   "1,4 g"
  ]
 ],
 "torsades-truffe-ete": [
  "Torsades apéritives à la truffe d’été 1,4 %, aromatisées, 60 g",
  "Truffe d’été 1,4 %",
  [
   "2 074 kJ / 496 kcal",
   "25 g",
   "17 g",
   "55 g",
   "1,6 g",
   "1,6 g",
   "11 g",
   "2,2 g"
  ]
 ]
};
const NUTRI_L = ['Énergie', 'Matières grasses', 'dont acides gras saturés', 'Glucides', 'dont sucres', 'Fibres alimentaires', 'Protéines', 'Sel'];
