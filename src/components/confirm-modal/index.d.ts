import { TButtonVariant } from "../../styles";

export interface IConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: TButtonVariant;
  onConfirm: () => void;
  onClose: () => void;
}
