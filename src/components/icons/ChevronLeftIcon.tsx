type ChevronLeftIconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export function ChevronLeftIcon({
  size = 16,
  color = 'var(--color-pagination-text)',
  className,
}: ChevronLeftIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 12L6 8L10 4"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
