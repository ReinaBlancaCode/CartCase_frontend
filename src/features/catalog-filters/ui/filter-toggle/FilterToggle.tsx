import { useId, useState } from 'react';

import styles from './FilterToggle.module.scss';
import { type FilterToggleProps } from './FilterToggle.props';

export const FilterToggle = ({ label }: FilterToggleProps) => {
  const [isChecked, setIsChecked] = useState(false);
  const inputId = useId();

  return (
    <div className={styles.filterToggle}>
      <label className={styles.label} htmlFor={inputId}>
        <span className={styles.labelText}>{label}</span>
        <input
          className={`${styles.inputCheckbox} visually-hidden`}
          type='checkbox'
          id={inputId}
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        <span className={styles.toggleCheckbox}></span>
      </label>
    </div>
  );
};
