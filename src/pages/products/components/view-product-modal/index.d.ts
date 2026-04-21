import type { Product } from "../../../../interfaces";

export interface IViewProductModalProps {
  product: Product | null;
  onClose: () => void;
}
