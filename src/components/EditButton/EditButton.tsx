import { PencilIcon } from '../icons';
import './EditButton.css';

interface EditButtonProps {
  onClick?: () => void;
}

export function EditButton({ onClick }: EditButtonProps) {
  return (
    <button className="edit-button" onClick={onClick} type="button">
      <PencilIcon size={10} />
      <span>Editar</span>
    </button>
  );
}
