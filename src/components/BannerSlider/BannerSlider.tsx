import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
// Стили Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Свои стили
import styles from './BannerSlider.module.scss';

const BREAKPOINTS = {
  834: {
    spaceBetween: 24,
  },
  1024: {
    spaceBetween: 32,
  },
};

export const BannerSlider = () => {
  // Массив с картинками
  const slides = [
    { id: 1, image: 'src/shared/assets/images/image1-banner.webp', alt: 'Баннер 1' },
    { id: 2, image: 'src/shared/assets/images/image2-banner.webp', alt: 'Баннер 2' },
    { id: 3, image: 'src/shared/assets/images/image3-banner.webp', alt: 'Баннер 3' },
  ];
  const renderedSlides = [...slides, ...slides];

  return (
    <div className={styles.sliderContainer}>
      <Swiper
        className={styles.bannerSwiper}
        modules={[Pagination, Autoplay]}
        grabCursor={true}
        initialSlide={4}
        slidesPerView='auto'
        centeredSlides={true}
        breakpoints={BREAKPOINTS}
        loop={true}
        pagination={{
          clickable: true, // точки можно нажимать
          dynamicBullets: true, // можно включить для динамических точек
        }}
        autoplay={true}
      >
        {renderedSlides.map((slide, index) => (
          <SwiperSlide key={`${slide.id}-${index}`}>
            <img
              src={slide.image}
              alt={slide.alt}
              className={styles.bannerImage}
              width={966}
              height={340}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
