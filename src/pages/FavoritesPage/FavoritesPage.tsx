import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { ProductGrid } from '@/components/Poducts/ProductGrid';
import { useProductState } from '@/store/useProductsState';
import { EmptyState } from '@/components/EmptyState';
import { handleResize } from '@/utils';
import styles from './FavoritesPage.module.scss';
import { FavoriteRemovedToast } from './FavoriteRemovedToast/FavoriteRemovedToast';

const FavoritesPage = () => {
  // Состояние для определения типа устройства
  const [isMobile, setIsMobile] = useState<boolean>();

  //Берем список избранных товара из стора
  const favoriteProducts = useProductState((state) => state.favorites);

  //Проверка на наличие товара в списке избранных
  const hasProducts = favoriteProducts.length > 0;

  // Обработчик изменения размера окна для определения типа устройства
  useEffect(() => {
    // Функция для обновления состояния при изменении размера окна
    const onResize = () => {
      setIsMobile(handleResize() === 'mobile');
    };

    // Вызываем функцию при монтировании компонента, чтобы установить начальное значение
    onResize();

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Логика для определения видимости заголовка
  const visibleTitle = !isMobile && !hasProducts;

  return (
    <div className={clsx(styles.favoritesSection, { [styles.empty]: !hasProducts })}>
      <FavoriteRemovedToast />
      <h1 className={clsx(styles.title, { 'visually-hidden': visibleTitle })}>Избранное</h1>

      {/* Если нет товара в списке избранных */}
      {!hasProducts && (
        <EmptyState
          title="В избранном пока пусто"
          text="Добавляйте товары, чтобы не потерять понравившиеся"
          btnText="Начать покупки"
        />
      )}

      <ProductGrid productsData={favoriteProducts} />
    </div>
  );
};

export default FavoritesPage;
