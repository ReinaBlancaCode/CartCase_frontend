import React, { useState, useEffect, useRef, useCallback } from 'react';
import styles from '@/components/BannerSlider/BannerSlider.module.scss';


interface EmblaCarouselProps {
  slides: { id: number; image: string; }[];
  options?: {
    loop?: boolean;
    align?: 'start' | 'center' | 'end';
    startIndex?: number;
    imageFit?: 'contain' | 'cover' | 'fill' | 'scale-down';
  };
}

const EmblaCarousel: React.FC<EmblaCarouselProps> = ({ slides, options = {} }) => {
  const { 
    align = 'center', 
    startIndex = 0,
    imageFit = 'contain'
  } = options;
  
  const [selectedIndex, setSelectedIndex] = useState(startIndex);
  // const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const scrollSnaps = slides.map((_, index) => index); 
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>(slides.map(() => false));
  
  const viewportRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const isDraggingRef = useRef(false);
  
  // useEffect(() => {
  //   setScrollSnaps(slides.map((_, index) => index));
  // }, [slides]);

  const handleImageLoad = (index: number) => {
    setImagesLoaded(prev => {
      const newState = [...prev];
      newState[index] = true;
      return newState;
    });
  };

  const scrollTo = useCallback((index: number) => {
    if (!viewportRef.current || !containerRef.current || isTransitioning) return;
    
    setIsTransitioning(true);
    setSelectedIndex(index);
    
    const container = containerRef.current;
    const slideElements = container.children;
    
    if (slideElements.length > 0) {
      let targetPosition = 0;
      
      if (align === 'center') {
        const viewportWidth = viewportRef.current.offsetWidth;
        const slideWidth = (slideElements[0] as HTMLElement).offsetWidth;
        const slideSpacing = parseInt(getComputedStyle(container).marginLeft) * -1;
        
        for (let i = 0; i < index; i++) {
          const slide = slideElements[i] as HTMLElement;
          targetPosition += slide.offsetWidth + slideSpacing;
        }
        
        targetPosition = -(targetPosition - (viewportWidth / 2 - slideWidth / 2));
      } else {
        const slideSpacing = parseInt(getComputedStyle(container).marginLeft) * -1;
        
        for (let i = 0; i < index; i++) {
          const slide = slideElements[i] as HTMLElement;
          targetPosition -= slide.offsetWidth + slideSpacing;
        }
        
      }
      container.style.transform = `translateX(${targetPosition}px)`;
    }
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  }, [align, isTransitioning]);



  const onDotButtonClick = useCallback((index: number) => {
    if (isTransitioning || index === selectedIndex) return;
    scrollTo(index);
  }, [scrollTo, selectedIndex, isTransitioning]);

  useEffect(() => {
    const container = containerRef.current;
    const viewport = viewportRef.current;
    
    if (!container || !viewport) return;

       const handleMouseDown = (e: MouseEvent) => {
      if (isTransitioning) return;
      startXRef.current = e.clientX;
      isDraggingRef.current = true;
      container.style.transition = 'none';
      container.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || isTransitioning) return;
      
      const currentX = e.clientX;
      const diff = currentX - startXRef.current;
      
      const currentTransform = container.style.transform;
      const currentTranslate = currentTransform ? 
        parseFloat(currentTransform.replace('translateX(', '').replace('px)', '')) || 0 : 0;
      
      container.style.transform = `translateX(${currentTranslate + diff}px)`;
      startXRef.current = currentX;
    };

    
    const handleMouseUp = () => {
      if (!isDraggingRef.current || isTransitioning) return;
      
      isDraggingRef.current = false;
      container.style.transition = 'transform 0.4s ease';
      container.style.cursor = 'grab';
      
      const currentTransform = container.style.transform;
      const currentTranslate = currentTransform ? 
        parseFloat(currentTransform.replace('translateX(', '').replace('px)', '')) || 0 : 0;
      
      const slideElements = container.children;
      if (slideElements.length === 0) return;
      
      const slideWidth = (slideElements[0] as HTMLElement).offsetWidth;
      let targetIndex = selectedIndex;
      const threshold = slideWidth * 0.3;
      
    if (currentTranslate > -threshold) { // 👈 ВЛЕВО
    targetIndex = Math.max(0, selectedIndex - 1);
  } else if (currentTranslate < -threshold * 2) { // 👉 ВПРАВО  
    targetIndex = Math.min(slides.length - 1, selectedIndex + 1);
  }
  
  // ✅ ВСЕГДА переходим к targetIndex (НЕ возвращаемся назад!)
  scrollTo(targetIndex);
    };

    
    const handleTouchStart = (e: TouchEvent) => {
      if (isTransitioning) return;
      startXRef.current = e.touches[0].clientX;
      isDraggingRef.current = true;
      container.style.transition = 'none';
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || isTransitioning) return;
      
      const currentX = e.touches[0].clientX;
      const diff = currentX - startXRef.current;
      
      const currentTransform = container.style.transform;
      const currentTranslate = currentTransform ? 
        parseFloat(currentTransform.replace('translateX(', '').replace('px)', '')) : 0;
      
      container.style.transform = `translateX(${currentTranslate + diff}px)`;
      startXRef.current = currentX;
    };

    const handleTouchEnd = () => {
      if (!isDraggingRef.current || isTransitioning) return;
      
      isDraggingRef.current = false;
      container.style.transition = 'transform 0.4s ease';
      
      const currentTransform = container.style.transform;
      const currentTranslate = currentTransform ? 
        parseFloat(currentTransform.replace('translateX(', '').replace('px)', '')) : 0;
      
      const slideElements = container.children;
      if (slideElements.length === 0) return;
      
      const slideWidth = (slideElements[0] as HTMLElement).offsetWidth;
      
      let targetIndex = selectedIndex;
      const threshold = slideWidth * 0.2;
      
      if (currentTranslate > startXRef.current + threshold) {
        targetIndex = Math.max(0, selectedIndex - 1);
      } else if (currentTranslate < startXRef.current - threshold) {
        targetIndex = Math.min(slides.length - 1, selectedIndex + 1);
      }
      
      if (targetIndex !== selectedIndex) {
        scrollTo(targetIndex);
      } else {
        scrollTo(selectedIndex);
      }
    };

 viewport.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove); // document для плавности
    document.addEventListener('mouseup', handleMouseUp);

    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);

    return () => {
viewport.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);

      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [selectedIndex, scrollTo, slides.length, isTransitioning]);

  // useEffect(() => {
  //   if (startIndex > 0) {
  //     scrollTo(startIndex);
  //   }
  // }, [startIndex, scrollTo]);

  return (
    <div className={styles.embla}>
      <div className={styles.embla__viewport} ref={viewportRef}>
        <div className={styles.embla__container} ref={containerRef}>
          {slides.map((slide, index) => (
            <div className={styles.embla__slide} key={slide.id}>
              <div className={styles.embla__slide__inner}>
                {!imagesLoaded[index] && (
                  <div className={styles.embla__slide__placeholder} />
                )}
                <img 
                  src={slide.image} 
                  alt={`Slide ${index + 1}`}
                  className={`${styles['embla__slide__image']} ${imageFit}`}
                  onLoad={() => handleImageLoad(index)}
                  style={{
                    opacity: imagesLoaded[index] ? 1 : 0,
                    transition: 'opacity 0.3s ease'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.embla__controls}>
        <div className={styles.embla__dots}>
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              className={`${styles['embla__dot']} ${index === selectedIndex ? styles['embla__dot--selected'] : ''}`}
              onClick={() => onDotButtonClick(index)}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmblaCarousel;
