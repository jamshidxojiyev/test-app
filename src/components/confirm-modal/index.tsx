import { FC } from "react";
import Modal from "../modal";
import { Button } from "../../styles";
import { IConfirmModalProps } from "./index.d";
import { Body, Footer, Message } from "./styles.s";

const ConfirmModal: FC<IConfirmModalProps> = ({
  open,
  title,
  message,
  confirmText = "Tasdiqlash",
  cancelText = "Bekor qilish",
  confirmVariant = "primary",
  onConfirm,
  onClose,
}) => {
  return (
    <Modal open={open} onClose={onClose} title={title} width={420}>
      <Body>
        <Message>{message}</Message>
        <Footer>
          <Button type="button" $variant="secondary" onClick={onClose}>
            {cancelText}
          </Button>
          <Button type="button" $variant={confirmVariant} onClick={onConfirm}>
            {confirmText}
          </Button>
        </Footer>
      </Body>
    </Modal>
  );
};

export default ConfirmModal;
