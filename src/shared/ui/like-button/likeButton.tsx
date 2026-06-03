import React, { memo } from 'react';
import clsx from 'clsx';
import { IconLike, IconLikeFilled } from '../../assets/icons';
import styles from './likeButton.module.scss';

type TLikeButtonProps = {
  isLiked: boolean;
  className?: string;
  styles?: React.CSSProperties;
  disabled?: boolean;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  width?: number;
  height?: number;
};

export const LikeButton: React.FC<TLikeButtonProps> = memo(
  ({ isLiked, onClick, className, width, height, disabled, onKeyDown }) => (
    <div
      onClick={disabled ? undefined : onClick}
      onKeyDown={disabled ? undefined : onKeyDown}
      className={clsx(styles.likeButton, isLiked && styles.isLiked, className)}
      role='button'
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-label={isLiked ? 'Удалить из Избранного' : 'Добавить в Избранное'}
    >
      <IconLike
        className={styles.strokeIcon}
        title='Добавить в Избранное'
        width={width}
        height={height}
      />
      <IconLikeFilled
        className={styles.filledIcon}
        title='Удалить из Избранного'
        width={width}
        height={height}
      />
    </div>
  )
);
