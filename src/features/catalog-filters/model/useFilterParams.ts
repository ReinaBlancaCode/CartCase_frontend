import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

// хук для работы с query-параметрами фильтров в URL
export const useFilterParams = (queryParam: { name: string; value: string }) => {
  const { name, value } = queryParam;

  const [searchParams, setSearchParams] = useSearchParams();
  const hasParam = searchParams.has(name, value);

  const [isChecked, setIsChecked] = useState(hasParam);

  // ----- ФУНКЦИЯ ОБРАБОТКИ ЧЕКБОКСА -----
  const handleChecked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const check = e.currentTarget.checked;

    if (hasParam) {
      // если параметр уже есть, удаляем его из URL, чтобы снять фильтр и не дублировать его в URL
      searchParams.delete(name, value);
    } else {
      searchParams.append(name, value);
    }

    setIsChecked(check);
    setSearchParams(searchParams.toString()); // обновляем URL с новыми query-параметрами фильтров
  };

  // ----- ФУНКЦИЯ ОБРАБОТКИ ВВОДА ЦЕНЫ В ИНПУТ -----
  const handleInput = () => {
    if (value) {
      searchParams.set(name, value.replace(/\D/g, ''));
    } else {
      searchParams.delete(name);
    }
    setSearchParams(searchParams.toString()); // обновляем URL с новыми query-параметрами фильтров
  };

  return { handleChecked, isChecked, handleInput };
};
