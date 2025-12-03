import { useState } from 'react';
import { ChevronDownIcon } from '@/components/icons';
import './SortDropdown.css';

export type SortOption = {
  value: string;
  label: string;
};

type SortDropdownProps = {
  options: SortOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SortDropdown({
  options,
  value,
  onChange,
  placeholder = 'Ordenar por',
}: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedLabel = options.find((opt) => opt.value === value)?.label || placeholder;

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className="sort-dropdown">
      <button className="sort-dropdown__button" onClick={() => setIsOpen(!isOpen)}>
        <span>{selectedLabel}</span>
        <ChevronDownIcon />
      </button>
      {isOpen && (
        <div className="sort-dropdown__menu">
          {options.map((option) => (
            <button
              key={option.value}
              className={`sort-dropdown__option ${value === option.value ? 'sort-dropdown__option--active' : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
