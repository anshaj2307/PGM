import { create } from 'zustand';
import { ElectricitySettings, ElectricityBill } from '@/lib/types';

interface ElectricityState {
  // Settings
  settings: ElectricitySettings | null;
  setSettings: (settings: ElectricitySettings) => void;
  updateSettings: (updates: Partial<ElectricitySettings>) => void;

  // Bills
  bills: ElectricityBill[];
  setBills: (bills: ElectricityBill[]) => void;
  addBill: (bill: ElectricityBill) => void;
  updateBill: (id: string, updates: Partial<ElectricityBill>) => void;
  deleteBill: (id: string) => void;

  // Statistics
  getTotalBills: () => number;
  getPendingBills: () => number;
  getApprovedBills: () => number;
  getRejectedBills: () => number;
  getTotalAmount: () => number;
  getAverageBill: () => number;

  // Actions
  approveBill: (id: string) => void;
  rejectBill: (id: string) => void;
  submitBill: (bill: Omit<ElectricityBill, 'id' | 'submittedAt' | 'status'>) => void;
}

export const useElectricityStore = create<ElectricityState>((set, get) => ({
  // Settings
  settings: null,
  setSettings: (settings) => set({ settings }),
  updateSettings: (updates) => set((state) => ({
    settings: state.settings ? { ...state.settings, ...updates } : null
  })),

  // Bills
  bills: [],
  setBills: (bills) => set({ bills }),
  addBill: (bill) => set((state) => ({ bills: [...state.bills, bill] })),
  updateBill: (id, updates) => set((state) => ({
    bills: state.bills.map(bill => 
      bill.id === id ? { ...bill, ...updates } : bill
    )
  })),
  deleteBill: (id) => set((state) => ({
    bills: state.bills.filter(bill => bill.id !== id)
  })),

  // Statistics
  getTotalBills: () => get().bills.length,
  getPendingBills: () => get().bills.filter(bill => bill.status === 'PENDING').length,
  getApprovedBills: () => get().bills.filter(bill => bill.status === 'APPROVED').length,
  getRejectedBills: () => get().bills.filter(bill => bill.status === 'REJECTED').length,
  getTotalAmount: () => get().bills.reduce((sum, bill) => sum + bill.amount, 0),
  getAverageBill: () => {
    const bills = get().bills;
    return bills.length > 0 ? get().getTotalAmount() / bills.length : 0;
  },

  // Actions
  approveBill: (id) => set((state) => ({
    bills: state.bills.map(bill => 
      bill.id === id 
        ? { 
            ...bill, 
            status: 'APPROVED' as const, 
            approvedAt: new Date().toISOString() 
          } 
        : bill
    )
  })),

  rejectBill: (id) => set((state) => ({
    bills: state.bills.map(bill => 
      bill.id === id 
        ? { 
            ...bill, 
            status: 'REJECTED' as const 
          } 
        : bill
    )
  })),

  submitBill: (billData) => {
    const newBill: ElectricityBill = {
      ...billData,
      id: `bill-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: 'PENDING'
    };
    set((state) => ({ bills: [...state.bills, newBill] }));
  }
}));

