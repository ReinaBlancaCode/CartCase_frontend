import { useEffect, useState } from 'react';
import { type TScreenType } from '@/types';
import { handleResize } from '../lib/handleResize';

export const useMediaQuery = () => {
  const [screenType, setScreenType] = useState<TScreenType>(handleResize());

  useEffect(() => {
    const updateScreenType = () => {
      const newScreenType = handleResize();
      setScreenType(newScreenType);
    };

    window.addEventListener('resize', updateScreenType);

    return () => {
      window.removeEventListener('resize', updateScreenType);
    };
  }, []);

  return screenType;
};
