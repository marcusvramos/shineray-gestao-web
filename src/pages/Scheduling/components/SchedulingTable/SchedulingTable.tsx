import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, MoreVerticalIcon } from '@/components/icons';
import Modal from '@/components/Modal';
import type { Scheduling } from '../../mockData';
import './SchedulingTable.css';

type SchedulingTableProps = {
  schedulings: Scheduling[];
  onDelete: (id: string) => void;
};

const statusLabels: Record<Scheduling['status'], string> = {
  pending: 'Pendente',
  confirmed: 'Confirmado',
  cancelled: 'Cancelado',
  completed: 'Concluído',
};

export default function SchedulingTable({
  schedulings,
  onDelete: _onDelete,
}: SchedulingTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [selectedScheduling, setSelectedScheduling] = useState<Scheduling | null>(null);

  const toggleRow = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  return (
    <>
      <div className="scheduling-table">
        <div className="scheduling-table__header">
          <div className="scheduling-table__header-cell scheduling-table__header-cell--name">
            Nome
          </div>
          <div className="scheduling-table__header-cell scheduling-table__header-cell--service">
            Serviço
          </div>
          <div className="scheduling-table__header-cell scheduling-table__header-cell--datetime">
            Data e Hora
          </div>
          <div className="scheduling-table__header-cell scheduling-table__header-cell--status">
            Status
          </div>
          <div className="scheduling-table__header-cell scheduling-table__header-cell--center scheduling-table__header-cell--actions">
            Ações
          </div>
        </div>

        <div className="scheduling-table__body">
          {schedulings.map((scheduling) => (
            <div key={scheduling.id} className="scheduling-table__row-container">
              <div className="scheduling-table__row">
                <div className="scheduling-table__cell scheduling-table__cell--name">
                  <span className="scheduling-table__name">{scheduling.name}</span>
                  <span className="scheduling-table__service-mobile">{scheduling.service}</span>
                </div>
                <div className="scheduling-table__cell scheduling-table__cell--desktop">
                  {scheduling.service}
                </div>
                <div className="scheduling-table__cell scheduling-table__cell--datetime">
                  <span className="scheduling-table__datetime-desktop">
                    {scheduling.date} {scheduling.time}
                  </span>
                  <span className="scheduling-table__datetime-mobile">
                    {scheduling.date} {scheduling.time}
                  </span>
                </div>
                <div className="scheduling-table__cell scheduling-table__cell--status">
                  <span
                    className={`scheduling-table__status scheduling-table__status--${scheduling.status}`}
                  >
                    {statusLabels[scheduling.status]}
                  </span>
                  <span
                    className={`scheduling-table__status-dot scheduling-table__status-dot--${scheduling.status}`}
                  />
                </div>
                <div className="scheduling-table__cell scheduling-table__cell--center scheduling-table__cell--actions">
                  <button
                    className="scheduling-table__expand-button"
                    onClick={() => toggleRow(scheduling.id)}
                    aria-label={
                      expandedRows.has(scheduling.id) ? 'Ocultar detalhes' : 'Mostrar detalhes'
                    }
                  >
                    {expandedRows.has(scheduling.id) ? (
                      <ChevronUpIcon size={20} />
                    ) : (
                      <ChevronDownIcon size={20} />
                    )}
                  </button>
                  <button
                    className="scheduling-table__more-button"
                    onClick={() => setSelectedScheduling(scheduling)}
                    aria-label="Ver detalhes"
                  >
                    <MoreVerticalIcon size={20} />
                  </button>
                </div>
              </div>

              {expandedRows.has(scheduling.id) && (
                <div className="scheduling-table__details">
                  <div className="scheduling-table__details-grid">
                    <div className="scheduling-table__detail-item">
                      <span className="scheduling-table__detail-label">E-mail:</span>
                      <span className="scheduling-table__detail-value">{scheduling.email}</span>
                    </div>
                    {scheduling.notes && (
                      <div className="scheduling-table__detail-item scheduling-table__detail-item--full">
                        <span className="scheduling-table__detail-label">Observações:</span>
                        <span className="scheduling-table__detail-value">{scheduling.notes}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={selectedScheduling !== null}
        onClose={() => setSelectedScheduling(null)}
        title="Detalhes do Agendamento"
      >
        {selectedScheduling && (
          <div className="scheduling-modal">
            <div className="scheduling-modal__item">
              <span className="scheduling-modal__label">Nome:</span>
              <span className="scheduling-modal__value">{selectedScheduling.name}</span>
            </div>
            <div className="scheduling-modal__item">
              <span className="scheduling-modal__label">Telefone:</span>
              <span className="scheduling-modal__value">{selectedScheduling.phone}</span>
            </div>
            <div className="scheduling-modal__item">
              <span className="scheduling-modal__label">E-mail:</span>
              <span className="scheduling-modal__value">{selectedScheduling.email}</span>
            </div>
            <div className="scheduling-modal__item">
              <span className="scheduling-modal__label">Serviço:</span>
              <span className="scheduling-modal__value">{selectedScheduling.service}</span>
            </div>
            <div className="scheduling-modal__item">
              <span className="scheduling-modal__label">Data:</span>
              <span className="scheduling-modal__value">{selectedScheduling.date}</span>
            </div>
            <div className="scheduling-modal__item">
              <span className="scheduling-modal__label">Horário:</span>
              <span className="scheduling-modal__value">{selectedScheduling.time}</span>
            </div>
            <div className="scheduling-modal__item">
              <span className="scheduling-modal__label">Status:</span>
              <span className="scheduling-modal__value">
                <span
                  className={`scheduling-table__status scheduling-table__status--${selectedScheduling.status}`}
                >
                  {statusLabels[selectedScheduling.status]}
                </span>
              </span>
            </div>
            {selectedScheduling.notes && (
              <div className="scheduling-modal__item scheduling-modal__item--full">
                <span className="scheduling-modal__label">Observações:</span>
                <span className="scheduling-modal__value">{selectedScheduling.notes}</span>
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
