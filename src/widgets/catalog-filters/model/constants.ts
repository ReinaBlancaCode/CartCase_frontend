interface FilterToggles {
  id: string;
  label: string;
  queryParam: { name: string; value: string };
}

export const FILTER_TOGGLES = [
  { id: 'inStock', label: 'В наличии', queryParam: { name: 'in_stock', value: 'true' } },
  { id: 'minRating', label: 'Рейтинг от 4.7', queryParam: { name: 'min_rating', value: '4.7' } },
  { id: 'hasDiscount', label: 'Со скидкой', queryParam: { name: 'has_discount', value: 'true' } },
] as const satisfies FilterToggles[];
