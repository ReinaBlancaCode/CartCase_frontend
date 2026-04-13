import styles from '@/components/BasketStatus/BasketStatus.module.scss';
import IconBasketStatus from '../../assets/icons/basket-good-status-desctop.svg?react';
//появляется при получении ответа от сервера
//ответ мб успешным, корзина пуста, в избранном пусто

//не реализовано - номер заказа. Не понимаю откуда он должен браться

type BasketStatusProps = {
  icon?: React.ReactNode;
  orderTitle?: string;
  title?: string;
  message?: string;
  linkText: string;
  linkUrl: string;
};

export const BasketStatus = ({
  icon,
  orderTitle,
  title,
  message,
  linkText,
  linkUrl,
}: BasketStatusProps) => {
  return (
    <div className={`${styles.BasketStatus} ${title ? styles['BasketStatus--noOrder'] : ''}`}>
      {icon && <IconBasketStatus width={200} height={128} className={styles.BasketStatus__icon} />}
      {orderTitle && <h3 className={styles.BasketStatus__orderTitle}>{orderTitle}</h3>}
      {title && <h2 className={styles.BasketStatus__title}>{title}</h2>}
      {message && <p className={styles.BasketStatus__message}>{message}</p>}
      <a href={linkUrl} className={styles.BasketStatus__link}>
        {linkText}
      </a>
    </div>
  );
};
