export interface ToggleFavoriteProps {
  className?: string;
  width?: number;
  height?: number;
  productId: number;
  isFavorite: boolean;
  onOpenToast?: () => void;
}
