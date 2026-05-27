import { ProductCardShort } from '../Products';
import { IconComponent } from '@shared/ui/iconComponent';
import DeleteButton from '@assets/icons/icon-basket-delete.svg?react';
import DeleteButtonActive from '@assets/icons/icon-basket-delete-filled.svg?react';
import { ProductCard } from '@/types/product';
import styles from './CartItemsList.module.scss';
import { cn } from '@/shared/lib/utils';

export const CartItemsListUI = ({
  items,
  variant = 'availableItems',
  onClick,
}: {
  items: ProductCard[];
  variant?: 'availableItems' | 'unavailableItems';
  onClick?: () => void;
}) => {
  if (!items || items.length === 0) return;

  return (
    <section className={styles.cartItemsList}>
      <div className={styles.cartItemsListHeading}>
        <h2
          className={cn(
            styles.cartItemsListTitle,
            variant === 'unavailableItems' && styles.secondary
          )}
        >
          {variant === 'availableItems' ? 'Корзина' : 'Товар закончился'}
        </h2>
        <button className={styles.cartItemsListDeleteBtn}>
          <IconComponent
            defaultImage={DeleteButton}
            pressedImage={DeleteButtonActive}
            disabled={false}
            onClick={() => {
              onClick?.();
            }}
          />
        </button>
      </div>
      <div className={styles.cartItemsListContent}>
        <ul className={styles.cartItemsListRegister}>
          {items.map((item) => (
            <ProductCardShort key={item.id} product={item} onClick={() => {}} />
          ))}
        </ul>
      </div>
    </section>
  );
};
