export interface ToggleFavoriteProps {
  className: string;
  productId: number;
  isLiked: boolean;
  setIsLiked: (state: boolean) => void;
}
