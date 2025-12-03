import { ChangeEvent } from 'react';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import Button from '@/components/Button';
import '../EditBasicInfoModal/EditBasicInfoModal.css';

interface EditServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: string[];
  onSave: (services: string[]) => void;
}

export function EditServicesModal({ isOpen, onClose, services, onSave }: EditServicesModalProps) {
  const handleSave = () => {
    onClose();
  };

  return (
    <Modal open={isOpen} onClose={onClose} title="Editar Serviços">
      <div className="edit-modal__content">
        {services.map((service, index) => (
          <Input
            key={index}
            label={`Serviço ${index + 1}`}
            value={service}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              const newServices = [...services];
              newServices[index] = e.target.value;
              onSave(newServices);
            }}
          />
        ))}
        <div className="edit-modal__actions">
          <Button onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button onClick={handleSave}>Salvar</Button>
        </div>
      </div>
    </Modal>
  );
}
