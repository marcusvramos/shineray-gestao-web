import { useState, useMemo } from 'react';
import Layout from '@/components/Layout';
import DateRangePicker from '@/components/DateRangePicker';
import Pagination from '@/components/Pagination';
import SearchInput from '@/components/SearchInput';
import SortDropdown, { type SortOption } from '@/components/SortDropdown';
import { RefreshIcon } from '@/components/icons';
import ReviewCard from './components/ReviewCard';
import { mockReviews } from './mockData';
import './Reviews.css';

const sortOptions: SortOption[] = [
  { value: 'best', label: 'Melhores Avaliações' },
  { value: 'worst', label: 'Piores Avaliações' },
  { value: 'recent', label: 'Mais recentes' },
  { value: 'oldest', label: 'Mais antigos' },
  { value: 'name-asc', label: 'Nome: A - Z' },
  { value: 'name-desc', label: 'Nome: Z - A' },
];

export default function Reviews() {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });
  const [sortBy, setSortBy] = useState('oldest');
  const [allReviews, setAllReviews] = useState(mockReviews);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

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

  const filteredAndSortedReviews = useMemo(() => {
    let result = [...allReviews];

    if (searchTerm) {
      result = result.filter((review) =>
        review.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (dateRange.start && dateRange.end) {
      result = result.filter((review) => {
        const reviewDate = parseDate(review.date);
        return reviewDate >= dateRange.start! && reviewDate <= dateRange.end!;
      });
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'best':
          return b.rating - a.rating;
        case 'worst':
          return a.rating - b.rating;
        case 'recent':
          return parseDate(b.date).getTime() - parseDate(a.date).getTime();
        case 'oldest':
          return parseDate(a.date).getTime() - parseDate(b.date).getTime();
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    return result;
  }, [allReviews, searchTerm, dateRange, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedReviews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentReviews = filteredAndSortedReviews.slice(startIndex, endIndex);

  const handleDelete = (id: string) => {
    setAllReviews(allReviews.filter((review) => review.id !== id));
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
        <h1 className="page-title">Avaliações</h1>

        <div className="reviews__filters">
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

        <div className="reviews__list">
          {currentReviews.map((review) => (
            <ReviewCard key={review.id} review={review} onDelete={handleDelete} />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredAndSortedReviews.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </Layout>
  );
}
