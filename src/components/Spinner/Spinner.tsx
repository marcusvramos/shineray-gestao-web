import './Spinner.css';

type Props = {
  size?: 'sm' | 'md' | 'lg';
  color?: 'current' | 'white' | 'primary';
};

export default function Spinner({ size = 'md', color = 'current' }: Props) {
  return (
    <div
      className={`spinner spinner--${size} spinner--${color}`}
      role="status"
      aria-label="Carregando"
    >
      <svg className="spinner-circle" viewBox="0 0 50 50">
        <circle className="spinner-path" cx="25" cy="25" r="20" fill="none" strokeWidth="4" />
      </svg>
    </div>
  );
}
