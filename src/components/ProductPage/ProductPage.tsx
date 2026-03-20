import styles from './ProductPage.module.scss';
import { ProductPageProps } from '../../types/typesProduct';
import IconStar from '../../assets/icons/icon-star-raiting.svg?react';

export const ProductPage = ({ productId, products }: ProductPageProps) => {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return <div>Продукт не найден</div>;
  }

  return (
    <section className={styles.productPage}>
      <div className="container">
        <div className={styles.productPage__inner}>
          {/* карусель */}
          <div className={styles.productPage__carousel}>
            <img src={product.images[0]} alt={product.name} />
          </div>
          {/* контейнер для desctop - состоит из верхушки и описания */}
          <div className={styles.productPage__wrapperRight}>

            {/* контейнер для стилизации верхушки */}
            <div className={styles.productPage__wrapperTop}>
              {/* Название - оно состоит из бренда и названия
      сейчас все в одной строке заложено*/}
              <h1 className={styles.productPage__title}>{product.name}</h1>
              {/* описание  короткое*/}
              <h3 className={styles.productPage__descriptionShort}>{product.descriptionShort}</h3>
              {/* рейтинг - звезды + оценки*/}
              <div className={styles.productPage__rating}>
                <div className={styles.productPage__starContainer}>
                  <IconStar className={styles.productPage__starIcon} />
                  <span className={styles.productPage__ratingValue}>{product.rating.toFixed(1)}</span>
                </div>
                <span className={styles.productPage__reviewsCount}>({product.reviewsCount} оценок)</span>
              </div>
            </div>

            {/* контейнер для стилизации описания */}
            <div className={styles.productPage__wrapperDescription}>
              {/* страна и артикул */}
              <dl className={styles.productPage__infoBlock}>
                <div className={styles.productPage__infoItem}>
                  <dt className={styles.productPage__infoKey}>Страна производитель:</dt>
                  <dd className={styles.productPage__infoValue}>{product.manufacturerCountry}</dd>
                </div>
                <div className={styles.productPage__infoItem}>
                  <dt className={styles.productPage__infoKey}>Артикул:</dt>
                  <dd className={styles.productPage__infoValue}>{product.article}</dd>
                </div>
              </dl>
              {/* описание  длинное*/}
              <div className={styles.productPage__descriptionFull}>{product.descriptionFull}</div>
            </div>


          </div>





          <div className={styles.productPage__containerPrice}>
            {/* цена */}
            <div className={styles.productPage__price}>
              <span className={styles.productPage__priceNew}>{product.price.new}</span>
              {product.price.old && <span className={styles.productPage__priceOld}>{product.price.old}</span>}
            </div>
            {/* срок доставки */}
            <p className={styles.productPage__deliveryDays}>
              доставим в течении {product.deliveryDays} дней после подтверждения оплаты
            </p>
            {/* кнопка "Добавить в корзину - беру стиль от Полины" */}
            <button className={styles.productPage__btnAddToCart}>Добавить в корзину</button>
          </div>
        </div>
      </div>
    </section>
  );
};
