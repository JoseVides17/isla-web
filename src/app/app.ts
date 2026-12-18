import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  inject,
  NgZone,
  OnDestroy,
  computed,
  effect,
  signal,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';
import { Meta, Title } from '@angular/platform-browser';
import { CategoryFilter, Destination, filterDestinations } from './destination-filter';
import { filterMapPlaces, MAP_PLACES, MapPlace, MapPlaceCategory } from './map-places';
import {
  DESTINATION_TRANSLATIONS,
  DESTINATION_ALT_TRANSLATIONS,
  isLanguage,
  Language,
  MAP_PLACE_TRANSLATIONS,
  UI_TEXT,
} from './translations';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit, OnDestroy {
  readonly destinations: readonly Destination[] = [
    {
      id: 1,
      name: 'Johnny Cay',
      category: 'beach',
      categoryLabel: 'PLAYAS Y CAYOS',
      label: 'EL FAVORITO',
      description: 'Palmeras, arena blanca y mar de siete colores en un cayo inolvidable.',
      experience: 'Disfruta de la playa, el paisaje y los tonos turquesa que rodean el cayo.',
      tip: 'Verifica el clima y la operación de los recorridos antes de salir.',
      duration: 'Plan de día',
      image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85',
      alt: 'Agua turquesa y espuma blanca en una playa caribeña',
    },
    {
      id: 2,
      name: 'Acuario & Haynes Cay',
      category: 'beach',
      categoryLabel: 'PLAYAS Y CAYOS',
      label: 'AGUA DE CRISTAL',
      description: 'Camina sobre el mar y descubre un acuario natural de aguas transparentes.',
      experience: 'Explora el entorno marino y disfruta del agua clara entre los cayos.',
      tip: 'Respeta la vida marina y consulta las condiciones del mar para el traslado.',
      duration: '3–4 horas',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85',
      alt: 'Personas disfrutando una actividad en aguas tropicales',
    },
    {
      id: 3,
      name: 'La Piscinita',
      category: 'nature',
      categoryLabel: 'NATURALEZA',
      label: 'BAJO EL AGUA',
      description: 'Un rincón natural para nadar y observar peces de colores.',
      experience: 'Disfruta de un baño en un entorno natural de roca y mar.',
      tip: 'Lleva tu equipo de snorkel y sigue las indicaciones del lugar.',
      duration: '2–3 horas',
      image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=900&q=85',
      alt: 'Buceo entre peces en aguas tropicales',
    },
    {
      id: 4,
      name: 'Rocky Cay',
      category: 'beach',
      categoryLabel: 'PLAYAS Y CAYOS',
      label: 'PLAN RELAJADO',
      description: 'Una caminata tranquila por aguas bajas hasta un pequeño cayo.',
      experience: 'Camina por la zona de playa y contempla el cayo desde la costa.',
      tip: 'La caminata depende de las condiciones del mar; no la intentes con oleaje fuerte.',
      duration: '2–4 horas',
      image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=85',
      alt: 'Playa tropical de arena clara y mar azul',
    },
    {
      id: 5,
      name: 'West View',
      category: 'experience',
      categoryLabel: 'EXPERIENCIAS',
      label: 'UN CLAVADO Y LISTO',
      description: 'Escaleras al mar y una dosis de aventura caribeña.',
      experience: 'Date un chapuzón y disfruta del paisaje de la costa occidental.',
      tip: 'Revisa las condiciones y la seguridad del acceso antes de entrar al agua.',
      duration: '1–2 horas',
      image: 'https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=900&q=85',
      alt: 'Vista panorámica de una costa tropical',
    },
    {
      id: 6,
      name: 'Cueva de Morgan',
      category: 'experience',
      categoryLabel: 'EXPERIENCIAS',
      label: 'HISTORIAS DE PIRATAS',
      description: 'Una parada para conocer las leyendas y el pasado de la isla.',
      experience: 'Descubre relatos populares que forman parte de la identidad isleña.',
      tip: 'Confirma horarios y acceso con el lugar antes de organizar tu visita.',
      duration: '1–2 horas',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85',
      alt: 'Olas del Caribe junto a una costa rocosa',
    },
    {
      id: 7,
      name: 'Hoyo Soplador',
      category: 'nature',
      categoryLabel: 'NATURALEZA',
      label: 'FUERZA NATURAL',
      description: 'El mar se abre paso entre las rocas en este curioso fenómeno.',
      experience: 'Observa la fuerza del oleaje y las formaciones de la costa.',
      tip: 'El fenómeno depende del oleaje; mantén distancia de las rocas y del borde.',
      duration: '30–60 min',
      image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85',
      alt: 'Paisaje de costa rocosa frente al mar',
    },
    {
      id: 8,
      name: 'Spratt Bight',
      category: 'beach',
      categoryLabel: 'PLAYAS Y CAYOS',
      label: 'EN EL CORAZÓN DE LA ISLA',
      description: 'La playa urbana para caminar, ver el atardecer y bajar el ritmo.',
      experience: 'Camina por la playa y el paseo junto al mar en el centro de la isla.',
      tip: 'Disfruta el atardecer y conserva limpios la playa y sus alrededores.',
      duration: 'A tu ritmo',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
      alt: 'Arena clara y mar azul junto a una playa caribeña',
    },
  ];

  readonly selectedCategory = signal<CategoryFilter>('all');
  readonly language = signal<Language>('es');
  readonly text = computed(() => UI_TEXT[this.language()]);
  readonly searchTerm = signal('');
  readonly savedIds = signal<number[]>([]);
  readonly localizedDestinations = computed(() => {
    const translations = DESTINATION_TRANSLATIONS[this.language()];
    const altTranslations = DESTINATION_ALT_TRANSLATIONS[this.language()];
    return this.destinations.map((place) => ({
      ...place,
      ...translations?.[place.id],
      alt: altTranslations?.[place.id] ?? place.alt,
    }));
  });
  readonly filteredDestinations = computed(() =>
    filterDestinations(
      this.localizedDestinations(),
      this.selectedCategory(),
      this.searchTerm(),
      this.savedIds(),
    ),
  );
  readonly savedCount = computed(() => this.savedIds().length);
  private readonly searchField = viewChild<ElementRef<HTMLInputElement>>('searchField');
  private readonly mapCanvas = viewChild.required<ElementRef<HTMLDivElement>>('mapCanvas');
  private readonly zone = inject(NgZone);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private map?: L.Map;
  private readonly markers = new Map<string, L.Marker>();
  readonly mapPlaces = MAP_PLACES;
  readonly localizedMapPlaces = computed(() => {
    const translations = MAP_PLACE_TRANSLATIONS[this.language()];
    return this.mapPlaces.map((place) => ({
      ...place,
      ...translations?.[place.id],
    }));
  });
  readonly mapCategory = signal<MapPlaceCategory>('all');
  readonly selectedMapPlaceId = signal('johnny-cay');
  readonly hoveredMapPlaceId = signal<string | null>(null);
  readonly filteredMapPlaces = computed(() =>
    filterMapPlaces(this.localizedMapPlaces(), this.mapCategory(), this.searchTerm()),
  );
  readonly activeMapPlaceIndex = computed(() => {
    const activeId = this.activeMapPlace()?.id;
    return this.filteredMapPlaces().findIndex((place) => place.id === activeId);
  });
  readonly activeMapPlace = computed<MapPlace | undefined>(() => {
    const places = this.filteredMapPlaces();
    const activeId = this.hoveredMapPlaceId() ?? this.selectedMapPlaceId();
    return places.find((place) => place.id === activeId) ?? places[0];
  });
  private readonly mapMarkerEffect = effect(() => {
    this.renderMapMarkers(this.filteredMapPlaces(), this.selectedMapPlaceId());
  });

  ngAfterViewInit(): void {
    this.map = L.map(this.mapCanvas().nativeElement, {
      scrollWheelZoom: false,
      zoomSnap: 0.5,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(this.map);
    this.map.fitBounds(
      [
        [12.475, -81.745],
        [12.605, -81.675],
      ],
      { padding: [24, 24] },
    );
    this.renderMapMarkers(this.filteredMapPlaces(), this.selectedMapPlaceId());
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }

  mapPlaceProgress(): number {
    const total = this.filteredMapPlaces().length;
    return total ? ((this.activeMapPlaceIndex() + 1) / total) * 100 : 0;
  }

  selectMapCategory(category: MapPlaceCategory): void {
    this.mapCategory.set(category);
    this.hoveredMapPlaceId.set(null);
    if (!filterMapPlaces(this.localizedMapPlaces(), category, this.searchTerm()).some(
      (place) => place.id === this.selectedMapPlaceId(),
    )) {
      const firstMatch = filterMapPlaces(this.localizedMapPlaces(), category, this.searchTerm())[0];
      if (firstMatch) this.selectedMapPlaceId.set(firstMatch.id);
    }
  }

  showMapPlace(place: MapPlace): void {
    this.hoveredMapPlaceId.set(place.id);
  }

  clearHoveredMapPlace(): void {
    this.hoveredMapPlaceId.set(null);
  }

  selectMapPlace(place: MapPlace): void {
    this.selectedMapPlaceId.set(place.id);
    this.hoveredMapPlaceId.set(null);
  }

  changeLanguage(event: Event): void {
    if (!(event.target instanceof HTMLSelectElement) || !isLanguage(event.target.value)) return;

    const language = event.target.value;
    this.language.set(language);
    document.documentElement.lang = language;
    this.title.setTitle(UI_TEXT[language].pageTitle);
    this.meta.updateTag({ name: 'description', content: UI_TEXT[language].metaDescription });
  }

  private renderMapMarkers(places: readonly MapPlace[], selectedId: string): void {
    const map = this.map;
    if (!map) return;

    this.markers.forEach((marker) => marker.remove());
    this.markers.clear();

    places.forEach((place) => {
      const markerContent = document.createElement('span');
      markerContent.className = `isla-map-marker marker-${place.category}`;
      markerContent.textContent = place.icon;
      const marker = L.marker([place.lat, place.lng], {
        title: place.name,
        icon: L.divIcon({
          className: `isla-map-div-icon${place.id === selectedId ? ' is-selected' : ''}`,
          html: markerContent,
          iconSize: [32, 38],
          iconAnchor: [16, 34],
          tooltipAnchor: [0, -30],
        }),
      }).addTo(map);
      marker.getElement()?.setAttribute(
        'aria-label',
        `${place.name}${place.isDemo ? `, ${this.text().demoBadge}` : ''}`,
      );
      marker.getElement()?.setAttribute('aria-pressed', String(place.id === selectedId));

      marker.bindTooltip(this.createMapTooltip(place), {
        className: 'isla-map-tooltip',
        direction: 'top',
        offset: [0, -27],
      });
      marker.on('mouseover', () => this.zone.run(() => this.showMapPlace(place)));
      marker.on('mouseout', () => this.zone.run(() => this.clearHoveredMapPlace()));
      marker.on('focus', () => this.zone.run(() => this.showMapPlace(place)));
      marker.on('blur', () => this.zone.run(() => this.clearHoveredMapPlace()));
      marker.on('click', () => this.zone.run(() => this.selectMapPlace(place)));
      this.markers.set(place.id, marker);
    });
  }

  private createMapTooltip(place: MapPlace): HTMLElement {
    const tooltip = document.createElement('span');
    const name = document.createElement('strong');
    name.textContent = place.name;
    const category = document.createElement('small');
    category.textContent = `${place.categoryLabel}${place.isDemo ? ` · ${this.text().demoBadge}` : ''}`;
    tooltip.append(name, category);
    return tooltip;
  }

  selectCategory(category: CategoryFilter): void {
    this.selectedCategory.set(category);
  }

  updateSearch(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }

  toggleFavorite(id: number): void {
    this.savedIds.update((saved) =>
      saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id],
    );
  }

  isSaved(id: number): boolean {
    return this.savedIds().includes(id);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectCategory('all');
  }

  @HostListener('window:keydown', ['$event'])
  handleShortcut(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchField()?.nativeElement.focus();
    }
    if (event.key === 'Escape' && this.searchField()?.nativeElement === document.activeElement) {
      this.searchTerm.set('');
      this.searchField()?.nativeElement.blur();
    }
  }
}
