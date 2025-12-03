import { StarIcon } from '@/components/icons';
import './Rating.css';

type RatingProps = {
  value: number;
  maxStars?: number;
  showValue?: boolean;
  size?: number;
};

export default function Rating({ value, maxStars = 5, showValue = false, size = 16 }: RatingProps) {
  const stars = Array.from({ length: maxStars }, (_, index) => index + 1);

  return (
    <div className="rating">
      <div className="rating__stars">
        {stars.map((star) => (
          <StarIcon key={star} size={size} filled={star <= value} />
        ))}
      </div>
      {showValue && <span className="rating__value">{value.toFixed(1)}</span>}
    </div>
  );
}
