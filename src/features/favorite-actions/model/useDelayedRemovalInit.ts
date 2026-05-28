import { useEffect } from 'react';
import { favoritesDeleteState } from './favoritesDeleteState';

// При размонтирование компонента, который использует удаление с задержкой,
// выполняются все отложенные удаления и режим удаления переключается обратно на "немедленный"
export const useDelayedRemovalInit = () => {
  useEffect(() => {
    favoritesDeleteState.setState({ removalMode: 'delayed' });

    return () => {
      favoritesDeleteState.getState().commitPendingDeletes();
      favoritesDeleteState.setState({ removalMode: 'immediate' });
    };
  }, []);
};
