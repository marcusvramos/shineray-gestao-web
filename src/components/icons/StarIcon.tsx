type StarIconProps = {
  size?: number;
  filled?: boolean;
  className?: string;
};

export function StarIcon({ size = 20, filled = false, className }: StarIconProps) {
  const fillColor = filled ? 'var(--color-star-filled)' : 'var(--color-star-empty)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill={fillColor}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10 0L12.9389 6.90983L20 8.09017L15 13.1803L16.1803 20L10 16.5902L3.81966 20L5 13.1803L0 8.09017L7.06107 6.90983L10 0Z" />
    </svg>
  );
}
