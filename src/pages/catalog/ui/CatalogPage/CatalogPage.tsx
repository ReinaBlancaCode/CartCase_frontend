import { BannerSlider } from '@/components/BannerSlider';

import { CatalogFilters } from '@/widgets/catalog-filters';
import { CatalogList } from '@/widgets/catalog-list';

import styles from './CatalogPage.module.scss';

export const CatalogPage = () => {
  return (
    <>
      <BannerSlider />
      <section className={styles.catalog}>
        <CatalogFilters />
        <CatalogList />
      </section>
    </>
  );
};
