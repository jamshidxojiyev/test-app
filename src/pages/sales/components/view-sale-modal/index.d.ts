import type { Sale } from "../../../../interfaces";

export interface IViewSaleModalProps {
  sale: Sale | null;
  onClose: () => void;
}
