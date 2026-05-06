import { Filters } from '@/components/layout/Sidebar/Filters';
import { FiltersButton } from '@/components/layout/Sidebar/FiltersButton';
import clsx from 'clsx';
import { useState } from 'react';
import styles from './CatalogPage.module.scss';
import BannerSlider from '@/components/BannerSlider/BannerSlider';
import { ProductGrid } from '@/components/Products/ProductGrid/ProductGrid';
// import EmblaCarousel from "@/components/BannerSlider/BannerSlider";
import { useProductsState } from '@/store/useProductsState';

const CatalogPage = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const toggleFilters = () => {
    setIsFiltersOpen(!isFiltersOpen);
  };

  const productsData = useProductsState((state) => state.products);

  return (
    <>
      <BannerSlider />
      <section className={styles.catalog}>
        <FiltersButton isOpen={isFiltersOpen} onClick={toggleFilters} />

        <div
          className={clsx(styles.catalogLayout, {
            [styles['catalogLayout--open']]: isFiltersOpen,
          })}
        >
          <aside
            className={clsx(styles.filtersSidebar, {
              [styles['filtersSidebar--open']]: isFiltersOpen,
            })}
          >
            <Filters />
          </aside>

          {/* <div className={clsx(styles.productsWrapper, {
                            [styles['productsWrapper--filtersOpen']]: isFiltersOpen
                        })}> */}
          <ProductGrid productsData={productsData} isFiltersOpen={isFiltersOpen} />
          {/* </div> */}
        </div>
      </section>
    </>
  );
};
export default CatalogPage;
