type CalendarIconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export function CalendarIcon({
  size = 20,
  color = 'var(--color-outline-variant)',
  className,
}: CalendarIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="3" y="4" width="14" height="13" rx="2" stroke={color} strokeWidth="1.5" />
      <path d="M3 8H17M7 2V5M13 2V5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
