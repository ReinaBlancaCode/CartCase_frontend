import styles from './PagePreloader.module.scss';
import Spinner from './spinner.svg?react';

export const PagePreloader = () => {
  return (
    <div className={styles.preloaderOverlay}>
      <div className={styles.preloader}>
        <Spinner className={styles.spinner} width={448} height={448} aria-hidden='true' />
        <span className={styles.text} aria-label='Загрузка'>
          Загрузка...
        </span>
      </div>
    </div>
  );
};
