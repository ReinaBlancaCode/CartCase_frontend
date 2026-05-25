import { ProductGrid } from '../Products/ProductGrid';
import { FavoritesListProps } from './FavoritesList.props';
import styles from './FavoritesList.module.scss';

export const FavoritesList = ({ title, favoriteProducts }: FavoritesListProps) => {
  return (
    <section className={styles.favoritesSection}>
      <h2 className={styles.title}>{title}</h2>
      <ProductGrid productsData={favoriteProducts} />
    </section>
  );
};
