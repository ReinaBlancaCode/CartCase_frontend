import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { EffectFade, Navigation, Pagination, Thumbs } from 'swiper/modules';
import IconLeft from '@assets/icons/icon-left-carousel.svg?react';
import IconRight from '@assets/icons/icon-right-carousel.svg?react';
import { FavoriteToggle } from '@/components/FavoriteToggle';
import { DiscountBadge } from '@/components/ui/discountBadge';
import type { ProductGalleryProps } from './ProductGallery.props';
import styles from './ProductGallery.module.scss';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/thumbs';

const NAVIGATION = {
  prevEl: '.carouselPrev',
  nextEl: '.carouselNext',
};
const PAGINATION = { clickable: true, dynamicBullets: true, dynamicMainBullets: 3 };
const BREAKPOINTS = { 767: { slidesPerView: 4 }, 1024: { slidesPerView: 5 } };

export const ProductGallery = ({ product }: ProductGalleryProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null); // Состояние для хранения экземпляра миниатюрного слайдера

  const { images, name, has_discount, price, old_price, is_favorite, id } = product;

  return (
    <div className={styles.productGallery}>
      <div className={styles.productGalleryMain}>
        {/* Если есть скидка, отображаем бейдж */}
        {has_discount && old_price && (
          <DiscountBadge newPrice={price} oldPrice={old_price} className={styles.discountBadge} />
        )}
        <FavoriteToggle
          className={styles.toggleFaforiteButton}
          productId={id}
          isFavorite={is_favorite}
          width={32}
          height={32}
        />

        <Swiper
          className={styles.swiperMain}
          effect='fade'
          loop
          navigation={NAVIGATION}
          pagination={PAGINATION}
          thumbs={{ swiper: thumbsSwiper }} // Синхронизация с миниатюрами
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

        {/* Кнопки навигации */}
        <div className={styles.productGalleryNav}>
          <button className={`carouselPrev ${styles.productGalleryNavPrev}`}>
            <IconLeft width={24} height={24} />
          </button>

          <button className={`carouselNext ${styles.productGalleryNavNext}`}>
            <IconRight width={24} height={24} />
          </button>
        </div>
      </div>

      {/* Миниатюры */}
      <div className={styles.productGalleryThumbs}>
        <Swiper
          className={styles.swiperThumbs}
          onSwiper={setThumbsSwiper} // onSwiper отдаёт экземпляр миниатюр — сохраняем для thumbs синхронизации
          watchSlidesProgress // Нужен для корректного отслеживания активного слайда при loop/duplicate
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
