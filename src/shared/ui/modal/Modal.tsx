import { FC, useCallback, useEffect } from 'react';
import styles from './modal.module.scss';
import { CloseButton } from '../../assets/icons';
import clsx from 'clsx';

export interface TModalUIProps {
  children: React.ReactNode;
  variant: 'cardList' | 'message';
  isOpen: boolean;
  onClose: () => void;
}

export const ModalUI: FC<TModalUIProps> = ({ children, variant, isOpen = false, onClose }) => {
  const handleEsc = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, handleEsc]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={clsx(styles.modal, variant && styles[variant])} onClick={() => onClose()}>
        <button className={styles.modalCloseButton} onClick={onClose}>
          <CloseButton />
        </button>
        <div className={styles.modalContent}>{children}</div>
      </div>
    </div>
  );
};
