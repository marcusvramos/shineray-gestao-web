import { SearchIcon } from '@/components/icons';
import './SearchInput.css';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SearchInput({ value, onChange, placeholder = 'Buscar' }: SearchInputProps) {
  return (
    <div className="search-input">
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-input__field"
      />
      <SearchIcon size={20} />
    </div>
  );
}
