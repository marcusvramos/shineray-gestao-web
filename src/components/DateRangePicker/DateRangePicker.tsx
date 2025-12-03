import { useState, useRef, useEffect } from 'react';
import { CalendarIcon } from '../icons';
import './DateRangePicker.css';

type DateRangePickerProps = {
  value: { start: Date | null; end: Date | null };
  onChange: (range: { start: Date | null; end: Date | null }) => void;
  placeholder?: string;
};

export default function DateRangePicker({
  value,
  onChange,
  placeholder = 'Selecione um período',
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingStart, setSelectingStart] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getDisplayValue = () => {
    if (value.start && value.end) {
      return `${formatDate(value.start)} - ${formatDate(value.end)}`;
    }
    if (value.start) {
      return formatDate(value.start);
    }
    return '';
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (number | null)[] = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

    if (selectingStart || !value.start) {
      onChange({ start: selectedDate, end: null });
      setSelectingStart(false);
    } else {
      if (selectedDate < value.start) {
        onChange({ start: selectedDate, end: value.start });
      } else {
        onChange({ start: value.start, end: selectedDate });
      }
      setSelectingStart(true);
      setIsOpen(false);
    }
  };

  const isDateInRange = (day: number) => {
    if (!value.start || !value.end) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date >= value.start && date <= value.end;
  };

  const isDateSelected = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return (
      (value.start && date.toDateString() === value.start.toDateString()) ||
      (value.end && date.toDateString() === value.end.toDateString())
    );
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const monthName = currentMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <div className="date-range-picker" ref={ref}>
      <div className="date-range-picker__input-wrapper" onClick={() => setIsOpen(!isOpen)}>
        <input
          type="text"
          value={getDisplayValue()}
          placeholder={placeholder}
          readOnly
          className="date-range-picker__input"
        />
        <CalendarIcon size={20} />
      </div>

      {isOpen && (
        <div className="date-range-picker__calendar">
          <div className="date-range-picker__header">
            <button type="button" onClick={previousMonth} className="date-range-picker__nav">
              ‹
            </button>
            <span className="date-range-picker__month">{monthName}</span>
            <button type="button" onClick={nextMonth} className="date-range-picker__nav">
              ›
            </button>
          </div>

          <div className="date-range-picker__weekdays">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
              <div key={day} className="date-range-picker__weekday">
                {day}
              </div>
            ))}
          </div>

          <div className="date-range-picker__days">
            {getDaysInMonth(currentMonth).map((day, index) => (
              <div key={index} className="date-range-picker__day-wrapper">
                {day && (
                  <button
                    type="button"
                    onClick={() => handleDateClick(day)}
                    className={`date-range-picker__day ${
                      isDateSelected(day) ? 'date-range-picker__day--selected' : ''
                    } ${isDateInRange(day) ? 'date-range-picker__day--in-range' : ''}`}
                  >
                    {day}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
