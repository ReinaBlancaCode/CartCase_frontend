import { useEffect } from 'react';
import { ActionToast, useActionToast } from '@/shared/ui/action-toast';
import { CustomButton } from '@/shared/ui/button';
import { favoritesDeleteState } from '../../model/favoritesDeleteState';
import styles from './UndoToast.module.scss';


// Компонент тоста, который отображается при удалении товара из избранного
export const UndoToast = () => {
  const { close: toastClose, show: showToast } = useActionToast();
  const favoritesState = favoritesDeleteState;
  const pendingDeleteId = favoritesDeleteState((state) => state.pendingDeleteId);

  useEffect(() => {
    if (pendingDeleteId === null) return;

    const closeToastTimer = setTimeout(() => toastClose(), 3000);

    return () => clearTimeout(closeToastTimer);
  }, [toastClose, pendingDeleteId]);

  const handle = () => {
    favoritesState.getState().undoDelete();

    toastClose();
  };

  return (
    <ActionToast className={styles.undoToast} title='Товар удален из избранного' isOpen={showToast}>
      <CustomButton className={styles.buttonUndo} element='button' onClick={() => handle()}>
        Отменить
      </CustomButton>
    </ActionToast>
  );
};
