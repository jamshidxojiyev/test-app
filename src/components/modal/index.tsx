import { FC, MouseEvent, useEffect } from "react";
import { createPortal } from "react-dom";
import { IModalProps } from "./index.d";
import { Body, CloseButton, Dialog, Header, Overlay, Title } from "./styles.s";

const Modal: FC<IModalProps> = ({
  open,
  title,
  onClose,
  children,
  width = 480,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <Overlay onClick={handleOverlayClick}>
      <Dialog $width={width} role="dialog" aria-modal="true">
        <Header>
          <Title>{title}</Title>
          <CloseButton type="button" onClick={onClose} aria-label="Yopish">
            ×
          </CloseButton>
        </Header>
        <Body>{children}</Body>
      </Dialog>
    </Overlay>,
    document.body,
  );
};

export default Modal;
