// Функция для форматирования ввода, удаляет все нецифровые символы и форматирует число с разделителями тысяч
export const formatValueInput = (value: string): string => {
  const clean = value.replace(/\D/g, '');
  return clean ? Number(clean).toLocaleString('ru-RU') : '';
};
