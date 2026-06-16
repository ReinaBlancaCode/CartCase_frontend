import { useId } from 'react';

import { useFilterParams } from '../../model/useFilterParams';
import styles from './FilterToggle.module.scss';
import { type FilterToggleProps } from './FilterToggle.props';

export const FilterToggle = ({ label, queryParam }: FilterToggleProps) => {
  const { isChecked, handleChecked } = useFilterParams(queryParam);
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
          onChange={handleChecked}
        />
        <span className={styles.customToggleCheckbox}></span>
      </label>
    </div>
  );
};
