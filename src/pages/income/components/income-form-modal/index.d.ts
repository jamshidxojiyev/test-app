import type { Income } from "../../../../interfaces";

export interface IIncomeFormModalProps {
  open: boolean;
  income?: Income | null;
  onClose: () => void;
  onSubmit: (income: Income) => void;
}
