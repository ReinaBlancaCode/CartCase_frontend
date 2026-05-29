import { BannerSlider } from '@/components/BannerSlider';
import { CatalogList } from '@/widgets/catalog-list';
import styles from './CatalogPage.module.scss';


export const CatalogPage = () => {
  return (
    <>
      <BannerSlider />
      <section className={styles.catalog}>
        <CatalogList />
      </section>
    </>
  );
};
