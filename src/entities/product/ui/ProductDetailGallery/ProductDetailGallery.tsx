import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { EffectFade, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { DiscountBadge } from '@/shared/ui/discount-badge';
import type { ProductDetailGalleryProps } from './ProductDetailGallery.props';
import styles from './ProductDetailGallery.module.scss';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import { IconLeft, IconRight } from '@/shared/assets/icons';

const NAVIGATION = {
  prevEl: '.carouselPrev',
  nextEl: '.carouselNext',
};
const PAGINATION = { clickable: true, dynamicBullets: true, dynamicMainBullets: 3 };
const BREAKPOINTS = { 767: { slidesPerView: 4 }, 1024: { slidesPerView: 5 } };

export const ProductDetailGallery = ({ product, favoriteToggle }: ProductDetailGalleryProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  const { images, name, has_discount, discount_percent } = product;

  return (
    <div className={styles.productDetailGallery}>
      <div className={styles.productDetailGalleryMain}>
        {has_discount && (
          <DiscountBadge className={styles.discountBadge} discountPercent={discount_percent} />
        )}

        {favoriteToggle && favoriteToggle}

        <Swiper
          className={styles.swiperMain}
          effect='fade'
          loop
          navigation={NAVIGATION}
          pagination={PAGINATION}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[Navigation, EffectFade, Thumbs, Pagination]}
        >
          {images.map((image, index) => (
            <SwiperSlide className={styles.imageMainSlider} key={`main-${index}`}>
              <img
                className={styles.imageMain}
                src={image}
                alt={`${name}, изображение ${index + 1} из ${images.length}`}
                width={468}
                height={560}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.productDetailGalleryNav}>
          <button className={`carouselPrev ${styles.productDetailGalleryNavPrev}`}>
            <IconLeft width={24} height={24} />
          </button>

          <button className={`carouselNext ${styles.productDetailGalleryNavNext}`}>
            <IconRight width={24} height={24} />
          </button>
        </div>
      </div>

      <div className={styles.productDetailGalleryThumbs}>
        <Swiper
          className={styles.swiperThumbs}
          onSwiper={setThumbsSwiper}
          watchSlidesProgress
          modules={[Thumbs]}
          freeMode
          spaceBetween={12}
          breakpoints={BREAKPOINTS}
        >
          {images.map((img, index) => (
            <SwiperSlide className={styles.imageThumsSlider} key={`thumb-${index}`}>
              <img
                className={styles.imageThumb}
                src={img}
                alt={`Изображение товара ${index + 1} из ${images.length}`}
                width={84}
                height={139}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
