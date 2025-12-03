import { PropsWithChildren, useEffect } from 'react';
import './Modal.css';

type Props = PropsWithChildren<{
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}>;

export default function Modal({ open, onClose, title, description, children }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal" role="document">
        <button className="modal-close" aria-label="Fechar" onClick={onClose}>
          ✕
        </button>
        {title && <h3 className="modal-title">{title}</h3>}
        {description && <p className="modal-desc">{description}</p>}
        {children}
      </div>
    </div>
  );
}
