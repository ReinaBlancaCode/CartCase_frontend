import { FC } from 'react';
import { cn } from '@/utils';
import { ButtonLink } from '@/components/ui/button/buttonLink';
import styles from './emptyState.module.scss';

interface EmptyStateProps {
  title: string;
  text: string;
  className?: string;
}

export const EmptyState: FC<EmptyStateProps> = ({ title, text, className }) => {
  return (
    <article className={cn(styles.emptyState, className)}>
      <div className={styles.emptyStateContent}>
        <h3 className={styles.emptyStateTitle}>{title}</h3>
        <p className={styles.emptyStateText}>{text}</p>
      </div>
      <ButtonLink className={styles.emptyStateButton} to="/">
        Начать покупки
      </ButtonLink>
    </article>
  );
};
