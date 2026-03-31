import styles from './ProductDetails.module.scss';
import { ProductDetailsProps } from '../../types/typesProduct';
import IconStar from '../../assets/icons/icon-star-raiting.svg?react';
import { ProductDetailsCarousel } from '../ProductDetailsCarousel/ProductDetailsCarousel';


export const ProductDetails = ({ productId, products }: ProductDetailsProps) => {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return <div>Продукт не найден</div>;
  }

  return (
    <section className={styles.ProductDetails}>
      <div className="container">
        <div className={styles.ProductDetails__inner}>
          {/* карусель */}
          <div className={styles.ProductDetails__carousel}>
            <ProductDetailsCarousel images={product.images} />
                      </div>
          {/* контейнер для desctop - состоит из верхушки и описания */}
          <div className={styles.ProductDetails__wrapperRight}>

            {/* контейнер для стилизации верхушки */}
            <div className={styles.ProductDetails__wrapperTop}>
              {/* Название - оно состоит из бренда и названия
      сейчас все в одной строке заложено*/}
              <h1 className={styles.ProductDetails__title}>{product.name}</h1>
              {/* описание  короткое*/}
              <h3 className={styles.ProductDetails__descriptionShort}>{product.descriptionShort}</h3>
              {/* рейтинг - звезды + оценки*/}
              <div className={styles.ProductDetails__rating}>
                <div className={styles.ProductDetails__starContainer}>
                  <IconStar className={styles.ProductDetails__starIcon} />
                  <span className={styles.ProductDetails__ratingValue}>{product.rating.toFixed(1)}</span>
                </div>
                <span className={styles.ProductDetails__reviewsCount}>({product.reviewsCount} оценок)</span>
              </div>
            </div>

            {/* контейнер для стилизации описания */}
            <div className={styles.ProductDetails__wrapperDescription}>
              {/* страна и артикул */}
              <dl className={styles.ProductDetails__infoBlock}>
                <div className={styles.ProductDetails__infoItem}>
                  <dt className={styles.ProductDetails__infoKey}>Страна производитель:</dt>
                  <dd className={styles.ProductDetails__infoValue}>{product.manufacturerCountry}</dd>
                </div>
                <div className={styles.ProductDetails__infoItem}>
                  <dt className={styles.ProductDetails__infoKey}>Артикул:</dt>
                  <dd className={styles.ProductDetails__infoValue}>{product.article}</dd>
                </div>
              </dl>
              {/* описание  длинное*/}
              <div className={styles.ProductDetails__descriptionFull}>{product.descriptionFull}</div>
            </div>
          </div>

          <div className={styles.ProductDetails__containerPrice}>
            {/* цена */}
            <div className={styles.ProductDetails__price}>
              <span className={styles.ProductDetails__priceNew}>{product.price.new}</span>
              {product.price.old && <span className={styles.ProductDetails__priceOld}>{product.price.old}</span>}
            </div>
            {/* срок доставки */}
            <p className={styles.ProductDetails__deliveryDays}>
              доставим в течении {product.deliveryDays} дней после подтверждения оплаты
            </p>
            {/* кнопка "Добавить в корзину - беру стиль от Полины" */}
            <button className={styles.ProductDetails__btnAddToCart}>Добавить в корзину</button>
          </div>
        </div>
      </div>
    </section>
  );
};
