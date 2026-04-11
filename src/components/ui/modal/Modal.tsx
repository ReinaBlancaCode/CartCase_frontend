import { FC, useCallback, useEffect } from 'react';
import styles from './modal.module.scss';
import CloseButton from '@assets/icons/icon cross.svg?react';
import clsx from 'clsx';

export interface TModalUIProps {
  children: React.ReactNode;
  variant: 'cardList' | 'message';
  isOpen: boolean;
  onClose: () => void;
}

export const ModalUI: FC<TModalUIProps>  = (
  {
    children,
    variant,
    isOpen = false,
    onClose
  }) => {
    if (!isOpen) return;
    const handleEsc = useCallback((e: KeyboardEvent) => {
      e.key === 'Escape' && onClose();
    }, [onClose]);

    useEffect(() => {
      if(isOpen) {
      document.addEventListener('keydown', handleEsc);
      }
        
      return () => {
        document.removeEventListener('keydown', handleEsc);
      }
    }, [isOpen, handleEsc]);
    
    return (
      <div className={styles.overlay} onClick={onClose}>
        <div className={clsx(styles.modal, variant && styles[variant])} onClick={(e) => e.stopPropagation()}>
          <button className={styles.modalCloseButton} onClick={onClose}>
            <CloseButton />
          </button>
          <div className={styles.modalContent}>
            {children}
          </div>
        </div>
      </div>
    )
  }