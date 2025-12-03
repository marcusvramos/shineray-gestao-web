type LogoutIconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export function LogoutIcon({ size = 20, color = 'white', className }: LogoutIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12.6832 16.9998L15.7714 16.9998C16.2395 16.9998 16.6883 16.8154 17.0193 16.4872C17.3502 16.159 17.5361 15.7139 17.5361 15.2498L17.5361 4.74995C17.5361 4.28583 17.3502 3.84072 17.0193 3.51253C16.6883 3.18435 16.2395 2.99998 15.7714 2.99998L12.6832 2.99998M12.4639 9.99987L2.46387 9.99987M2.46387 9.99987L6.28483 13.9998M2.46387 9.99987L6.28483 5.99993"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
