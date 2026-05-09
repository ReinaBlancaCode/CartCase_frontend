import { z } from 'zod';

// функция для валидации HTTP-ответов с помощью схемы Zod и выбрасывания ошибок при неудачных ответах
export const validateResponse = async <T>(response: Response, schema: z.Schema<T>): Promise<T> => {
  if (!response.ok) {
    throw new Error(`${response.status}: ${await response.text()}`);
  }

  return schema.parseAsync((await response.json()) as T);
};
