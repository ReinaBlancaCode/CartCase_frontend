import { useNavigate } from 'react-router-dom';

import { ArrowBackIcon } from '@/shared/assets/icons';
import { ErrorTemplate } from '@/shared/ui/error-template';

import styles from './NotFoundPage.module.scss';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.notFoundPage}>
      <ErrorTemplate title='404' description='К сожалению, этой страницы не существует' />
      <button className={styles.returnBack} onClick={() => void navigate(-1)}>
        <ArrowBackIcon width={24} height={24} />
        Вернуться к покупкам
      </button>
    </div>
  );
};

export default NotFoundPage;
