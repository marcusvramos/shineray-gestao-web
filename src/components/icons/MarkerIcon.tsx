interface MarkerIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export function MarkerIcon({ size = 18, color = '#DE040C', className }: MarkerIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M9.00005 7.19999V13.2M6.30005 10.4181C3.6614 10.8631 1.80005 11.941 1.80005 13.2C1.80005 14.8568 5.0236 16.2 9.00005 16.2C12.9765 16.2 16.2 14.8568 16.2 13.2C16.2 11.941 14.3387 10.8631 11.7001 10.4181M11.4 4.19999C11.4 5.52547 10.3255 6.59999 9.00005 6.59999C7.67456 6.59999 6.60005 5.52547 6.60005 4.19999C6.60005 2.8745 7.67456 1.79999 9.00005 1.79999C10.3255 1.79999 11.4 2.8745 11.4 4.19999Z"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
