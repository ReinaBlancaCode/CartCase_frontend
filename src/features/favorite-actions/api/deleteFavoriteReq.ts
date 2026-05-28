import { request } from '@/shared/api';
import { deleteFavoriteSchema } from '@/entities/favorite';

export const deleteFavoriteReq = async (productId: number) =>
  await request(`/api/favorites/items/${productId}`, deleteFavoriteSchema, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
