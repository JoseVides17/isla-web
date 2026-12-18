import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { Destination, filterDestinations } from './destination-filter';
import { filterMapPlaces, MapPlace } from './map-places';

const places: Destination[] = [
  {
    id: 1,
    name: 'Johnny Cay',
    category: 'beach',
    categoryLabel: 'PLAYAS Y CAYOS',
    label: 'FAVORITO',
    description: 'Arena y mar azul.',
    experience: 'Playa y mar.',
    tip: 'Verifica el clima.',
    duration: 'Plan de día',
    image: '',
    alt: '',
  },
  {
    id: 2,
    name: 'La Piscinita',
    category: 'nature',
    categoryLabel: 'NATURALEZA',
    label: 'BAJO EL AGUA',
    description: 'Un rincón para nadar.',
    experience: 'Nadar en el mar.',
    tip: 'Sigue las indicaciones.',
    duration: '2 horas',
    image: '',
    alt: '',
  },
];

test('combines category and case-insensitive search', () => {
  assert.deepEqual(filterDestinations(places, 'beach', 'JOHNNY', []).map((place) => place.id), [1]);
  assert.deepEqual(filterDestinations(places, 'beach', 'piscinita', []), []);
});

test('shows only saved places in the favorites view', () => {
  assert.deepEqual(
    filterDestinations(places, 'favorites', '', [2]).map((place) => place.name),
    ['La Piscinita'],
  );
});

test('ignores surrounding whitespace and returns an empty result for no match', () => {
  assert.deepEqual(filterDestinations(places, 'all', '  cay  ', []).map((place) => place.id), [1]);
  assert.deepEqual(filterDestinations(places, 'all', 'sin resultados', []), []);
});

const mapPlaces: MapPlace[] = [
  {
    id: 'johnny-cay',
    name: 'Johnny Cay',
    category: 'destination',
    categoryLabel: 'CAYO',
    icon: '✦',
    lat: 12.6,
    lng: -81.69,
    sector: 'Costa norte',
    description: 'Cayo y playa.',
    highlight: 'Agua turquesa.',
    isDemo: false,
  },
  {
    id: 'hotel-demo',
    name: 'Hotel Brisa Coral',
    category: 'hotel',
    categoryLabel: 'ALOJAMIENTO',
    icon: '⌂',
    lat: 12.55,
    lng: -81.7,
    sector: 'Centro',
    description: 'Ficha ilustrativa.',
    highlight: 'Datos ficticios.',
    isDemo: true,
  },
];

test('filters map markers by type and searches their place details', () => {
  assert.deepEqual(filterMapPlaces(mapPlaces, 'hotel', '').map((place) => place.id), ['hotel-demo']);
  assert.deepEqual(filterMapPlaces(mapPlaces, 'all', 'costa norte').map((place) => place.name), [
    'Johnny Cay',
  ]);
  assert.deepEqual(filterMapPlaces(mapPlaces, 'bar', ''), []);
});
