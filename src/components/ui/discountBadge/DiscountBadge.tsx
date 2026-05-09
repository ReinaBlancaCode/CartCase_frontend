import { clsx } from 'clsx';
import styles from './DiscountBadge.module.scss';

interface DiscountBadgeProps {
  discount: number;
  className?: string;
}

export const DiscountBadge = ({ discount, className }: DiscountBadgeProps) => {
  return <div className={clsx(styles.discountBadge, className)}>-{discount}%</div>;
};
