import styles from './ProductDetailsCarousel.module.scss';

import { useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// import required modules
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

interface CarouselProps {
  images: string[]; // Массив строк с путями к картинкам
}

import IconLeftCarousel from '../../assets/icons/icon-left-carousel.svg?react';
import IconRightCarousel from '../../assets/icons/icon-right-carousel.svg?react';

export const ProductDetailsCarousel = ({ images }: CarouselProps) => {
  if (!images || images.length === 0) {
    return <div>Нет изображений</div>;
  }
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className={styles.ProductDetailsCarousel}>
      {/* Главное изображение */}
      <Swiper
        className={styles.ProductDetailsCarousel__swiperMain}
        loop={true}
        //  navigation={true}
        navigation={{
          prevEl: '.prevBtn',
          nextEl: '.nextBtn',
        }}
        pagination={{
          clickable: true,          
          dynamicBullets: true,
          dynamicMainBullets: 3,
        }}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Pagination, Thumbs]}
      >
        {/* Кастомные кнопки */}
        <button className="prevBtn">
          <IconLeftCarousel width={24} height={24} />
        </button>

        <button className="nextBtn">
          <IconRightCarousel width={24} height={24} />
        </button>
        {/* <div className="swiper-pagination" /> */}

        {images.map((img, index) => (
          <SwiperSlide key={`main-${index}`} className={styles.ProductDetailsCarousel__swiperSlide}>
            <img
              src={img}
              className={styles.ProductDetailsCarousel__imageMain}
              alt={`Product ${index}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Миниатюры */}
      <div className={styles.ProductDetailsCarousel__thumbsWrapper}>
        <Swiper
          onSwiper={setThumbsSwiper}
          loop={true}
          spaceBetween={12}
          slidesPerView={4}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          className={styles.ProductDetailsCarousel__swiperThumbs}
          breakpoints={{
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
        >
          {images.map((img, index) => (
            <SwiperSlide key={`thumb-${index}`}>
              <img
                src={img}
                className={styles.ProductDetailsCarousel__imageThumbs}
                alt={`Product ${index}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
