import { useId } from 'react';

import { useFilterParams } from '../../model/useFilterParams';
import styles from './FilterCheckbox.module.scss';
import { type FilterCheckboxProps } from './FilterCheckbox.props';

export const FilterCheckbox = ({ label, queryParam }: FilterCheckboxProps) => {
  const { isChecked, handleChecked } = useFilterParams(queryParam);
  const inputId = useId();

  return (
    <div className={styles.filterCheckbox}>
      <label className={styles.label} htmlFor={inputId}>
        <input
          className={`${styles.inputCheckbox} visually-hidden`}
          type='checkbox'
          id={inputId}
          checked={isChecked}
          onChange={handleChecked}
        />
        <span className={styles.customCheckbox}></span>
        <span className={styles.labelText}>{label}</span>
      </label>
    </div>
  );
};
