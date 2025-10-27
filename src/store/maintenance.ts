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
  notifications: {
    [ticketId: string]: {
      lastSent: string;
      count: number;
      acknowledged: boolean;
    };
  };
  setTickets: (tickets: MaintenanceTicket[]) => void;
  setSelectedTicket: (ticket: MaintenanceTicket | null) => void;
  addTicket: (ticket: MaintenanceTicket) => void;
  updateTicket: (id: string, updates: Partial<MaintenanceTicket>) => void;
  updateTicketStatus: (id: string, status: string) => void;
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
  acknowledgeNotification: (ticketId: string) => void;
  shouldSendNotification: (ticketId: string) => boolean;
  markNotificationSent: (ticketId: string) => void;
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
  notifications: {},
  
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

  updateTicketStatus: (id, status) => set((state) => ({
    tickets: state.tickets.map(ticket =>
      ticket.id === id 
        ? { 
            ...ticket, 
            status: status as 'OPEN' | 'IN_PROGRESS' | 'RESOLVED',
            updatedAt: new Date().toISOString(),
            resolvedAt: status === 'RESOLVED' ? new Date().toISOString() : ticket.resolvedAt
          } 
        : ticket
    ),
    selectedTicket: state.selectedTicket?.id === id 
      ? { 
          ...state.selectedTicket, 
          status: status as 'OPEN' | 'IN_PROGRESS' | 'RESOLVED',
          updatedAt: new Date().toISOString(),
          resolvedAt: status === 'RESOLVED' ? new Date().toISOString() : state.selectedTicket.resolvedAt
        }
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

  acknowledgeNotification: (ticketId) => set((state) => ({
    notifications: {
      ...state.notifications,
      [ticketId]: {
        ...state.notifications[ticketId],
        acknowledged: true,
      }
    }
  })),

  shouldSendNotification: (ticketId) => {
    const { tickets, notifications } = get();
    const ticket = tickets.find(t => t.id === ticketId);
    
    if (!ticket || ticket.status === 'RESOLVED') return false;
    
    const notification = notifications[ticketId];
    if (!notification || notification.acknowledged) return false;
    
    const now = new Date();
    const lastSent = new Date(notification.lastSent);
    const timeDiff = now.getTime() - lastSent.getTime();
    const hoursDiff = timeDiff / (1000 * 60 * 60);
    
    // Send notification every 2 hours for high priority, 4 hours for medium, 8 hours for low
    const intervalHours = ticket.priority === 'HIGH' ? 2 : ticket.priority === 'MEDIUM' ? 4 : 8;
    
    return hoursDiff >= intervalHours;
  },

  markNotificationSent: (ticketId) => set((state) => ({
    notifications: {
      ...state.notifications,
      [ticketId]: {
        lastSent: new Date().toISOString(),
        count: (state.notifications[ticketId]?.count || 0) + 1,
        acknowledged: false,
      }
    }
  })),
}));
