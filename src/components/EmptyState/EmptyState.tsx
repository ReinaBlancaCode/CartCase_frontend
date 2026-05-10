import { FC } from 'react';
import { cn } from '@/utils';
import { ButtonLink } from '../ui/buttonLink';
import styles from './emptyState.module.scss';

interface EmptyStateProps {
  title: string;
  text: string;
  link?: string;
  className?: string;
  btnText?: string;
}

export const EmptyState: FC<EmptyStateProps> = ({
  title,
  text,
  btnText = 'Начать покупки',
  link = '/',
  className,
}) => {
  return (
    <article className={cn(styles.emptyState, className)}>
      <div className={styles.emptyStateContent}>
        <h3 className={styles.emptyStateTitle}>{title}</h3>
        <p className={styles.emptyStateText}>{text}</p>
      </div>
      <ButtonLink className={styles.emptyStateButton} to={link}>
        {btnText}
      </ButtonLink>
    </article>
  );
};
