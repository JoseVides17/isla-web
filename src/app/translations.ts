export type Language = 'es' | 'en' | 'pt' | 'fr';

export interface UiText {
  pageTitle: string;
  metaDescription: string;
  brandHome: string;
  appNavigation: string;
  exploreGroup: string;
  discover: string;
  saved: string;
  categoryGroup: string;
  beaches: string;
  nature: string;
  experiences: string;
  islandTipTitle: string;
  islandTipBody: string;
  explore: string;
  searchLabel: string;
  searchPlaceholder: string;
  region: string;
  languageLabel: string;
  filterCategories: string;
  welcomeEyebrow: string;
  welcomeTitle: string;
  welcomeCopy: string;
  places: string;
  heroKicker: string;
  heroTitleStart: string;
  heroTitleEnd: string;
  heroTitleEmphasis: string;
  heroDescription: string;
  heroPhotoAlt: string;
  heroButton: string;
  heroStampTop: string;
  heroStampBottom: string;
  heroCaption: string;
  mapEyebrow: string;
  mapTitle: string;
  mapDescription: string;
  mapFilters: string;
  mapTouristSpots: string;
  mapHotels: string;
  mapRestaurants: string;
  mapBars: string;
  mapDisclaimer: string;
  mapAriaLabel: string;
  mapDataNote: string;
  mapDemoDisclaimer: string;
  demoBadge: string;
  destinationBadge: string;
  mapNoResultsTitle: string;
  mapNoResultsCopy: string;
  viewDestination: string;
  catalogEyebrow: string;
  catalogTitle: string;
  all: string;
  moreDetails: string;
  whatToExperience: string;
  beforeYouGo: string;
  noResultsTitle: string;
  noResultsCopy: string;
  clearFilters: string;
  savePlace: string;
  removeSavedPlace: string;
  islandTipEyebrow: string;
  islandTipHeadline: string;
  islandTipEmphasis: string;
  islandTipDescription: string;
  continueExploring: string;
  footerTagline: string;
  illustrativePhotos: string;
  unknownPlace: string;
}

export interface DestinationTranslation {
  name: string;
  categoryLabel: string;
  label: string;
  description: string;
  experience: string;
  tip: string;
  duration: string;
}

export interface MapPlaceTranslation {
  name: string;
  categoryLabel: string;
  sector: string;
  description: string;
  highlight: string;
}

export const UI_TEXT: Record<Language, UiText> = {
  es: {
    pageTitle: 'Isla Viva — Tu guía de San Andrés',
    metaDescription: 'Explora playas, cayos y experiencias para descubrir San Andrés a tu ritmo.',
    brandHome: 'Isla Viva, inicio',
    appNavigation: 'Navegación de Isla Viva',
    exploreGroup: 'EXPLORA',
    discover: 'Descubrir',
    saved: 'Mis guardados',
    categoryGroup: 'POR CATEGORÍA',
    beaches: 'Playas y cayos',
    nature: 'Naturaleza',
    experiences: 'Experiencias',
    islandTipTitle: 'Un consejo isleño',
    islandTipBody: 'Cuida el mar y llévate solo recuerdos.',
    explore: 'Explorar',
    searchLabel: 'Buscar destinos',
    searchPlaceholder: 'Busca playas, cayos y experiencias...',
    region: 'Caribe colombiano',
    languageLabel: 'Idioma',
    filterCategories: 'Filtrar destinos por categoría',
    welcomeEyebrow: 'TU GUÍA PERSONAL DE LA ISLA',
    welcomeTitle: 'Hola, viajero',
    welcomeCopy: 'Un paraíso azul te espera. ¿Por dónde empezamos?',
    places: 'lugares',
    heroKicker: 'SAN ANDRÉS · COLOMBIA',
    heroTitleStart: 'Siete tonos de azul.',
    heroTitleEnd: 'Un millón de',
    heroTitleEmphasis: 'recuerdos.',
    heroDescription: 'Cayos secretos, playas de postal y planes que se sienten como vacaciones.',
    heroPhotoAlt: 'Mar turquesa del Caribe junto a la costa',
    heroButton: 'Explorar el mapa',
    heroStampTop: 'EL CARIBE',
    heroStampBottom: 'A TU RITMO',
    heroCaption: 'ISLA DE SAN ANDRÉS',
    mapEyebrow: 'LA ISLA, A TU MANERA',
    mapTitle: 'Sigue tu curiosidad',
    mapDescription: 'Explora el mapa y descubre rincones, sabores y lugares para quedarte.',
    mapFilters: 'Filtrar lugares del mapa',
    mapTouristSpots: 'Sitios turísticos',
    mapHotels: 'Hoteles',
    mapRestaurants: 'Restaurantes',
    mapBars: 'Bares',
    mapDisclaimer: 'Puntos de interés · Amplía y desplaza',
    mapAriaLabel: 'Mapa interactivo de OpenStreetMap centrado en San Andrés',
    mapDataNote: 'Cartografía © OpenStreetMap contributors (ODbL). Algunas ubicaciones son orientativas; los negocios de ejemplo son ficticios.',
    mapDemoDisclaimer: 'Ficha ficticia para mostrar el diseño. No representa un negocio real ni una ubicación verificada.',
    demoBadge: 'EJEMPLO',
    destinationBadge: 'DESTINO',
    mapNoResultsTitle: 'No hay lugares con esa búsqueda',
    mapNoResultsCopy: 'Prueba otro nombre o elige una categoría distinta.',
    viewDestination: 'Ver destino en el catálogo',
    catalogEyebrow: 'SELECCIÓN ISLA VIVA',
    catalogTitle: 'Tu próxima parada',
    all: 'Todos',
    moreDetails: 'Conoce más',
    whatToExperience: 'Qué vivir:',
    beforeYouGo: 'Antes de ir:',
    noResultsTitle: 'No encontramos ese lugar',
    noResultsCopy: 'Prueba con otra búsqueda o explora todos los destinos.',
    clearFilters: 'Ver todos los lugares',
    savePlace: 'Guardar',
    removeSavedPlace: 'Quitar de guardados',
    islandTipEyebrow: 'UN CONSEJO DE ISLEÑO',
    islandTipHeadline: 'La isla se disfruta',
    islandTipEmphasis: 'sin afán.',
    islandTipDescription: 'Revisa el clima antes de salir a los cayos, lleva protector solar y deja cada rincón tan bonito como lo encontraste.',
    continueExploring: 'Sigue explorando',
    footerTagline: 'Un pedacito del Caribe para llevar contigo.',
    illustrativePhotos: 'FOTOGRAFÍAS ILUSTRATIVAS',
    unknownPlace: 'Lugar',
  },
  en: {
    pageTitle: 'Isla Viva — Your San Andrés Guide',
    metaDescription: 'Explore beaches, cays and experiences to discover San Andrés at your own pace.',
    brandHome: 'Isla Viva, home',
    appNavigation: 'Isla Viva navigation',
    exploreGroup: 'EXPLORE',
    discover: 'Discover',
    saved: 'Saved places',
    categoryGroup: 'BY CATEGORY',
    beaches: 'Beaches & cays',
    nature: 'Nature',
    experiences: 'Experiences',
    islandTipTitle: 'A local tip',
    islandTipBody: 'Take care of the sea and leave with memories only.',
    explore: 'Explore',
    searchLabel: 'Search destinations',
    searchPlaceholder: 'Search beaches, cays and experiences...',
    region: 'Colombian Caribbean',
    languageLabel: 'Language',
    filterCategories: 'Filter destinations by category',
    welcomeEyebrow: 'YOUR PERSONAL ISLAND GUIDE',
    welcomeTitle: 'Hello, traveler',
    welcomeCopy: 'A blue paradise is waiting. Where shall we start?',
    places: 'places',
    heroKicker: 'SAN ANDRÉS · COLOMBIA',
    heroTitleStart: 'Seven shades of blue.',
    heroTitleEnd: 'A million',
    heroTitleEmphasis: 'memories.',
    heroDescription: 'Hidden cays, postcard beaches and plans that feel like a holiday.',
    heroPhotoAlt: 'Turquoise Caribbean sea along the coast',
    heroButton: 'Explore the map',
    heroStampTop: 'THE CARIBBEAN',
    heroStampBottom: 'AT YOUR PACE',
    heroCaption: 'SAN ANDRÉS ISLAND',
    mapEyebrow: 'THE ISLAND, YOUR WAY',
    mapTitle: 'Follow your curiosity',
    mapDescription: 'Explore the map and find hidden corners, local flavors and places to stay.',
    mapFilters: 'Filter map places',
    mapTouristSpots: 'Things to do',
    mapHotels: 'Hotels',
    mapRestaurants: 'Restaurants',
    mapBars: 'Bars',
    mapDisclaimer: 'Places of interest · Zoom and pan',
    mapAriaLabel: 'Interactive OpenStreetMap centered on San Andrés',
    mapDataNote: 'Map data © OpenStreetMap contributors (ODbL). Some locations are approximate; sample businesses are fictional.',
    mapDemoDisclaimer: 'Fictional listing for design purposes. It does not represent a real business or verified location.',
    demoBadge: 'SAMPLE',
    destinationBadge: 'DESTINATION',
    mapNoResultsTitle: 'No places match that search',
    mapNoResultsCopy: 'Try another name or choose a different category.',
    viewDestination: 'View destination in the catalog',
    catalogEyebrow: 'ISLA VIVA PICKS',
    catalogTitle: 'Your next stop',
    all: 'All',
    moreDetails: 'Discover more',
    whatToExperience: 'What to experience:',
    beforeYouGo: 'Before you go:',
    noResultsTitle: 'We couldn’t find that place',
    noResultsCopy: 'Try a different search or explore all destinations.',
    clearFilters: 'Show all places',
    savePlace: 'Save',
    removeSavedPlace: 'Remove from saved',
    islandTipEyebrow: 'A LOCAL TIP',
    islandTipHeadline: 'The island is best enjoyed',
    islandTipEmphasis: 'at an easy pace.',
    islandTipDescription: 'Check the weather before heading to the cays, bring sunscreen and leave every place as beautiful as you found it.',
    continueExploring: 'Keep exploring',
    footerTagline: 'A little piece of the Caribbean to take with you.',
    illustrativePhotos: 'ILLUSTRATIVE PHOTOS',
    unknownPlace: 'Place',
  },
  pt: {
    pageTitle: 'Isla Viva — Seu guia de San Andrés',
    metaDescription: 'Explore praias, ilhotas e experiências para descobrir San Andrés no seu ritmo.',
    brandHome: 'Isla Viva, início',
    appNavigation: 'Navegação da Isla Viva',
    exploreGroup: 'EXPLORE',
    discover: 'Descobrir',
    saved: 'Lugares salvos',
    categoryGroup: 'POR CATEGORIA',
    beaches: 'Praias e ilhotas',
    nature: 'Natureza',
    experiences: 'Experiências',
    islandTipTitle: 'Uma dica local',
    islandTipBody: 'Cuide do mar e leve apenas boas lembranças.',
    explore: 'Explorar',
    searchLabel: 'Buscar destinos',
    searchPlaceholder: 'Busque praias, ilhotas e experiências...',
    region: 'Caribe colombiano',
    languageLabel: 'Idioma',
    filterCategories: 'Filtrar destinos por categoria',
    welcomeEyebrow: 'SEU GUIA PESSOAL DA ILHA',
    welcomeTitle: 'Olá, viajante',
    welcomeCopy: 'Um paraíso azul espera por você. Por onde começamos?',
    places: 'lugares',
    heroKicker: 'SAN ANDRÉS · COLÔMBIA',
    heroTitleStart: 'Sete tons de azul.',
    heroTitleEnd: 'Um milhão de',
    heroTitleEmphasis: 'lembranças.',
    heroDescription: 'Ilhotas escondidas, praias de cartão-postal e passeios com clima de férias.',
    heroPhotoAlt: 'Mar turquesa do Caribe junto à costa',
    heroButton: 'Explorar o mapa',
    heroStampTop: 'O CARIBE',
    heroStampBottom: 'NO SEU RITMO',
    heroCaption: 'ILHA DE SAN ANDRÉS',
    mapEyebrow: 'A ILHA DO SEU JEITO',
    mapTitle: 'Siga sua curiosidade',
    mapDescription: 'Explore o mapa e descubra recantos, sabores locais e lugares para ficar.',
    mapFilters: 'Filtrar lugares no mapa',
    mapTouristSpots: 'Pontos turísticos',
    mapHotels: 'Hotéis',
    mapRestaurants: 'Restaurantes',
    mapBars: 'Bares',
    mapDisclaimer: 'Pontos de interesse · Aproxime e arraste',
    mapAriaLabel: 'Mapa interativo do OpenStreetMap centralizado em San Andrés',
    mapDataNote: 'Dados cartográficos © OpenStreetMap contributors (ODbL). Algumas localizações são aproximadas; os estabelecimentos de exemplo são fictícios.',
    mapDemoDisclaimer: 'Ficha fictícia para demonstrar o design. Não representa um negócio real nem uma localização verificada.',
    demoBadge: 'EXEMPLO',
    destinationBadge: 'DESTINO',
    mapNoResultsTitle: 'Nenhum lugar encontrado',
    mapNoResultsCopy: 'Tente outro nome ou escolha uma categoria diferente.',
    viewDestination: 'Ver destino no catálogo',
    catalogEyebrow: 'SELEÇÃO ISLA VIVA',
    catalogTitle: 'Sua próxima parada',
    all: 'Todos',
    moreDetails: 'Saiba mais',
    whatToExperience: 'O que aproveitar:',
    beforeYouGo: 'Antes de ir:',
    noResultsTitle: 'Não encontramos esse lugar',
    noResultsCopy: 'Tente outra busca ou explore todos os destinos.',
    clearFilters: 'Ver todos os lugares',
    savePlace: 'Salvar',
    removeSavedPlace: 'Remover dos salvos',
    islandTipEyebrow: 'UMA DICA LOCAL',
    islandTipHeadline: 'A ilha é melhor aproveitada',
    islandTipEmphasis: 'sem pressa.',
    islandTipDescription: 'Confira o clima antes de visitar as ilhotas, leve protetor solar e deixe cada lugar tão bonito quanto o encontrou.',
    continueExploring: 'Continue explorando',
    footerTagline: 'Um pedacinho do Caribe para levar com você.',
    illustrativePhotos: 'FOTOS ILUSTRATIVAS',
    unknownPlace: 'Lugar',
  },
  fr: {
    pageTitle: 'Isla Viva — Votre guide de San Andrés',
    metaDescription: 'Explorez plages, cayes et expériences pour découvrir San Andrés à votre rythme.',
    brandHome: 'Isla Viva, accueil',
    appNavigation: 'Navigation Isla Viva',
    exploreGroup: 'EXPLORER',
    discover: 'Découvrir',
    saved: 'Lieux enregistrés',
    categoryGroup: 'PAR CATÉGORIE',
    beaches: 'Plages et cayes',
    nature: 'Nature',
    experiences: 'Expériences',
    islandTipTitle: 'Un conseil local',
    islandTipBody: 'Prenez soin de la mer et ne gardez que des souvenirs.',
    explore: 'Explorer',
    searchLabel: 'Rechercher des destinations',
    searchPlaceholder: 'Rechercher plages, cayes et expériences...',
    region: 'Caraïbes colombiennes',
    languageLabel: 'Langue',
    filterCategories: 'Filtrer les destinations par catégorie',
    welcomeEyebrow: 'VOTRE GUIDE PERSONNEL DE L’ÎLE',
    welcomeTitle: 'Bonjour, voyageur',
    welcomeCopy: 'Un paradis bleu vous attend. Par où commencer ?',
    places: 'lieux',
    heroKicker: 'SAN ANDRÉS · COLOMBIE',
    heroTitleStart: 'Sept nuances de bleu.',
    heroTitleEnd: 'Un million de',
    heroTitleEmphasis: 'souvenirs.',
    heroDescription: 'Cayes secrets, plages de carte postale et escapades aux airs de vacances.',
    heroPhotoAlt: 'Mer turquoise des Caraïbes au bord de la côte',
    heroButton: 'Explorer la carte',
    heroStampTop: 'LES CARAÏBES',
    heroStampBottom: 'À VOTRE RYTHME',
    heroCaption: 'ÎLE DE SAN ANDRÉS',
    mapEyebrow: 'L’ÎLE, À VOTRE FAÇON',
    mapTitle: 'Suivez votre curiosité',
    mapDescription: 'Explorez la carte et découvrez des recoins, des saveurs et des hébergements.',
    mapFilters: 'Filtrer les lieux sur la carte',
    mapTouristSpots: 'Sites touristiques',
    mapHotels: 'Hôtels',
    mapRestaurants: 'Restaurants',
    mapBars: 'Bars',
    mapDisclaimer: 'Points d’intérêt · Zoom et déplacement',
    mapAriaLabel: 'Carte interactive OpenStreetMap centrée sur San Andrés',
    mapDataNote: 'Cartographie © OpenStreetMap contributors (ODbL). Certaines positions sont approximatives ; les commerces proposés en exemple sont fictifs.',
    mapDemoDisclaimer: 'Fiche fictive à titre de démonstration. Elle ne représente ni un commerce réel ni une adresse vérifiée.',
    demoBadge: 'EXEMPLE',
    destinationBadge: 'DESTINATION',
    mapNoResultsTitle: 'Aucun lieu ne correspond à cette recherche',
    mapNoResultsCopy: 'Essayez un autre nom ou choisissez une autre catégorie.',
    viewDestination: 'Voir la destination dans le catalogue',
    catalogEyebrow: 'LA SÉLECTION ISLA VIVA',
    catalogTitle: 'Votre prochaine étape',
    all: 'Tout',
    moreDetails: 'En savoir plus',
    whatToExperience: 'À découvrir :',
    beforeYouGo: 'Avant de partir :',
    noResultsTitle: 'Lieu introuvable',
    noResultsCopy: 'Essayez une autre recherche ou explorez toutes les destinations.',
    clearFilters: 'Voir tous les lieux',
    savePlace: 'Enregistrer',
    removeSavedPlace: 'Retirer des favoris',
    islandTipEyebrow: 'UN CONSEIL LOCAL',
    islandTipHeadline: 'L’île se savoure',
    islandTipEmphasis: 'sans se presser.',
    islandTipDescription: 'Vérifiez la météo avant de partir vers les cayes, prenez de la crème solaire et laissez chaque endroit aussi beau que vous l’avez trouvé.',
    continueExploring: 'Continuer à explorer',
    footerTagline: 'Un petit morceau des Caraïbes à emporter avec vous.',
    illustrativePhotos: 'PHOTOS ILLUSTRATIVES',
    unknownPlace: 'Lieu',
  },
};

export function isLanguage(value: string): value is Language {
  return value === 'es' || value === 'en' || value === 'pt' || value === 'fr';
}

export const DESTINATION_TRANSLATIONS: Partial<
  Record<Language, Record<number, DestinationTranslation>>
> = {
  en: {
    1: { name: 'Johnny Cay', categoryLabel: 'BEACHES & CAYS', label: 'THE FAVORITE', description: 'Palm trees, white sand and seven shades of blue on an unforgettable cay.', experience: 'Enjoy the beach, the scenery and the turquoise shades around the cay.', tip: 'Check the weather and tour availability before setting out.', duration: 'Day trip' },
    2: { name: 'Aquarium & Haynes Cay', categoryLabel: 'BEACHES & CAYS', label: 'CRYSTAL-CLEAR WATER', description: 'Walk across the sea and discover a natural aquarium in clear waters.', experience: 'Explore the marine surroundings and enjoy the clear water between the cays.', tip: 'Respect marine life and check sea conditions for the boat transfer.', duration: '3–4 hours' },
    3: { name: 'La Piscinita', categoryLabel: 'NATURE', label: 'UNDERWATER', description: 'A natural spot for swimming and watching colorful fish.', experience: 'Take a swim in a natural setting of rock and sea.', tip: 'Bring your snorkeling gear and follow local guidance.', duration: '2–3 hours' },
    4: { name: 'Rocky Cay', categoryLabel: 'BEACHES & CAYS', label: 'EASYGOING PLAN', description: 'A peaceful walk through shallow water to a small cay.', experience: 'Enjoy the beach and admire the cay from the shore.', tip: 'The walk depends on sea conditions; do not attempt it in rough water.', duration: '2–4 hours' },
    5: { name: 'West View', categoryLabel: 'EXPERIENCES', label: 'TAKE THE PLUNGE', description: 'Sea ladders and a little Caribbean adventure.', experience: 'Take a dip and enjoy the scenery along the west coast.', tip: 'Check access and sea conditions before entering the water.', duration: '1–2 hours' },
    6: { name: 'Morgan’s Cave', categoryLabel: 'EXPERIENCES', label: 'PIRATE TALES', description: 'A stop to discover the island’s legends and past.', experience: 'Discover local stories that are part of the island’s identity.', tip: 'Confirm opening times and access with the venue before your visit.', duration: '1–2 hours' },
    7: { name: 'Blowhole', categoryLabel: 'NATURE', label: 'NATURE’S POWER', description: 'The sea pushes through the rocks in this curious natural feature.', experience: 'Watch the waves and the formations along the coast.', tip: 'The effect depends on sea conditions; keep a safe distance from the rocks and edge.', duration: '30–60 min' },
    8: { name: 'Spratt Bight', categoryLabel: 'BEACHES & CAYS', label: 'IN THE HEART OF THE ISLAND', description: 'The town beach for a stroll, a sunset and a slower pace.', experience: 'Walk along the beach and the waterfront promenade downtown.', tip: 'Enjoy the sunset and help keep the beach and its surroundings clean.', duration: 'At your own pace' },
  },
  pt: {
    1: { name: 'Johnny Cay', categoryLabel: 'PRAIAS E ILHOTAS', label: 'O FAVORITO', description: 'Coqueiros, areia branca e sete tons de azul em uma ilhota inesquecível.', experience: 'Aproveite a praia, a paisagem e os tons turquesa ao redor da ilhota.', tip: 'Confira o clima e a disponibilidade dos passeios antes de sair.', duration: 'Passeio de um dia' },
    2: { name: 'Aquário & Haynes Cay', categoryLabel: 'PRAIAS E ILHOTAS', label: 'ÁGUA CRISTALINA', description: 'Caminhe sobre o mar e descubra um aquário natural de águas transparentes.', experience: 'Explore o ambiente marinho e aproveite as águas claras entre as ilhotas.', tip: 'Respeite a vida marinha e confira as condições do mar para o traslado.', duration: '3–4 horas' },
    3: { name: 'La Piscinita', categoryLabel: 'NATUREZA', label: 'SUBAQUÁTICO', description: 'Um lugar natural para nadar e observar peixes coloridos.', experience: 'Tome um banho em um ambiente natural de pedras e mar.', tip: 'Leve seu equipamento de snorkel e siga as orientações locais.', duration: '2–3 horas' },
    4: { name: 'Rocky Cay', categoryLabel: 'PRAIAS E ILHOTAS', label: 'PASSEIO TRANQUILO', description: 'Uma caminhada tranquila por águas rasas até uma pequena ilhota.', experience: 'Aproveite a praia e admire a ilhota a partir da costa.', tip: 'A travessia depende das condições do mar; não tente com ondas fortes.', duration: '2–4 horas' },
    5: { name: 'West View', categoryLabel: 'EXPERIÊNCIAS', label: 'MERGULHE NESSA', description: 'Escadas para o mar e um pouco de aventura caribenha.', experience: 'Dê um mergulho e aproveite a paisagem da costa oeste.', tip: 'Confira o acesso e as condições do mar antes de entrar na água.', duration: '1–2 horas' },
    6: { name: 'Caverna de Morgan', categoryLabel: 'EXPERIÊNCIAS', label: 'HISTÓRIAS DE PIRATAS', description: 'Uma parada para conhecer as lendas e o passado da ilha.', experience: 'Conheça histórias locais que fazem parte da identidade da ilha.', tip: 'Confirme os horários e o acesso com o local antes da visita.', duration: '1–2 horas' },
    7: { name: 'Sopro do Mar', categoryLabel: 'NATUREZA', label: 'FORÇA DA NATUREZA', description: 'O mar passa pelas rochas neste curioso fenômeno natural.', experience: 'Observe as ondas e as formações da costa.', tip: 'O fenômeno depende do mar; mantenha distância segura das rochas e da borda.', duration: '30–60 min' },
    8: { name: 'Spratt Bight', categoryLabel: 'PRAIAS E ILHOTAS', label: 'NO CORAÇÃO DA ILHA', description: 'A praia urbana para caminhar, ver o pôr do sol e desacelerar.', experience: 'Caminhe pela praia e pelo calçadão à beira-mar no centro.', tip: 'Aproveite o pôr do sol e ajude a manter a praia limpa.', duration: 'No seu ritmo' },
  },
  fr: {
    1: { name: 'Johnny Cay', categoryLabel: 'PLAGES ET CAYES', label: 'LE FAVORI', description: 'Palmiers, sable blanc et sept nuances de bleu sur un caye inoubliable.', experience: 'Profitez de la plage, du paysage et des eaux turquoise autour du caye.', tip: 'Vérifiez la météo et la disponibilité des excursions avant de partir.', duration: 'Excursion à la journée' },
    2: { name: 'Aquarium et Haynes Cay', categoryLabel: 'PLAGES ET CAYES', label: 'EAU CRISTALLINE', description: 'Marchez sur la mer et découvrez un aquarium naturel aux eaux transparentes.', experience: 'Explorez le milieu marin et profitez des eaux claires entre les cayes.', tip: 'Respectez la vie marine et vérifiez les conditions de mer pour le transfert.', duration: '3–4 heures' },
    3: { name: 'La Piscinita', categoryLabel: 'NATURE', label: 'SOUS L’EAU', description: 'Un site naturel pour nager et observer des poissons colorés.', experience: 'Profitez d’une baignade dans un cadre naturel de rochers et de mer.', tip: 'Apportez votre équipement de plongée avec tuba et suivez les consignes locales.', duration: '2–3 heures' },
    4: { name: 'Rocky Cay', categoryLabel: 'PLAGES ET CAYES', label: 'ESCAPADE TRANQUILLE', description: 'Une promenade paisible dans les eaux peu profondes jusqu’à un petit caye.', experience: 'Profitez de la plage et admirez le caye depuis le rivage.', tip: 'La traversée dépend de l’état de la mer ; évitez-la en cas de fortes vagues.', duration: '2–4 heures' },
    5: { name: 'West View', categoryLabel: 'EXPÉRIENCES', label: 'À L’EAU !', description: 'Des escaliers vers la mer et une touche d’aventure caribéenne.', experience: 'Baignez-vous et profitez du paysage de la côte ouest.', tip: 'Vérifiez l’accès et l’état de la mer avant d’entrer dans l’eau.', duration: '1–2 heures' },
    6: { name: 'Grotte de Morgan', categoryLabel: 'EXPÉRIENCES', label: 'LÉGENDES DE PIRATES', description: 'Une étape pour découvrir les légendes et le passé de l’île.', experience: 'Découvrez les récits locaux qui font partie de l’identité de l’île.', tip: 'Confirmez les horaires et les conditions d’accès avant votre visite.', duration: '1–2 heures' },
    7: { name: 'Trou souffleur', categoryLabel: 'NATURE', label: 'FORCE DE LA NATURE', description: 'La mer s’engouffre dans les rochers dans ce phénomène naturel étonnant.', experience: 'Observez les vagues et les formations du littoral.', tip: 'Le phénomène dépend de l’état de la mer ; restez à distance des rochers et du bord.', duration: '30–60 min' },
    8: { name: 'Spratt Bight', categoryLabel: 'PLAGES ET CAYES', label: 'AU CŒUR DE L’ÎLE', description: 'La plage urbaine idéale pour se promener, admirer le coucher du soleil et ralentir.', experience: 'Promenez-vous sur la plage et le front de mer du centre-ville.', tip: 'Profitez du coucher du soleil et contribuez à garder la plage propre.', duration: 'À votre rythme' },
  },
};

export const MAP_PLACE_TRANSLATIONS: Partial<
  Record<Language, Record<string, MapPlaceTranslation>>
> = {
  en: {
    'johnny-cay': { name: 'Johnny Cay', categoryLabel: 'CAY', sector: 'North coast', description: 'A small cay of pale sand, palm trees and turquoise water just off the island.', highlight: 'Perfect for a beach escape and a day surrounded by shades of blue.' },
    'spratt-bight': { name: 'Spratt Bight', categoryLabel: 'BEACH', sector: 'Downtown · North End', description: 'The island’s town beach, with a waterfront promenade and Caribbean views.', highlight: 'An easy plan for a seaside walk and sunset.' },
    acuario: { name: 'Aquarium & Haynes Cay', categoryLabel: 'CAY', sector: 'San Luis · east coast', description: 'Two cays surrounded by clear, shallow water.', highlight: 'A boat trip to enjoy the water’s colors and explore at an easy pace.' },
    'rocky-cay': { name: 'Rocky Cay', categoryLabel: 'CAY', sector: 'San Luis', description: 'A small cay near the beach that can be reached on foot when sea conditions allow.', highlight: 'Check sea conditions and follow local guidance before crossing.' },
    'cueva-morgan': { name: 'Morgan’s Cave', categoryLabel: 'CULTURE', sector: 'West coast', description: 'A place linked to pirate legends and the island’s popular memory.', highlight: 'A different kind of stop, full of local stories and culture.' },
    'la-piscinita': { name: 'La Piscinita', categoryLabel: 'NATURE', sector: 'Old Sam · west coast', description: 'A natural pool of volcanic rock beside the Caribbean Sea.', highlight: 'Bring snorkeling gear if you want to observe marine life.' },
    'west-view': { name: 'West View', categoryLabel: 'EXPERIENCE', sector: 'West coast', description: 'A sea access point known for its platforms and swimming spots.', highlight: 'A good option for a swim and a bit of adventure.' },
    'hoyo-soplador': { name: 'Blowhole', categoryLabel: 'NATURE', sector: 'Southern tip', description: 'A coastal formation where waves can push air through the rocks under certain conditions.', highlight: 'The effect depends on the sea; observe from a safe distance.' },
    'hotel-coral': { name: 'Coral Breeze Hotel', categoryLabel: 'ACCOMMODATION', sector: 'Downtown · illustrative point', description: 'A sample listing showing how accommodation could appear on the map.', highlight: 'A real listing could include verified amenities, contact details, photos and availability.' },
    'posada-marea': { name: 'Calm Tide Guesthouse', categoryLabel: 'ACCOMMODATION', sector: 'San Luis · illustrative point', description: 'A fictional sample listing for a small guesthouse near the coast.', highlight: 'The name and location are examples and do not belong to a real business.' },
    'restaurante-raizal': { name: 'Raizal Kitchen', categoryLabel: 'RESTAURANT', sector: 'Downtown · illustrative point', description: 'A sample listing for an island-style restaurant.', highlight: 'A real listing could include a menu, hours, contact details and dietary options.' },
    'restaurante-mar': { name: 'Sea Table', categoryLabel: 'RESTAURANT', sector: 'San Luis · illustrative point', description: 'A sample restaurant listing to demonstrate finding places to eat.', highlight: 'Fictional name and location; replace with verified information before publishing.' },
    'bar-atardecer': { name: 'Sunset Bar', categoryLabel: 'BAR', sector: 'West coast · illustrative point', description: 'A sample listing for a bar with a Caribbean atmosphere.', highlight: 'These details are examples, not a recommendation for a real venue.' },
  },
  pt: {
    'johnny-cay': { name: 'Johnny Cay', categoryLabel: 'ILHOTA', sector: 'Costa norte', description: 'Uma pequena ilhota de areia clara, coqueiros e mar turquesa diante da ilha.', highlight: 'Ideal para uma escapada de praia e um dia cercado por tons de azul.' },
    'spratt-bight': { name: 'Spratt Bight', categoryLabel: 'PRAIA', sector: 'Centro · North End', description: 'A praia urbana da ilha, com calçadão à beira-mar e vista para o Caribe.', highlight: 'Um passeio fácil para caminhar junto ao mar e ver o pôr do sol.' },
    acuario: { name: 'Aquário & Haynes Cay', categoryLabel: 'ILHOTA', sector: 'San Luis · costa leste', description: 'Duas ilhotas cercadas por águas claras e rasas.', highlight: 'Um passeio de barco para apreciar as cores do mar sem pressa.' },
    'rocky-cay': { name: 'Rocky Cay', categoryLabel: 'ILHOTA', sector: 'San Luis', description: 'Uma pequena ilhota perto da praia, acessível a pé quando as condições do mar permitem.', highlight: 'Confira as condições do mar e siga as orientações locais antes de atravessar.' },
    'cueva-morgan': { name: 'Caverna de Morgan', categoryLabel: 'CULTURA', sector: 'Costa oeste', description: 'Um lugar ligado às lendas de piratas e à memória popular da ilha.', highlight: 'Uma parada diferente, cheia de histórias e cultura local.' },
    'la-piscinita': { name: 'La Piscinita', categoryLabel: 'NATUREZA', sector: 'Old Sam · costa oeste', description: 'Uma piscina natural de rocha vulcânica ao lado do mar do Caribe.', highlight: 'Leve equipamento de snorkel para observar a vida marinha.' },
    'west-view': { name: 'West View', categoryLabel: 'EXPERIÊNCIA', sector: 'Costa oeste', description: 'Um ponto de acesso ao mar conhecido por suas plataformas e áreas para nadar.', highlight: 'Uma boa opção para nadar e viver um pouco de aventura.' },
    'hoyo-soplador': { name: 'Sopro do Mar', categoryLabel: 'NATUREZA', sector: 'Ponta sul', description: 'Uma formação costeira onde as ondas podem empurrar o ar pelas rochas.', highlight: 'O efeito depende do mar; observe a uma distância segura.' },
    'hotel-coral': { name: 'Hotel Brisa de Coral', categoryLabel: 'HOSPEDAGEM', sector: 'Centro · ponto ilustrativo', description: 'Ficha de exemplo para mostrar como uma hospedagem poderia aparecer no mapa.', highlight: 'Uma ficha real poderia incluir serviços, contato, fotos e disponibilidade verificados.' },
    'posada-marea': { name: 'Pousada Maré Serena', categoryLabel: 'HOSPEDAGEM', sector: 'San Luis · ponto ilustrativo', description: 'Ficha fictícia de exemplo para uma pequena pousada perto da costa.', highlight: 'O nome e a localização são exemplos e não correspondem a um negócio real.' },
    'restaurante-raizal': { name: 'Cozinha Raizal', categoryLabel: 'RESTAURANTE', sector: 'Centro · ponto ilustrativo', description: 'Ficha de exemplo para um restaurante de culinária da ilha.', highlight: 'Uma ficha real poderia incluir cardápio, horários, contato e opções alimentares.' },
    'restaurante-mar': { name: 'Mesa do Mar', categoryLabel: 'RESTAURANTE', sector: 'San Luis · ponto ilustrativo', description: 'Restaurante de exemplo para demonstrar a busca por lugares para comer.', highlight: 'Nome e localização fictícios; substitua por informações verificadas antes de publicar.' },
    'bar-atardecer': { name: 'Bar do Pôr do Sol', categoryLabel: 'BAR', sector: 'Costa oeste · ponto ilustrativo', description: 'Ficha de exemplo para um bar com clima caribenho.', highlight: 'Os dados são apenas ilustrativos; não representam um estabelecimento real.' },
  },
  fr: {
    'johnny-cay': { name: 'Johnny Cay', categoryLabel: 'CAYE', sector: 'Côte nord', description: 'Un petit caye de sable clair, de palmiers et d’eau turquoise au large de l’île.', highlight: 'Idéal pour une escapade à la plage au milieu de nuances de bleu.' },
    'spratt-bight': { name: 'Spratt Bight', categoryLabel: 'PLAGE', sector: 'Centre · North End', description: 'La plage urbaine de l’île, avec sa promenade en bord de mer et ses vues sur les Caraïbes.', highlight: 'Une promenade facile au bord de l’eau, idéale au coucher du soleil.' },
    acuario: { name: 'Aquarium et Haynes Cay', categoryLabel: 'CAYE', sector: 'San Luis · côte est', description: 'Deux cayes entourés d’eaux claires et peu profondes.', highlight: 'Une sortie en bateau pour admirer les couleurs de la mer sans se presser.' },
    'rocky-cay': { name: 'Rocky Cay', categoryLabel: 'CAYE', sector: 'San Luis', description: 'Un petit caye près de la plage, accessible à pied lorsque les conditions de mer le permettent.', highlight: 'Vérifiez l’état de la mer et suivez les conseils locaux avant la traversée.' },
    'cueva-morgan': { name: 'Grotte de Morgan', categoryLabel: 'CULTURE', sector: 'Côte ouest', description: 'Un lieu lié aux légendes de pirates et à la mémoire populaire de l’île.', highlight: 'Une étape différente, riche en récits et en culture locale.' },
    'la-piscinita': { name: 'La Piscinita', categoryLabel: 'NATURE', sector: 'Old Sam · côte ouest', description: 'Une piscine naturelle de roche volcanique au bord de la mer des Caraïbes.', highlight: 'Apportez votre équipement de plongée avec tuba pour observer la vie marine.' },
    'west-view': { name: 'West View', categoryLabel: 'EXPÉRIENCE', sector: 'Côte ouest', description: 'Un accès à la mer connu pour ses plateformes et ses zones de baignade.', highlight: 'Une bonne option pour se baigner et vivre une petite aventure.' },
    'hoyo-soplador': { name: 'Trou souffleur', categoryLabel: 'NATURE', sector: 'Pointe sud', description: 'Une formation côtière où les vagues peuvent pousser l’air à travers les rochers.', highlight: 'Le phénomène dépend de la mer ; observez-le à bonne distance.' },
    'hotel-coral': { name: 'Hôtel Brise de Corail', categoryLabel: 'HÉBERGEMENT', sector: 'Centre · point indicatif', description: 'Une fiche de démonstration montrant comment un hébergement pourrait apparaître sur la carte.', highlight: 'Une vraie fiche pourrait présenter des services, un contact, des photos et des disponibilités vérifiés.' },
    'posada-marea': { name: 'Auberge Marée calme', categoryLabel: 'HÉBERGEMENT', sector: 'San Luis · point indicatif', description: 'Une fiche fictive pour illustrer une petite auberge près de la côte.', highlight: 'Le nom et l’emplacement sont fictifs et ne correspondent pas à un établissement réel.' },
    'restaurante-raizal': { name: 'Cuisine raizal', categoryLabel: 'RESTAURANT', sector: 'Centre · point indicatif', description: 'Une fiche de démonstration pour un restaurant de cuisine insulaire.', highlight: 'Une vraie fiche pourrait présenter le menu, les horaires, le contact et les options alimentaires.' },
    'restaurante-mar': { name: 'La Table de la mer', categoryLabel: 'RESTAURANT', sector: 'San Luis · point indicatif', description: 'Un restaurant fictif pour illustrer la recherche de lieux où manger.', highlight: 'Nom et emplacement fictifs ; remplacez-les par des informations vérifiées avant publication.' },
    'bar-atardecer': { name: 'Bar du coucher de soleil', categoryLabel: 'BAR', sector: 'Côte ouest · point indicatif', description: 'Une fiche de démonstration pour un bar à l’ambiance caribéenne.', highlight: 'Ces informations sont fictives et ne recommandent aucun établissement réel.' },
  },
};

export const DESTINATION_ALT_TRANSLATIONS: Partial<Record<Language, Record<number, string>>> = {
  en: {
    1: 'Turquoise water and white surf on a Caribbean beach',
    2: 'People enjoying an activity in tropical waters',
    3: 'Snorkeling among fish in tropical waters',
    4: 'Tropical beach with pale sand and blue water',
    5: 'Panoramic view of a tropical coastline',
    6: 'Caribbean waves beside a rocky coast',
    7: 'Rocky coastal landscape facing the sea',
    8: 'Pale sand and blue water beside a Caribbean beach',
  },
  pt: {
    1: 'Água turquesa e ondas brancas em uma praia caribenha',
    2: 'Pessoas aproveitando uma atividade em águas tropicais',
    3: 'Mergulho entre peixes em águas tropicais',
    4: 'Praia tropical de areia clara e mar azul',
    5: 'Vista panorâmica de uma costa tropical',
    6: 'Ondas do Caribe junto a uma costa rochosa',
    7: 'Paisagem de costa rochosa diante do mar',
    8: 'Areia clara e mar azul junto a uma praia caribenha',
  },
  fr: {
    1: 'Eau turquoise et écume blanche sur une plage des Caraïbes',
    2: 'Personnes profitant d’une activité dans les eaux tropicales',
    3: 'Plongée avec tuba parmi les poissons dans les eaux tropicales',
    4: 'Plage tropicale de sable clair et d’eau bleue',
    5: 'Vue panoramique sur une côte tropicale',
    6: 'Vagues des Caraïbes près d’une côte rocheuse',
    7: 'Paysage de côte rocheuse face à la mer',
    8: 'Sable clair et mer bleue au bord d’une plage des Caraïbes',
  },
};
