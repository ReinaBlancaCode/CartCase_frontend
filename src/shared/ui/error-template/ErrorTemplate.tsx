import { ErrorPageIcon } from '../../assets/icons';
import styles from './ErrorTemplate.module.scss';
import { type ErrorTemplateProps } from './ErrorTemplate.props';
import IllustrationLeft from './illustration-left.svg?react';
import IllustrationRight from './illustration-right.svg?react';

export const ErrorTemplate = ({ title, description, action }: ErrorTemplateProps) => {
  return (
    <div className={styles.errorTemplate}>
      <div className={styles.wrapper}>
        
        <IllustrationLeft className={styles.illustrationLeft} width={300} height={384} />
        <ErrorPageIcon className={styles.illustration} width={200} height={128} aria-hidden />
        <div className={styles.content}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
          {action && action}
        </div>
        <IllustrationRight className={styles.illustrationRight} width={300} height={384} />
      </div>
    </div>
  );
};
