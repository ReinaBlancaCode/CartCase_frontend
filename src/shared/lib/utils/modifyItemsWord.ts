export const modifyItemsWord = (items: number) => {
  const lastTwoDigits = items % 100;
  const lastDigit = items % 10;

  return lastTwoDigits >= 11 && lastTwoDigits <= 14
    ? 'товаров'
    : lastDigit === 1
      ? 'товар'
      : lastDigit >= 2 && lastDigit <= 4
        ? 'товара'
        : 'товаров';
};
