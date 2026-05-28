import { CustomButton } from '@/shared/ui/button';
import styles from './ToastComponent.module.scss';

interface toastComponentProps {
  title?: string;
  onClose?: () => void;
  onConfirm?: () => void;
}

// Компонент тоста
export const ToastComponent = ({
  title = 'Вы уверены, что хотите очистить корзину?',
  onClose,
  onConfirm,
}: toastComponentProps) => {
  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <p className={styles.toastText}>{title}</p>

      <div className={styles.toastButtons}>
        <CustomButton className={styles.ButtonUndo} element="button" onClick={onConfirm}>
          Да
        </CustomButton>
        <CustomButton className={styles.ButtonUndo} element="button" onClick={onClose}>
          Нет
        </CustomButton>
      </div>
    </div>
  );
};
