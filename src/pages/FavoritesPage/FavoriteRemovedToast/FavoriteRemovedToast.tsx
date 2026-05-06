import { CustomButton } from '@/components/ui/button';
import { useProductsState } from '@/store/useProductsState';
import styles from './FavoriteRemovedToast.module.scss';

interface FavoriteRemovedToastProps {
  productId: number;
  setLastRemovedProduct: (id: null) => void;
}

// Компонент тоста, который отображается при удалении товара из избранного
export const FavoriteRemovedToast = ({
  productId,
  setLastRemovedProduct,
}: FavoriteRemovedToastProps) => {
  const undoFavorite = useProductsState((state) => state.toggleFavorite);

  return (
    <div className={styles.toast} role='status' aria-live='polite'>
      <p className={styles.toastText}>Товар удален из избранного</p>
      <CustomButton
        className={styles.ButtonUndo}
        element="button"
        onClick={() => {
          undoFavorite(productId);
          setLastRemovedProduct(null);
        }}
      >
        Отменить
      </CustomButton>
    </div>
  );
};
