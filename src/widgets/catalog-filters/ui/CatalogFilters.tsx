import { useState } from 'react';

import clsx from 'clsx';

import { FilterToggle } from '@/features/catalog-filters';

import { FiltersIcon } from '@/shared/assets/icons';

import { FILTER_TOGGLES } from '../lib/constants';
import styles from './CatalogFilters.module.scss';

// import {type CatalogFiltersProps } from './CatalogFilters.props';

export const CatalogFilters = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={clsx(styles.catalogFilters, { [styles.open]: isOpen })}>
      <button className={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
        <FiltersIcon width={32} height={32} />
        <span>Фильтры</span>
      </button>
      <div className={styles.content}>
        {FILTER_TOGGLES.map(({ id, label }) => (
          <FilterToggle label={label} key={id} />
        ))}
      </div>
    </div>
  );
};
