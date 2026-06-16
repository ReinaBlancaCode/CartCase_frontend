import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { BannerSlider } from '@/components/BannerSlider';

import { CatalogFilters } from '@/widgets/catalog-filters';
import { CatalogList } from '@/widgets/catalog-list';

import styles from './CatalogPage.module.scss';

export const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const [isFiltersOpen, setIsFiltersOpen] = useState(searchParams.size > 0);

  return (
    <>
      <BannerSlider />
      <section className={styles.catalog}>
        <CatalogFilters
          isOpen={isFiltersOpen}
          setIsOpen={(isFiltersOpen) => setIsFiltersOpen(isFiltersOpen)}
        />
        <CatalogList isFiltersOpen={isFiltersOpen} />
      </section>
    </>
  );
};
