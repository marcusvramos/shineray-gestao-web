import { useState, useMemo } from 'react';
import Layout from '@/components/Layout';
import DateRangePicker from '@/components/DateRangePicker';
import Pagination from '@/components/Pagination';
import SearchInput from '@/components/SearchInput';
import SortDropdown, { type SortOption } from '@/components/SortDropdown';
import { RefreshIcon } from '@/components/icons';
import SchedulingTable from './components/SchedulingTable';
import { mockSchedulings } from './mockData';
import './Scheduling.css';

const sortOptions: SortOption[] = [
  { value: 'recent', label: 'Mais recentes' },
  { value: 'oldest', label: 'Mais antigos' },
  { value: 'name-asc', label: 'Nome: A - Z' },
  { value: 'name-desc', label: 'Nome: Z - A' },
  { value: 'status', label: 'Status' },
];

export default function Scheduling() {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });
  const [sortBy, setSortBy] = useState('oldest');
  const [allSchedulings, setAllSchedulings] = useState(mockSchedulings);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const parseDate = (dateStr: string) => {
    const [day, month, year] = dateStr.split(' ');
    const monthMap: { [key: string]: number } = {
      Jan: 0,
      Feb: 1,
      Mar: 2,
      Apr: 3,
      May: 4,
      Jun: 5,
      Jul: 6,
      Aug: 7,
      Sep: 8,
      Oct: 9,
      Nov: 10,
      Dec: 11,
    };
    return new Date(parseInt(year), monthMap[month], parseInt(day));
  };

  const filteredAndSortedSchedulings = useMemo(() => {
    let result = [...allSchedulings];

    if (searchTerm) {
      result = result.filter((scheduling) =>
        scheduling.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (dateRange.start && dateRange.end) {
      result = result.filter((scheduling) => {
        const schedulingDate = parseDate(scheduling.date);
        return schedulingDate >= dateRange.start! && schedulingDate <= dateRange.end!;
      });
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return parseDate(b.date).getTime() - parseDate(a.date).getTime();
        case 'oldest':
          return parseDate(a.date).getTime() - parseDate(b.date).getTime();
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'status': {
          const statusOrder = { pending: 0, confirmed: 1, completed: 2, cancelled: 3 };
          return statusOrder[a.status] - statusOrder[b.status];
        }
        default:
          return 0;
      }
    });

    return result;
  }, [allSchedulings, searchTerm, dateRange, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedSchedulings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSchedulings = filteredAndSortedSchedulings.slice(startIndex, endIndex);

  const handleDelete = (id: string) => {
    setAllSchedulings(allSchedulings.filter((scheduling) => scheduling.id !== id));
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setDateRange({ start: null, end: null });
    setSortBy('oldest');
    setCurrentPage(1);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  return (
    <Layout>
      <div className="page-container">
        <h1 className="page-title">Agendamentos</h1>

        <div className="scheduling__filters">
          <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Buscar por nome" />

          <SortDropdown
            options={sortOptions}
            value={sortBy}
            onChange={handleSortChange}
            placeholder="Ordenar por"
          />

          <DateRangePicker
            value={dateRange}
            onChange={setDateRange}
            placeholder="Selecione um período"
          />

          <button className="filter-reset-button" onClick={handleResetFilters}>
            <RefreshIcon size={14} color="#ea0234" />
            Resetar Filtros
          </button>
        </div>

        <SchedulingTable schedulings={currentSchedulings} onDelete={handleDelete} />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredAndSortedSchedulings.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </Layout>
  );
}
