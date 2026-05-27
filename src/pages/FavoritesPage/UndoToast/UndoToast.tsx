import { ActionToast } from '@/shared/ui/actionToast';
import { CustomButton } from '@shared/ui/button';
import { useActionToast } from '@/shared/contexts/ActionToast';
import { favoritesDeleteState } from '@/store';
import styles from './UndoToast.module.scss';
import { useEffect } from 'react';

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
