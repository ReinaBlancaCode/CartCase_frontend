import { create } from 'zustand';

/**
 * 'productId' - id товара, который добавляется в очередь на удаление из избранного
 * 'timeoutId' - ссылка на таймер, который отвечает за отложенное удаление товара из избранного, чтобы при отмене удаления можно было очистить этот таймер
 * 'deleteFn' - функция для выполнения удаления товара из избранного, которая берется из хука useDeleteFavorite
 */
interface DeleteEntry {
  productId: number;
  timeoutId: ReturnType<typeof setTimeout>;
  deleteFn: () => void;
}

interface FavoritesState {
  pendingDeleteId: number | null; // ID товаров в процессе удаления, для фильтрации в UI
  completePendingDelete: (productId: number) => void; // вызывается после успешного DELETE запроса
  commitPendingDeletes: () => void; // вызывается при размонтировании страницы: отправляет оставшиеся запросы
  startPendingDelete: (deleteFn: () => void, productId: number) => void; // добавить товар в очередь на удаление
  undoDelete: () => void; // отменить последнее удаление (убрать из очереди)
  deleteEntries: DeleteEntry | null; // очередь товаров на удаление с таймерами
  removalMode: 'immediate' | 'delayed'; // режим: с возможностью отмены или без
  failDelete: (productId: number) => void;
}

// Управление отложенным удалением товаров из избранного с поддержкой отмены (undo)
export const favoritesDeleteState = create<FavoritesState>((set, get) => ({
  pendingDeleteId: null,
  deleteEntries: null,
  removalMode: 'immediate', // вне страницы избранного удаляем сразу

  startPendingDelete: (deleteFn, productId) => {
    const deleteMode = get().removalMode;
    if (deleteMode === 'immediate') {
      deleteFn(); // вне страницы избранного — удаляем сразу
      return;
    }

    const entries = get().deleteEntries;

    // Если товар есть в ожидании на удаление, то при попытке удалить другой товар — удаляем его без возможности отмены, чтобы не было "зависших" товаров в UI
    if (entries !== null && entries.productId !== productId) {
      entries.deleteFn();
      clearTimeout(entries.timeoutId);
    }

    // 3000ms = время на нажатие кнопки "Отменить" в тосте
    const timeoutId = setTimeout(() => deleteFn(), 3000);

    set({
      deleteEntries: { productId, timeoutId, deleteFn },
      pendingDeleteId: productId,
    });
  },

  undoDelete: () =>
    set((state) => {
      // удаление работает как LIFO: отменяем только последний добавленный товар
      const entry = state.deleteEntries;
      if (!entry) return {};

      clearTimeout(entry.timeoutId); // отменяем таймер, чтобы DELETE не сработал

      return {
        deleteEntries: null,
        pendingDeleteId: null,
      };
    }),

  commitPendingDeletes: () =>
    set((state) => {
      const entry = state.deleteEntries;
      if (entry === null) return {};

      clearTimeout(entry.timeoutId);
      entry.deleteFn();

      return {
        deleteEntries: null,
        pendingDeleteId: null,
      };
    }),

  completePendingDelete: (productId) =>
    set((state) => {
      const entries = state.deleteEntries;
      const pendingDeleteId = state.pendingDeleteId;
      if (entries === null) return {};

      return {
        deleteEntries: productId === entries.productId ? null : entries,
        pendingDeleteId: productId === pendingDeleteId ? null : pendingDeleteId,
      };
    }),

  failDelete: (productId) =>
    set((state) => ({
      deleteEntries: state.deleteEntries?.productId === productId ? null : state.deleteEntries,
      pendingDeleteId: productId === state.pendingDeleteId ? null : state.pendingDeleteId,
    })),
}));
