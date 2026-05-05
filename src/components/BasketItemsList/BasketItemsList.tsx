import { ProductCardShort } from '../Products/ProductCardShort/ProductCardShort';
import { IconComponent } from '../ui/iconComponent';
import DeleteButton from '@assets/icons/icon-basket-delete.svg?react';
import DeleteButtonActive from '@assets/icons/icon-basket-delete-filled.svg?react';
import { Product } from '@/types/product';
import styles from './basketItemsList.module.scss';
import { cn } from '@/utils';
import { useBasketState } from '@/store/useBasketState';

export const BasketItemsListUI = ({
  items,
  variant = 'availableItems',
}: {
  items: Product[];
  variant?: 'availableItems' | 'unavailableItems';
}) => {
  if (!items || items.length === 0) return;

  const handleClearBasket = useBasketState((state) => state.clearBasket);

  return (
    <section className={styles.basketItemsList}>
      <div className={styles.basketItemsListHeading}>
        <h2
          className={cn(
            styles.basketItemsListTitle,
            variant === 'unavailableItems' && styles.secondary
          )}
        >
          {variant === 'availableItems' ? 'Корзина' : 'Товар закончился'}
        </h2>
        <button className={styles.basketItemsListDeleteBtn}>
          <IconComponent
            defaultImage={DeleteButton}
            pressedImage={DeleteButtonActive}
            disabled={false}
            onClick={handleClearBasket}
          />
        </button>
      </div>
      <div className={styles.basketItemsListContent}>
        <ul className={styles.basketItemsListRegister}>
          {items.map((item) => (
            <ProductCardShort key={item.id} product={item} onClick={() => {}} />
          ))}
        </ul>
      </div>
    </section>
  );
};
