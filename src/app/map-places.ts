export type MapPlaceCategory = 'all' | 'destination' | 'hotel' | 'restaurant' | 'bar';

export interface MapPlace {
  id: string;
  name: string;
  category: Exclude<MapPlaceCategory, 'all'>;
  categoryLabel: string;
  icon: string;
  lat: number;
  lng: number;
  sector: string;
  description: string;
  highlight: string;
  isDemo: boolean;
}

export const MAP_PLACES: readonly MapPlace[] = [
  {
    id: 'johnny-cay',
    name: 'Johnny Cay',
    category: 'destination',
    categoryLabel: 'CAYO',
    icon: '✦',
    lat: 12.5993119,
    lng: -81.6899372,
    sector: 'Costa norte',
    description: 'Un pequeño cayo de arena clara, palmeras y mar turquesa frente a la isla.',
    highlight: 'Ideal para una escapada de playa y un día entre aguas de muchos tonos.',
    isDemo: false,
  },
  {
    id: 'spratt-bight',
    name: 'Spratt Bight',
    category: 'destination',
    categoryLabel: 'PLAYA',
    icon: '✦',
    lat: 12.58706,
    lng: -81.6985958,
    sector: 'Centro · North End',
    description: 'La playa urbana de la isla, con paseo peatonal y vistas al Caribe.',
    highlight: 'Un plan sencillo para caminar junto al mar y ver el atardecer.',
    isDemo: false,
  },
  {
    id: 'acuario',
    name: 'Acuario & Haynes Cay',
    category: 'destination',
    categoryLabel: 'CAYO',
    icon: '✦',
    lat: 12.5527776,
    lng: -81.6887698,
    sector: 'San Luis · costa oriental',
    description: 'Dos cayos rodeados por aguas claras y poco profundas.',
    highlight: 'Un paseo para disfrutar el color del mar y explorar con calma.',
    isDemo: false,
  },
  {
    id: 'rocky-cay',
    name: 'Rocky Cay',
    category: 'destination',
    categoryLabel: 'CAYO',
    icon: '✦',
    lat: 12.5415702,
    lng: -81.7018449,
    sector: 'San Luis',
    description: 'Un cayo cercano a la playa al que se llega caminando cuando las condiciones del mar lo permiten.',
    highlight: 'Consulta el estado del mar antes de caminar y sigue las indicaciones locales.',
    isDemo: false,
  },
  {
    id: 'cueva-morgan',
    name: 'Cueva de Morgan',
    category: 'destination',
    categoryLabel: 'CULTURA',
    icon: '✦',
    lat: 12.5423999,
    lng: -81.7294672,
    sector: 'Costa occidental',
    description: 'Un lugar ligado a las leyendas de piratas y a la memoria popular de la isla.',
    highlight: 'Una parada distinta para sumar historias y cultura al recorrido.',
    isDemo: false,
  },
  {
    id: 'la-piscinita',
    name: 'La Piscinita',
    category: 'destination',
    categoryLabel: 'NATURALEZA',
    icon: '✦',
    lat: 12.5085897,
    lng: -81.7296216,
    sector: 'Old Sam · costa occidental',
    description: 'Una piscina natural de roca volcánica junto al mar Caribe.',
    highlight: 'Lleva equipo de snorkel si quieres observar la vida marina.',
    isDemo: false,
  },
  {
    id: 'west-view',
    name: 'West View',
    category: 'destination',
    categoryLabel: 'EXPERIENCIA',
    icon: '✦',
    lat: 12.5207847,
    lng: -81.7284936,
    sector: 'Costa occidental',
    description: 'Un punto de acceso al mar conocido por sus plataformas y zonas para nadar.',
    highlight: 'Una opción para quienes buscan un chapuzón y algo de aventura.',
    isDemo: false,
  },
  {
    id: 'hoyo-soplador',
    name: 'Hoyo Soplador',
    category: 'destination',
    categoryLabel: 'NATURALEZA',
    icon: '✦',
    lat: 12.4813583,
    lng: -81.7311075,
    sector: 'Punta sur',
    description: 'Una formación costera donde, con ciertas condiciones, el oleaje impulsa aire por las rocas.',
    highlight: 'El efecto depende del estado del mar; observa desde una distancia segura.',
    isDemo: false,
  },
  {
    id: 'hotel-coral',
    name: 'Hotel Brisa Coral',
    category: 'hotel',
    categoryLabel: 'ALOJAMIENTO',
    icon: '⌂',
    lat: 12.5845,
    lng: -81.7005,
    sector: 'Centro · punto ilustrativo',
    description: 'Ficha de demostración para mostrar cómo se vería un alojamiento en el mapa.',
    highlight: 'Aquí se podrían consultar servicios, contacto, fotos y disponibilidad verificados.',
    isDemo: true,
  },
  {
    id: 'posada-marea',
    name: 'Posada Marea Serena',
    category: 'hotel',
    categoryLabel: 'ALOJAMIENTO',
    icon: '⌂',
    lat: 12.552,
    lng: -81.705,
    sector: 'San Luis · punto ilustrativo',
    description: 'Ficha ficticia de ejemplo para una posada pequeña cerca de la costa.',
    highlight: 'La ubicación y los detalles son de demostración, no corresponden a un negocio real.',
    isDemo: true,
  },
  {
    id: 'restaurante-raizal',
    name: 'Cocina Raizal',
    category: 'restaurant',
    categoryLabel: 'RESTAURANTE',
    icon: '✣',
    lat: 12.5835,
    lng: -81.696,
    sector: 'Centro · punto ilustrativo',
    description: 'Ejemplo de ficha para un restaurante de cocina isleña.',
    highlight: 'En una ficha real se incluirían menú, horarios, contacto y opciones alimentarias.',
    isDemo: true,
  },
  {
    id: 'restaurante-mar',
    name: 'Mesa del Mar',
    category: 'restaurant',
    categoryLabel: 'RESTAURANTE',
    icon: '✣',
    lat: 12.547,
    lng: -81.7045,
    sector: 'San Luis · punto ilustrativo',
    description: 'Ejemplo de restaurante para ilustrar la exploración de sitios para comer.',
    highlight: 'Nombre y ubicación ficticios; reemplazar con información revisada antes de publicar.',
    isDemo: true,
  },
  {
    id: 'bar-atardecer',
    name: 'Bar Atardecer',
    category: 'bar',
    categoryLabel: 'BAR',
    icon: '◒',
    lat: 12.56,
    lng: -81.72,
    sector: 'Costa occidental · punto ilustrativo',
    description: 'Ficha de ejemplo para un bar con ambiente caribeño.',
    highlight: 'Los datos son demostrativos; no son una recomendación de un establecimiento real.',
    isDemo: true,
  },
];

export function filterMapPlaces(
  places: readonly MapPlace[],
  category: MapPlaceCategory,
  searchTerm: string,
): MapPlace[] {
  const query = searchTerm.trim().toLocaleLowerCase('es');

  return places.filter((place) => {
    const matchesCategory = category === 'all' || place.category === category;
    const searchableText = `${place.name} ${place.categoryLabel} ${place.sector} ${place.description}`.toLocaleLowerCase('es');
    return matchesCategory && searchableText.includes(query);
  });
}
