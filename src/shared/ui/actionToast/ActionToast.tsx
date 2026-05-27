import clsx from 'clsx';
import { ActionToastProps } from './actionToast.props';
import styles from './ActionToast.module.scss';

export const ActionToast = ({ children, title, className, isOpen }: ActionToastProps) => {
  return (
    <div
      className={clsx(styles.actionToast, { [styles.open]: isOpen })}
      role='status'
      aria-live='polite'
    >
      <div className={clsx(styles.actionToastInner, className)}>
        <p className={styles.toastTitle}>{title}</p>
        {children}
      </div>
    </div>
  );
};
