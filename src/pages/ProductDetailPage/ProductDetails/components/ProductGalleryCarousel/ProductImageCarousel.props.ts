export interface ProductImageCarouselProps {
  /**
   * Список URL изображений для основного слайдера и миниатюр
   */
  images: string[];

  /**
   * Название товара для формирования alt-текста у изображений
   */
  productName: string;

  /**
   * Процент скидки. Если передано значение больше 0, можно показывать плашку скидки
   */
  discountPercent?: number | null;


}
