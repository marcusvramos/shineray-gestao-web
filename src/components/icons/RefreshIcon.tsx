type RefreshIconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export function RefreshIcon({ size = 16, color = '#ffffff', className }: RefreshIconProps) {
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
        d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C9.84843 2 11.4832 2.87277 12.5 4.22222M12.5 4.22222V1M12.5 4.22222H9"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
