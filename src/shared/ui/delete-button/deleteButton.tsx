import React, { memo } from 'react';
import clsx from 'clsx';
import { IconDelete, IconDeleteFilled } from '@/shared/assets/icons';
import styles from './deleteButton.module.scss';

type TDeleteButtonProps = {
  className?: string;
  styles?: React.CSSProperties;
  onClick: () => void;
  onKeyDown?: () => void;
};

export const DeleteButton: React.FC<TDeleteButtonProps> = memo(({ onClick, className }) => (
  <div
    onClick={onClick}
    tabIndex={0}
    className={clsx(styles.deleteButton, className)}
    role='button'
    aria-label='Удалить'
  >
    <IconDelete className={styles.strokeIcon} title='Удалить' />
    <IconDeleteFilled className={styles.filledIcon} title='Удалить' />
  </div>
));
