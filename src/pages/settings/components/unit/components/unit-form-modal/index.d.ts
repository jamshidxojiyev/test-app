import type { IProductUnit } from "../../../../../../interfaces";

export interface IUnitFormModalProps {
  open: boolean;
  unit?: IProductUnit | null;
  onClose: () => void;
  onSubmit: (unit: IProductUnit) => void;
}
