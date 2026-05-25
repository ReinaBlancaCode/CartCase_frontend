import styles from './ProductDetailPage.module.scss';
import { ProductDetails } from './ProductDetails/ProductDetails';
import { ProductTopBar } from './ProductTopBar/ProductTopBar';
import { useProduct } from './useProduct';

export const ProductDetailPage = () => {
  const { product, isPending, isError, error, refetch } = useProduct();

  return (
    <article className={styles.productDetailPage} aria-busy={isPending} aria-live='polite'>
      {/* Временный лоадер, пока нет ui-компонента лоадера */}
      {isPending && <div>Загрузка...</div>}

      {isError && (
        // Временный блок для отображения ошибки, пока нет ui-компонента для ошибок
        <div>
          <span>{error?.message}</span>
          <button onClick={() => refetch()}>Повторить попытку</button>
        </div>
      )}

      {product && (
        <>
          <ProductTopBar product={product} />
          <ProductDetails product={product} />
        </>
      )}
    </article>
  );
};
export default ProductDetailPage;
