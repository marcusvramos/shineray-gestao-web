export type Scheduling = {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
};

export const mockSchedulings: Scheduling[] = [
  {
    id: '1',
    name: 'João Silva',
    phone: '(67) 99999-9999',
    email: 'joao@email.com',
    service: 'Test Drive',
    date: '15 Jan 2025',
    time: '09:00',
    status: 'pending',
    notes: 'Interessado no modelo XYZ',
  },
  {
    id: '2',
    name: 'Maria Santos',
    phone: '(67) 98888-8888',
    email: 'maria@email.com',
    service: 'Revisão Periódica',
    date: '16 Jan 2025',
    time: '10:30',
    status: 'confirmed',
    notes: 'Primeira revisão, 5000km',
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    phone: '(67) 97777-7777',
    email: 'pedro@email.com',
    service: 'Visita',
    date: '16 Jan 2025',
    time: '14:00',
    status: 'cancelled',
    notes: 'Cancelado pelo cliente',
  },
  {
    id: '4',
    name: 'Ana Costa',
    phone: '(67) 96666-6666',
    email: 'ana@email.com',
    service: 'Assistência Técnica',
    date: '14 Jan 2025',
    time: '11:00',
    status: 'completed',
    notes: 'Problema resolvido',
  },
  {
    id: '5',
    name: 'Carlos Souza',
    phone: '(67) 95555-5555',
    email: 'carlos@email.com',
    service: 'Compra & Venda',
    date: '17 Jan 2025',
    time: '15:30',
    status: 'pending',
    notes: 'Interessado em troca',
  },
];
