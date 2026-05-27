import { clsx } from 'clsx';
import styles from './DiscountBadge.module.scss';

interface DiscountBadgeProps {
<<<<<<< HEAD
  discountPercent: number | null;
  className?: string;
}

export const DiscountBadge = ({ discountPercent, className }: DiscountBadgeProps) => {
  return <div className={clsx(styles.discountBadge, className)}>-{discountPercent}%</div>;
=======
  newPrice: number;
  oldPrice: number;
  className?: string;
}

export const DiscountBadge = ({ oldPrice, newPrice, className }: DiscountBadgeProps) => {
  const discount = Math.round(((oldPrice - newPrice) / oldPrice) * 100);
  return <div className={clsx(styles.discountBadge, className)}>-{discount}%</div>;
>>>>>>> f11923b (обновлена структура проекта по типу fsd)
};
