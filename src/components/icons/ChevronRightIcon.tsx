type ChevronRightIconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export function ChevronRightIcon({
  size = 16,
  color = 'var(--color-pagination-text)',
  className,
}: ChevronRightIconProps) {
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
        d="M6 4L10 8L6 12"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
