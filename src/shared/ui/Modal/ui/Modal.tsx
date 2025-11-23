import { useEffect, FC, useRef } from 'react';
import ReactDOM from 'react-dom';
import s from './Modal.module.css';
import { Button } from '../../Button';

type TModal = {
    text?: string,
    open: boolean,
    onClose: () => void
}

const modalRoot = document.getElementById('modals') || document.body;

export const Modal: FC<TModal> = ({ onClose, open, text }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
          e.code === "Escape" && onClose();
      }

      document.addEventListener("keydown", handleEscape);
      return () => {
          document.removeEventListener("keydown", handleEscape);
      }
  }, [onClose])

  useEffect(() => {
    const previousFocused = document.activeElement as HTMLElement | null;
    if (open && modalRef.current) {
      modalRef.current.focus();
    }
    return () => {
      previousFocused?.focus();
    };
  }, [open]);

  if (!open) return null;

  return ReactDOM.createPortal(
    <div>
      <div ref={modalRef} onClick={onClose} className={s.modaloverlay}>
        <div className={s.modal}>
          <p className={s.text} >{text}</p>
          <Button onClick={onClose}>хорошо</Button>
        </div>
      </div>
    </div>, modalRoot);
}