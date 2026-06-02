import { CustomButton } from '@/shared/ui/button';
import styles from './OrderStatus.module.scss';
import IconOrderStatus from '@/shared/assets/icons/Vector.svg';
import { Link } from 'react-router';
import { ROUTES } from '@/shared/config';

export const OrderStatus = ({ orderNumber }: { orderNumber: string }) => (
  <div className={styles.orderStatus}>
    <h1 className={styles.orderStatus__title}>Корзина</h1>
    <div className={styles.orderStatus__content}>
      <img src={IconOrderStatus} className={styles.orderStatus__icon} alt='Статус заказа' />
      <p className={styles.orderStatus__message}>
        Ваш заказ K-<span>{orderNumber}</span> оформлен
      </p>
      <CustomButton element='link' height='default' className={styles.orderStatus__button} asChild>
        <Link to={ROUTES.catalog}>На главную</Link>
      </CustomButton>
    </div>
  </div>
);
