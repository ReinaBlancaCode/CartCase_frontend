import { Filters } from "@/components/layout/Sidebar/Filters";
import { FiltersButton } from "@/components/layout/Sidebar/FiltersButton"
import clsx from "clsx";
import { useState } from "react";
import styles from './CatalogPage.module.scss';
import EmblaCarousel from "@/components/BannerSlider/BannerSlider";
import { ProductGrid } from "@/components/Poducts/ProductGrid/ProductGrid";
import productsData from '../../data/products.json'


const CatalogPage = () => {
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);

    const toggleFilters = () => {
        setIsFiltersOpen(!isFiltersOpen);
    };

    return (
<>
            <EmblaCarousel
                slides={[
                    { id: 1, image: '/src/assets/images/image1-banner.webp' },
                    { id: 2, image: '/src/assets/images/image2-banner.webp' },
                    { id: 3, image: '/src/assets/images/image3-banner.webp' }
                ]}
            />

            <section className={styles.catalog}>
                <div className="container">

                    <FiltersButton
                        isOpen={isFiltersOpen}
                        onClick={toggleFilters} />

                    <div className={styles.catalogLayout}>
                        <aside className={clsx(styles.filtersSidebar, {
                            [styles['filtersSidebar--open']]: isFiltersOpen
                        })}>
                            <Filters />
                        </aside>



                        <div className={clsx(styles.productsWrapper, {
                            [styles['productsWrapper--filtersOpen']]: isFiltersOpen
                        })}>
                            <ProductGrid
                                productsData={productsData}
                                isFiltersOpen={isFiltersOpen}
                            />
                        </div>
                    </div>
                </div>
            </section>
            </>
    )


}
export default CatalogPage;
