export type CategoryFilter = 'all' | 'beach' | 'nature' | 'experience' | 'favorites';

export interface Destination {
  id: number;
  name: string;
  category: Exclude<CategoryFilter, 'all' | 'favorites'>;
  categoryLabel: string;
  label: string;
  description: string;
  experience: string;
  tip: string;
  duration: string;
  image: string;
  alt: string;
}

export function filterDestinations(
  destinations: readonly Destination[],
  category: CategoryFilter,
  searchTerm: string,
  savedIds: readonly number[],
): Destination[] {
  const query = searchTerm.trim().toLocaleLowerCase('es');

  return destinations.filter((destination) => {
    const matchesCategory =
      category === 'all' ||
      (category === 'favorites'
        ? savedIds.includes(destination.id)
        : destination.category === category);
    const searchableText = `${destination.name} ${destination.categoryLabel} ${destination.description}`.toLocaleLowerCase('es');

    return matchesCategory && searchableText.includes(query);
  });
}
