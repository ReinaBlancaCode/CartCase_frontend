import { CustomButton } from '@/components/ui/button';
import styles from './toastComponent.module.scss';
import { useBasketState } from '@/store/useBasketState';
import { Product } from '@/types/product';
import { useCountActions } from '@/utils/useCountActions';

interface toastComponentProps {
  product?: Product;
  title?: string;
  withButton?: boolean;
  onToastClick?: () => void;
  setLastChangedProduct?: (id: null) => void;
}

// Компонент тоста
export const ToastComponent = ({
  product,
  title,
  withButton,
  setLastChangedProduct,
  onToastClick,
}: toastComponentProps) => {
  const undoDeleted = useBasketState((state) => state.addToBasket);
  const undoAdded = useBasketState((state) => state.removeFromBasket);

  const { currentValue } = product ? useCountActions(product.id) : { currentValue: 0 };

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <p className={styles.toastText}>{title}</p>

      {withButton && (
        <CustomButton
          className={styles.ButtonUndo}
          element="button"
          onClick={() => {
            product && currentValue === 0 ? undoDeleted(product) : undoAdded(product!.id);
            setLastChangedProduct ? setLastChangedProduct(null) : null;
            onToastClick ? onToastClick() : null;
          }}
        >
          Отменить
        </CustomButton>
      )}
    </div>
  );
};
