import React, { memo } from 'react';
import styles from './likeButton.module.scss';
import IconLike from '@assets/icons/icon-like.svg?react';
import IconLikeFilled from '@assets/icons/icon-like-filled.svg?react';
import clsx from 'clsx';

type TLikeButtonProps = {
  isLiked: boolean;
  className?: string;
  styles?: React.CSSProperties;
  disabled?: boolean;
  onClick: () => void;
  onKeyDown?: () => void;
  width?: number;
  height?: number;
};

export const LikeButton: React.FC<TLikeButtonProps> = memo(
  ({ isLiked, onClick, className, width, height, disabled }) => (
    <div
      onClick={disabled ? undefined : onClick}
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
