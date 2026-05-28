import { cn } from '@/shared/lib/utils/utils';
import { ButtonLink } from '@/shared/ui/button-link';
import styles from './emptyState.module.scss';

interface EmptyStateProps {
  title: string;
  text: string;
  className?: string;
  pageTitle?: string;
}

export const EmptyState = ({ title, text, className, pageTitle }: EmptyStateProps) => {
  return (
    <article className={cn(styles.emptyState, className)}>
      {/* Заголовок, который отображается только на мобилке */}
      <h2 className={styles.emptyStatePageTitle}>{pageTitle}</h2>

      <div className={styles.emptyStateMain}>
        <div className={styles.emptyStateContent}>
          <h3 className={styles.emptyStateTitle}>{title}</h3>
          <p className={styles.emptyStateText}>{text}</p>
        </div>
        <ButtonLink className={styles.emptyStateButton} to='/'>
          Начать покупки
        </ButtonLink>
      </div>
    </article>
  );
};
