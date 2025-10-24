import { create } from 'zustand';
import { MaintenanceTicket } from '@/lib/types';

interface MaintenanceState {
  tickets: MaintenanceTicket[];
  selectedTicket: MaintenanceTicket | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    status: string;
    priority: string;
    tenant: string;
  };
  setTickets: (tickets: MaintenanceTicket[]) => void;
  setSelectedTicket: (ticket: MaintenanceTicket | null) => void;
  addTicket: (ticket: MaintenanceTicket) => void;
  updateTicket: (id: string, updates: Partial<MaintenanceTicket>) => void;
  deleteTicket: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilters: (filters: Partial<MaintenanceState['filters']>) => void;
  getFilteredTickets: () => MaintenanceTicket[];
  getTicketStats: () => {
    open: number;
    inProgress: number;
    resolved: number;
    highPriority: number;
  };
}

export const useMaintenanceStore = create<MaintenanceState>((set, get) => ({
  tickets: [],
  selectedTicket: null,
  isLoading: false,
  error: null,
  filters: {
    status: 'ALL',
    priority: 'ALL',
    tenant: 'ALL',
  },
  
  setTickets: (tickets) => set({ tickets }),
  
  setSelectedTicket: (ticket) => set({ selectedTicket: ticket }),
  
  addTicket: (ticket) => set((state) => ({
    tickets: [...state.tickets, ticket]
  })),
  
  updateTicket: (id, updates) => set((state) => ({
    tickets: state.tickets.map(ticket =>
      ticket.id === id ? { ...ticket, ...updates } : ticket
    ),
    selectedTicket: state.selectedTicket?.id === id 
      ? { ...state.selectedTicket, ...updates }
      : state.selectedTicket
  })),
  
  deleteTicket: (id) => set((state) => ({
    tickets: state.tickets.filter(ticket => ticket.id !== id),
    selectedTicket: state.selectedTicket?.id === id ? null : state.selectedTicket
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  
  getFilteredTickets: () => {
    const { tickets, filters } = get();
    return tickets.filter(ticket => {
      const matchesStatus = filters.status === 'ALL' || ticket.status === filters.status;
      const matchesPriority = filters.priority === 'ALL' || ticket.priority === filters.priority;
      const matchesTenant = filters.tenant === 'ALL' || ticket.tenantId === filters.tenant;
      
      return matchesStatus && matchesPriority && matchesTenant;
    });
  },
  
  getTicketStats: () => {
    const { tickets } = get();
    return {
      open: tickets.filter(ticket => ticket.status === 'OPEN').length,
      inProgress: tickets.filter(ticket => ticket.status === 'IN_PROGRESS').length,
      resolved: tickets.filter(ticket => ticket.status === 'RESOLVED').length,
      highPriority: tickets.filter(ticket => ticket.priority === 'HIGH').length,
    };
  },
}));
