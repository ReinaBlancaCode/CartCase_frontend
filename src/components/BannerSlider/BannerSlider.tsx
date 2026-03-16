import { Swiper, SwiperSlide } from 'swiper/react';
//import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Pagination } from 'swiper/modules'
// Стили Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Свои стили
import styles from './BannerSlider.module.scss';

const BannerSlider = () => {
    // Массив с картинками
    const slides = [
        { id: 1, image: '/src/assets/images/image1-banner.webp', alt: 'Баннер 1' },
        { id: 2, image: '/src/assets/images/image2-banner.webp', alt: 'Баннер 2' },
        { id: 3, image: '/src/assets/images/image3-banner.webp', alt: 'Баннер 3' },
    ];

    return (
        <div className={styles.sliderContainer}>
            <Swiper
               modules={[Pagination]}
               spaceBetween={32} // уменьшил с 400 до 32px
                slidesPerView={1} // показываем 1 слайд
                // centeredSlides={true} // убрал, так как у нас 1 слайд
                loop={true}
                loopAdditionalSlides={1} // добавляем 1 дополнительный клон
  pagination={{ 
                    clickable: true, // точки можно нажимать
                    dynamicBullets: false, // можно включить для динамических точек
                }}                autoplay={false} // отключил автоплей для теста
                className={styles.bannerSwiper}
            >
                {slides.map(slide => (
                    <SwiperSlide key={slide.id}>
                        <img
                            src={slide.image}
                            alt={slide.alt}
                            className={styles.bannerImage}
                            // width={966}
                            height={340}
                        />
                    </SwiperSlide>

                ))}
            </Swiper>
        </div>
    );
};

export default BannerSlider;