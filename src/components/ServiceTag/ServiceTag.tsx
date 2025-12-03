import './ServiceTag.css';

interface ServiceTagProps {
  label: string;
}

export function ServiceTag({ label }: ServiceTagProps) {
  return <div className="service-tag">{label}</div>;
}
