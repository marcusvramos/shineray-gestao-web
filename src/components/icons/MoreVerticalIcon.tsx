type MoreVerticalIconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export function MoreVerticalIcon({
  size = 20,
  color = 'currentColor',
  className,
}: MoreVerticalIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="10" cy="4" r="1.5" fill={color} />
      <circle cx="10" cy="10" r="1.5" fill={color} />
      <circle cx="10" cy="16" r="1.5" fill={color} />
    </svg>
  );
}
