import styles from './orderStatus.module.scss';
import IconOrderStatus from '@assets/icons/basket-good-status-desctop.svg?react';
//появляется при получении ответа от сервера
//ответ мб успешным, корзина пуста, в избранном пусто

//не реализовано - номер заказа. Не понимаю откуда он должен браться

type OrderStatusProps = {
  icon?: React.ReactNode;
  orderTitle?: string;
  title?: string;
  message?: string;
  linkText: string;
  linkUrl: string;
};

export const OrderStatus = ({
  icon,
  orderTitle,
  title,
  message,
  linkText,
  linkUrl,
}: OrderStatusProps) => {
  return (
    <div className={`${styles.orderStatus} ${title ? styles['orderStatus--noOrder'] : ''}`}>
      {icon && <IconOrderStatus width={200} height={128} className={styles.orderStatus__icon} />}
      {orderTitle && <h3 className={styles.orderStatus__orderTitle}>{orderTitle}</h3>}
      {title && <h2 className={styles.orderStatus__title}>{title}</h2>}
      {message && <p className={styles.orderStatus__message}>{message}</p>}
      <a href={linkUrl} className={styles.orderStatus__link}>
        {linkText}
      </a>
    </div>
  );
};
