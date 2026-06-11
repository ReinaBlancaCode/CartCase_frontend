interface FilterToggles {
  id: string;
  label: string;
}

export const FILTER_TOGGLES = [
  { id: 'inStock', label: 'В наличии' },
  { id: 'minRating', label: 'Рейтинг от 4.7' },
  { id: 'hasDiscount', label: 'Со скидкой' },
] as const satisfies FilterToggles[];
