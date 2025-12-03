import { useState } from 'react';
import Avatar from '../Avatar';
import Rating from '../Rating';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import { StarIcon, TrashIcon } from '@/components/icons';
import './ReviewCard.css';

export type Review = {
  id: string;
  name: string;
  date: string;
  rating: number;
  comment: string;
  serviceRating: number;
  attendanceRating: number;
  afterSalesRating: number;
};

type ReviewCardProps = {
  review: Review;
  onDelete: (id: string) => void;
};

export default function ReviewCard({ review, onDelete }: ReviewCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleDelete = () => {
    onDelete(review.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="review-card">
      <div className="review-card__header">
        <div className="review-card__user">
          <Avatar name={review.name} />
          <div className="review-card__user-info">
            <div className="review-card__name">{review.name}</div>
            <div className="review-card__date">{review.date}</div>
          </div>
        </div>
        <div className="review-card__rating-badge">
          <span className="review-card__rating-label">Avaliação:</span>
          <div className="review-card__rating-value">
            <StarIcon size={12} filled />
            <span>{review.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <p className="review-card__comment">{review.comment}</p>

      <div className="review-card__footer">
        <div
          className={`review-card__categories ${isExpanded ? 'review-card__categories--expanded' : ''}`}
        >
          <div className="review-card__category">
            <span>Atendimento</span>
            <Rating value={review.attendanceRating} size={14} />
          </div>
          <div className="review-card__category">
            <span>Serviço</span>
            <Rating value={review.serviceRating} size={14} />
          </div>
          <div className="review-card__category">
            <span>Pós Venda</span>
            <Rating value={review.afterSalesRating} size={14} />
          </div>
        </div>

        <button className="review-card__toggle" onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? 'Ver Menos' : 'Ver Mais'}
        </button>
        <button className="review-card__delete" onClick={() => setIsDeleteModalOpen(true)}>
          <TrashIcon size={12} />
          Deletar comentário
        </button>
      </div>

      <Modal
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirmar Exclusão"
        description="Tem certeza que deseja deletar esta avaliação? Esta ação não pode ser desfeita."
      >
        <div className="modal-actions">
          <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
            Cancelar
          </Button>
          <Button onClick={handleDelete}>Deletar</Button>
        </div>
      </Modal>
    </div>
  );
}
