import { create } from 'zustand';
import { Invoice, Payment } from '@/lib/types';

interface BillingState {
  invoices: Invoice[];
  payments: Payment[];
  selectedInvoice: Invoice | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    status: string;
    dateRange: string;
    tenant: string;
  };
  setInvoices: (invoices: Invoice[]) => void;
  setPayments: (payments: Payment[]) => void;
  setSelectedInvoice: (invoice: Invoice | null) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  addPayment: (payment: Payment) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilters: (filters: Partial<BillingState['filters']>) => void;
  getFilteredInvoices: () => Invoice[];
  getTotalRevenue: () => number;
  getOutstandingDues: () => number;
}

export const useBillingStore = create<BillingState>((set, get) => ({
  invoices: [],
  payments: [],
  selectedInvoice: null,
  isLoading: false,
  error: null,
  filters: {
    status: 'ALL',
    dateRange: 'ALL',
    tenant: 'ALL',
  },
  
  setInvoices: (invoices) => set({ invoices }),
  
  setPayments: (payments) => set({ payments }),
  
  setSelectedInvoice: (invoice) => set({ selectedInvoice: invoice }),
  
  addInvoice: (invoice) => set((state) => ({
    invoices: [...state.invoices, invoice]
  })),
  
  updateInvoice: (id, updates) => set((state) => ({
    invoices: state.invoices.map(invoice =>
      invoice.id === id ? { ...invoice, ...updates } : invoice
    ),
    selectedInvoice: state.selectedInvoice?.id === id 
      ? { ...state.selectedInvoice, ...updates }
      : state.selectedInvoice
  })),
  
  addPayment: (payment) => set((state) => ({
    payments: [...state.payments, payment]
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  
  getFilteredInvoices: () => {
    const { invoices, filters } = get();
    return invoices.filter(invoice => {
      const matchesStatus = filters.status === 'ALL' || invoice.status === filters.status;
      const matchesTenant = filters.tenant === 'ALL' || invoice.tenantId === filters.tenant;
      
      return matchesStatus && matchesTenant;
    });
  },
  
  getTotalRevenue: () => {
    const { invoices } = get();
    return invoices
      .filter(invoice => invoice.status === 'PAID')
      .reduce((total, invoice) => total + invoice.amount, 0);
  },
  
  getOutstandingDues: () => {
    const { invoices } = get();
    return invoices
      .filter(invoice => invoice.status === 'DUE' || invoice.status === 'PARTIAL')
      .reduce((total, invoice) => total + invoice.amount, 0);
  },
}));
