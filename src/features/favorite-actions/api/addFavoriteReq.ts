import { addFavoriteSchema } from '@/entities/favorite';
import { request } from '@/shared/api';

export const addFavoriteReq = async (productId: number) =>
  await request('/api/favorites/items', addFavoriteSchema, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ product_id: productId }),
  });
