import { favoritesDeleteState } from './favoritesDeleteState';

export const usePendingDeleteId = () => favoritesDeleteState((state) => state.pendingDeleteId);
