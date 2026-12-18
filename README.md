# Isla Viva

Catálogo turístico de San Andrés construido con Angular 21. Incluye mapa interactivo basado en OpenStreetMap con marcadores, filtros por tipo de lugar, búsqueda, favoritos locales y fichas ampliadas para los destinos.

La cartografía se atribuye a OpenStreetMap contributors (ODbL) y requiere conexión a internet para cargar sus teselas. Para producción con tráfico, revisa la política del servidor de teselas o configura un proveedor apropiado. Algunas ubicaciones turísticas son orientativas. Los hoteles, restaurantes y bares incluidos llevan la etiqueta “Ejemplo”: son fichas ficticias para mostrar la experiencia y deben sustituirse por negocios y datos verificados antes de publicar.

## Requisitos

- Node.js `^20.19.0 || ^22.12.0 || ^24.0.0`
- npm

## Desarrollo

```bash
npm ci
npm start
```

Abre [http://localhost:4200](http://localhost:4200). El servidor de Angular recarga la aplicación cuando cambian los archivos.

## Comprobaciones

```bash
npm run build
npm test
```

La compilación de producción se genera en `dist/isla-web`. Las pruebas ejercitan los filtros de categoría, búsqueda y favoritos.

Las imágenes del catálogo son ilustrativas y pueden no corresponder al destino específico.
