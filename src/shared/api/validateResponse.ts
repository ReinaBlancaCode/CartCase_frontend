import { type z } from 'zod';

// Класс для представления ошибок HTTP, который включает статус и сообщение
export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// функция для валидации HTTP-ответов с помощью схемы Zod и выбрасывания ошибок при неудачных ответах
export const validateResponse = async <T>(response: Response, schema: z.Schema<T>): Promise<T> => {
  // Если HTTP-статус не в диапазоне 200-299, логируем ошибку и выбрасываем общее сообщение об ошибке
  if (!response.ok) {
    console.error(
      `[API Error] ${response.url} — ${response.status} ${response.statusText}\n\nDetals:`,
      await response.text()
    );

    throw new HttpError(response.status, 'Произошла ошибка при загрузке данных');
  }

  const data = (await response.json()) as T;
  const parsed = schema.safeParse(data);

  // Если есть ошибка валидации Zod, логируем ее и выбрасываем общее сообщение об ошибке
  if (!parsed.success) {
    const errors = parsed.error.issues.map((err) => ({ path: err.path, message: err.message })); // Преобразуем ошибки в более читаемый формат
    console.error(errors);

    throw new Error('Ошибка валидации данных');
  }
  // Если валидация прошла успешно, возвращаем данные, приведенные к типу T
  return parsed.data;
};
