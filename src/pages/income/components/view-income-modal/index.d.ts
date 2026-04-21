import type { Income } from "../../../../interfaces";

export interface IViewIncomeModalProps {
  income: Income | null;
  onClose: () => void;
}
