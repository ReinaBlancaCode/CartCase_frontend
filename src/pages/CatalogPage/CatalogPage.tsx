import { Filters } from "@/components/layout/Sidebar/Filters";
import { FiltersButton } from "@/components/layout/Sidebar/FiltersButton"
import clsx from "clsx";
import { useState } from "react";
import styles from './CatalogPage.module.scss';

export const CatalogPage = () => {
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);

    const toggleFilters = () => {
        setIsFiltersOpen(!isFiltersOpen);
    };

    return (
        // Header
        //Banner
        <>
            <FiltersButton onClick={toggleFilters} />
            <aside className={clsx(styles.filtersSidebar, {
                [styles['filtersSidebar--open']]: isFiltersOpen
            })}>
                <Filters />
            </aside>        
            </>

    )

}