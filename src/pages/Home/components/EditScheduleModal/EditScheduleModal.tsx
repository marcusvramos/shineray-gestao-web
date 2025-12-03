import { ChangeEvent } from 'react';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import Button from '@/components/Button';
import '../EditBasicInfoModal/EditBasicInfoModal.css';

interface Schedule {
  weekdays: string;
  saturday: string;
  sunday: string;
  holidays: string;
}

interface EditScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  schedule: Schedule;
  onSave: (schedule: Schedule) => void;
}

export function EditScheduleModal({ isOpen, onClose, schedule, onSave }: EditScheduleModalProps) {
  const handleSave = () => {
    onClose();
  };

  return (
    <Modal open={isOpen} onClose={onClose} title="Editar Horário de Funcionamento">
      <div className="edit-modal__content">
        <Input
          label="Segunda à sexta"
          value={schedule.weekdays}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...schedule, weekdays: e.target.value })
          }
          placeholder="Ex: 08:00 - 20:00"
        />
        <Input
          label="Sábado"
          value={schedule.saturday}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...schedule, saturday: e.target.value })
          }
          placeholder="Ex: 08:00 - 20:00"
        />
        <Input
          label="Domingo"
          value={schedule.sunday}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...schedule, sunday: e.target.value })
          }
          placeholder="Ex: 08:00 - 20:00"
        />
        <Input
          label="Feriados"
          value={schedule.holidays}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...schedule, holidays: e.target.value })
          }
          placeholder="Ex: 08:00 - 20:00"
        />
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
