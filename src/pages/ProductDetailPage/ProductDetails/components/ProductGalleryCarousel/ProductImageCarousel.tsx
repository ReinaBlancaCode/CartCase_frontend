import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { EffectFade, Navigation, Pagination, Thumbs } from 'swiper/modules';
import IconLeft from '@assets/icons/icon-left-carousel.svg?react';
import IconRight from '@assets/icons/icon-right-carousel.svg?react';
import { DiscountBadge } from '@/components/ui/discountBadge';
import type { ProductImageCarouselProps } from './ProductImageCarousel.props';
import styles from './ProductImageCarousel.module.scss';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/thumbs';

export const ProductImageCarousel = ({
  images,
  productName,
  discountPercent,
}: ProductImageCarouselProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null); // Состояние для хранения экземпляра миниатюрного слайдера

  return (
    <div className={styles.carousel}>
      <div className={styles.carouselMain}>
        {/* Если есть скидка, отображаем бейдж */}
        {discountPercent && (
          <DiscountBadge discount={discountPercent} className={styles.discountBadge} />
        )}

        <Swiper
          className={styles.swiperMain}
          effect="fade"
          loop
          navigation={{
            prevEl: '.carouselNavPrev',
            nextEl: '.carouselNavNext',
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
            dynamicMainBullets: 3,
          }}
          thumbs={{ swiper: thumbsSwiper }} // Синхронизация с миниатюрами
          modules={[Navigation, EffectFade, Thumbs, Pagination]}
        >
          {images.map((image, index) => (
            <SwiperSlide className={styles.imageMainSlider} key={`thumb-${index}`}>
              <img
                className={styles.imageMain}
                src={image}
                alt={`${productName}, изображение ${index + 1} из ${images.length}`}
                width={468}
                height={560}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Кнопки навигации */}
        <div className={styles.carouselNav}>
          <button className={`carouselNavPrev ${styles.carouselNavPrev}`}>
            <IconLeft width={24} height={24} />
          </button>

          <button className={`carouselNavNext ${styles.carouselNavNext}`}>
            <IconRight width={24} height={24} />
          </button>
        </div>
      </div>

      {/* Миниатюры */}
      <div className={styles.carouselThumbs}>
        <Swiper
          className={styles.swiperThumbs}
          onSwiper={setThumbsSwiper} // onSwiper отдаёт экземпляр миниатюр — сохраняем для thumbs синхронизации
          watchSlidesProgress // Нужен для корректного отслеживания активного слайда при loop/duplicate
          modules={[Thumbs]}
          freeMode
          loop
          spaceBetween={12}
          breakpoints={{ 767: { slidesPerView: 4 }, 1024: { slidesPerView: 5 } }}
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
