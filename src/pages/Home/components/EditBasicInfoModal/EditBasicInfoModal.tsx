import { ChangeEvent } from 'react';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import Button from '@/components/Button';
import './EditBasicInfoModal.css';

interface BasicInfo {
  address: string;
  phone: string;
  responsible: string;
  cnpj: string;
  socialMedia: string[];
}

interface EditBasicInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  basicInfo: BasicInfo;
  onSave: (info: BasicInfo) => void;
}

export function EditBasicInfoModal({
  isOpen,
  onClose,
  basicInfo,
  onSave,
}: EditBasicInfoModalProps) {
  const handleSave = () => {
    onSave(basicInfo);
  };

  return (
    <Modal open={isOpen} onClose={onClose} title="Editar Informações Básicas">
      <div className="edit-modal__content">
        <Input
          label="Endereço"
          value={basicInfo.address}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...basicInfo, address: e.target.value })
          }
        />
        <Input
          label="Telefone"
          value={basicInfo.phone}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...basicInfo, phone: e.target.value })
          }
        />
        <Input
          label="Responsável"
          value={basicInfo.responsible}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...basicInfo, responsible: e.target.value })
          }
        />
        <Input
          label="CNPJ"
          value={basicInfo.cnpj}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSave({ ...basicInfo, cnpj: e.target.value })
          }
        />
        <div className="edit-modal__divider" />
        <h3 className="edit-modal__subtitle">Redes Sociais</h3>
        {basicInfo.socialMedia.map((social, index) => (
          <Input
            key={index}
            label={`Rede Social ${index + 1}`}
            value={social}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              const newSocialMedia = [...basicInfo.socialMedia];
              newSocialMedia[index] = e.target.value;
              onSave({ ...basicInfo, socialMedia: newSocialMedia });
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
