type ChevronUpIconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export function ChevronUpIcon({
  size = 20,
  color = 'currentColor',
  className,
}: ChevronUpIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 12.5L10 7.5L5 12.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
