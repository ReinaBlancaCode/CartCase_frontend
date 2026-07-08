import { useId } from 'react';

import { СhevronDownIcon } from '@/shared/assets/icons';

import { useFilterParams } from '../../model/useFilterParams';
import styles from './FilterCheckbox.module.scss';
import { type FilterCheckboxProps } from './FilterCheckbox.props';

export const FilterCheckbox = ({ label, queryParam, hasChevron = false, onCheckedChange }: FilterCheckboxProps) => {
  const { isChecked, handleChecked } = useFilterParams(queryParam);
  const inputId = useId();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChecked(e);
    if (onCheckedChange) {
      onCheckedChange(e.currentTarget.checked);
    }
  };

  return (
    <div className={styles.filterCheckbox}>
      <label className={styles.label} htmlFor={inputId}>
        <input
          className={`${styles.inputCheckbox} visually-hidden`}
          type='checkbox'
          id={inputId}
          checked={isChecked}
          onChange={handleChange}
        />
        {hasChevron && <СhevronDownIcon className={styles.chevronIcon} width={24} height={24} />}
        <span className={styles.customCheckbox}></span>
        <span className={styles.labelText}>{label}</span>
      </label>
    </div>
  );
};
