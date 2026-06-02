'use client';

import { OrderStatus } from '@/components/OrderStatus';
import { useParams } from 'react-router';


export const OrderStatusPage = () => {
  const { id } = useParams();

  const orderNumber = String(id).padStart(4, '0');
  
  if (!orderNumber) return;

  return <OrderStatus orderNumber={orderNumber} />;
}