import type { Product } from "../../../../interfaces";

export interface IProductFormModalProps {
  open: boolean;
  product?: Product | null;
  onClose: () => void;
  onSubmit: (product: Product) => void;
}
