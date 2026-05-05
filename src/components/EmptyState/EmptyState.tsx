import { FC } from 'react';
import { CustomButton } from '../ui/button/Button';
import styles from './emptyState.module.scss';
import { Link } from 'react-router';
import { cn } from '@/utils';

interface EmptyStateProps {
  title: string;
  text: string;
  link?: string;
  className: string;
}

export const EmptyState: FC<EmptyStateProps> = ({ title, text, link = '/', className }) => {
  return (
    <article className={cn(styles.emptyState, className)}>
      <div className={styles.emptyStateContent}>
        <h3 className={styles.emptyStateTitle}>{title}</h3>
        <p className={styles.emptyStateText}>{text}</p>
      </div>

      <CustomButton element={'link'} width={'default'} asChild className={styles.emptyStateButton}>
        <Link to={link} className={styles.emptyStateLink}>
          Начать покупки
        </Link>
      </CustomButton>
    </article>
  );
};
