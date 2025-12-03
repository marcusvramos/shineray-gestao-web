interface PencilIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export function PencilIcon({ size = 10, color = '#DE040C', className }: PencilIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M2 6.5L3.75 8M1.75 6.5L6.67974 1.39809C7.21053 0.867303 8.07111 0.867302 8.6019 1.39809C9.1327 1.92888 9.1327 2.78947 8.6019 3.32026L3.5 8.25L1 9L1.75 6.5Z"
        stroke={color}
        strokeWidth="0.833333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
