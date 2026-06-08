import { ArrowBackIcon, SupportIcon } from '@/shared/assets/icons';

import styles from './AppError.module.scss';

export const AppError = () => {
  return (
    <div className={styles.appError}>
      <h1 className='visually-hidden'>Ошибка приложения</h1>
      <span className={styles.errorDescription}>
        <span>Упс... кажется у нас что-то сломалось</span>
        <span>Пожалуйста перезагрузите страницу</span>
      </span>
      <div className={styles.navActions}>
        <button className={styles.navAction}>
          <SupportIcon width={24} height={24} />
          Связаться с поддержкой
        </button>
        <button className={styles.navAction} onClick={() => window.history.back()}>
          <ArrowBackIcon width={24} height={24} />
          Вернуться к покупкам
        </button>
      </div>
    </div>
  );
};
