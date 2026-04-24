import type { ICategory } from "../../../../../../interfaces";

export interface ICategoryFormModalProps {
  open: boolean;
  category?: ICategory | null;
  onClose: () => void;
  onSubmit: (category: ICategory) => void;
}
