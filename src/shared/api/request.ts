import { type z } from 'zod';

import { validateResponse } from './validateResponse';

const userId = '1';

// Добавляет заголовок `X-User-Id` к переданным заголовкам, если он отсутствует.
// Возвращает экземпляр `Headers` для передачи в `fetch`.
const withUserHeaders = (headers?: HeadersInit): Headers => {
  const nextHeaders = new Headers(headers);

  if (!nextHeaders.has('X-User-Id')) {
    nextHeaders.set('X-User-Id', userId);
  }

  return nextHeaders;
};

// Делает запрос, добавляет X-User-Id и валидирует ответ по Zod-схеме.
export const request = async <T>(
  url: string,
  schema: z.Schema<T>,
  options?: RequestInit
): Promise<T> => {
  const response = await fetch(url, {
    ...options,
    headers: withUserHeaders(options?.headers),
  });

  return await validateResponse<T>(response, schema);
};
