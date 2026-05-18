import { z } from 'zod';
import { validateResponse } from './validateResponse';

// функция для выполнения HTTP-запросов и валидации ответов с помощью схемы Zod
export const request = async <T>(
  url: string,
  schema: z.Schema<T>,
  options?: RequestInit
): Promise<T> => {
  const response = await fetch(url, options);

  return await validateResponse<T>(response, schema);
};
