import { Product } from "@/types/product";
import { ProductCard } from "../ProductCard/ProductCard"
import styles from './ProductGrid.module.scss';
import clsx from "clsx";

export interface productGridProps{
productsData:Product[];  
isFiltersOpen?: boolean;  
}

export const ProductGrid = ({productsData,isFiltersOpen}:productGridProps) => {
    return (
    <ul className={clsx(
            styles.productGrid,
            isFiltersOpen && styles['productGrid--filtersOpen']
        )}> 
            {productsData.map((product) => (
                <li key={product.id} className={styles.productGrid__item}> 
                    <ProductCard
                     product={product} 
                     isFiltersOpen={isFiltersOpen}
                    /> 
                </li>
            ))}
        </ul>
    )
}