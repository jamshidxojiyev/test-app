import type { Sale } from "../../../../interfaces";

export interface ISaleFormModalProps {
  open: boolean;
  sale?: Sale | null;
  onClose: () => void;
  onSubmit: (sale: Sale) => boolean;
}
