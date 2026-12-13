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
  ['truffes-noires-fraiches-entieres', 'Truffes noires fraîches entières', 'Catégorie I, dès 50 g', 8450, IMG.W_FRESH, 'fraiche', 'Récolte en cours'],
  ['truffe-noire-fraiche-en-morceaux', 'Truffe noire fraîche en morceaux', 'Catégorie II, dès 50 g', 7450, IMG.W_MORC, 'fraiche', 'Récolte en cours'],
  ['rape-a-truffe', 'Râpe à truffe Truffières de Rabasse', 'Inox', 990, U + '2024/09/Rape-a-truffe-Truffieres-de-Rabasse.jpg', 'fraiche'],
  ['carpaccio-truffe-ete', 'Carpaccio de truffe d’été', '40 g', 1390, U + '2025/10/3527904430025-Lamelles-de-Truffe-d-ete-40g.webp', 'verrine'],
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
  ['coffret-elegance', 'L’Élégance', 'Coffret cadeau', 3790, IMG.W_ELEG, 'coffrets', 'Idée cadeau', 'b3'],
  ['coffret-special-pasta', 'Le Spécial Pasta', 'Coffret cadeau', 2090, IMG.W_PASTA, 'coffrets', 'Idée cadeau', 'b3'],
  ['coffret-indispensable', 'L’Indispensable', 'Coffret cadeau', 1790, IMG.W_INDISP, 'coffrets', 'Idée cadeau', 'b3'],
];
const PRODUCTS = RAW.map(([id, nm, fmt, pr, img, cat, tag, fx]) => ({ id, nm, fmt, pr, img, cat, tag: tag || '', fx: fx || '', fresh: cat === 'fraiche' && id !== 'rape-a-truffe' }));
const P = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

/* Truffe fraîche : prix au gramme réels (50 g = 84,50 € et 74,50 €) ; 100/200/400 g calculés au prorata */
const WEIGHTS = [50, 100, 200, 400];
const PER_G = { 'truffes-noires-fraiches-entieres': 169, 'truffe-noire-fraiche-en-morceaux': 149 }; // centimes par gramme
