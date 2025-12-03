import { ReactNode } from 'react';
import { EditButton } from '../EditButton';
import './InfoCard.css';

interface InfoCardProps {
  title: string;
  onEdit?: () => void;
  children: ReactNode;
  className?: string;
}

export function InfoCard({ title, onEdit, children, className }: InfoCardProps) {
  return (
    <div className={`info-card home-card ${className || ''}`}>
      <div className="home-card__header">
        <h2 className="home-card__title">{title}</h2>
        {onEdit && <EditButton onClick={onEdit} />}
      </div>
      {children}
    </div>
  );
}
