import { useState } from 'react';

import { formatValueInput } from '../../lib/formatValueInput';
import { useFilterParams } from '../../model/useFilterParams';
import styles from './FilterRangePrice.module.scss';

export const FilterRangePrice = () => {
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const { handleInput: handleMinPrice } = useFilterParams({ name: 'min_price', value: minPrice });
  const { handleInput: handleMaxPrice } = useFilterParams({ name: 'max_price', value: maxPrice });

  return (
    <div className={styles.filterRangePrice}>
      <h3 className={styles.title}>Цена</h3>
      <div className={styles.fields}>
        <div className={styles.field}>
          <span className={styles.label}>от</span>
          <input
            className={`${styles.input} ${styles.minPrice}`}
            type='text'
            inputMode='numeric'
            name='min-price'
            value={formatValueInput(minPrice)}
            onChange={(e) => setMinPrice(e.currentTarget.value)}
            onBlur={handleMinPrice}
          />
        </div>

        <span className={styles.separator}></span>

        <div className={styles.field}>
          <span className={styles.label}>до</span>
          <input
            className={`${styles.input} ${styles.maxPrice}`}
            type='text'
            inputMode='numeric'
            name='max-price'
            value={formatValueInput(maxPrice)}
            onChange={(e) => setMaxPrice(e.currentTarget.value)}
            onBlur={handleMaxPrice}
          />
        </div>
      </div>
    </div>
  );
};
