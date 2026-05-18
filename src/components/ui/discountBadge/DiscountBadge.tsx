import { clsx } from 'clsx';
import styles from './DiscountBadge.module.scss';

interface DiscountBadgeProps {
  newPrice: number;
  oldPrice: number;
  className?: string;
}

export const DiscountBadge = ({ oldPrice, newPrice, className }: DiscountBadgeProps) => {
  const discount = Math.round(((oldPrice - newPrice) / oldPrice) * 100);
  return <div className={clsx(styles.discountBadge, className)}>-{discount}%</div>;
};
