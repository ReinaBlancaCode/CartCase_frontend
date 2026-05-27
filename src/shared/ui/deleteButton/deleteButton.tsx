import React, { memo } from 'react';
import styles from './deleteButton.module.scss';
import IconDelete from '@assets/icons/icon-basket-delete.svg?react'
import IconDeleteFilled from '@assets/icons/icon-basket-delete-filled.svg?react';
import clsx from 'clsx';

type TDeleteButtonProps = {
  className?: string;
  styles?: React.CSSProperties;
  onClick: () => void;
  onKeyDown?: () => void

};

export const DeleteButton: React.FC<TDeleteButtonProps> = memo(
  ({ 
    onClick, 
    className
  }) => (
    <div 
      onClick={onClick} 
      tabIndex={0}
      className={clsx(styles.deleteButton,
        className)} 
      role='button'
      aria-label='Удалить'
      >
          <IconDelete 
            className={styles.strokeIcon} 
            title='Удалить' 
          />
          <IconDeleteFilled 
            className={styles.filledIcon} 
            title='Удалить' 
          />
    </div>
  )
);
