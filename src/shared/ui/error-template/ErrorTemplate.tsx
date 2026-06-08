import styles from './ErrorTemplate.module.scss';
import { type ErrorTemplateProps } from './ErrorTemplate.props';
import IllustrationLeft from './illustration.svg?react';
import IllustrationRight from './illustration.svg?react';

export const ErrorTemplate = ({ title, description, action }: ErrorTemplateProps) => {
  return (
    <div className={styles.errorTemplate}>
      <div className={styles.wrapper}>
        <IllustrationLeft className={styles.illustrationLeft} width={300} height={384} />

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
