import { clsx } from 'clsx';
import styles from './DiscountBadge.module.scss';

interface DiscountBadgeProps {
  discountPercent: number | null;
  className?: string;
}

export const DiscountBadge = ({ discountPercent, className }: DiscountBadgeProps) => {
  return <div className={clsx(styles.discountBadge, className)}>-{discountPercent}%</div>;
};
