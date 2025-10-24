import { create } from 'zustand';
import { TenantProfile } from '@/lib/types';

interface TenantsState {
  tenants: TenantProfile[];
  selectedTenant: TenantProfile | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    status: string;
    property: string;
    search: string;
  };
  setTenants: (tenants: TenantProfile[]) => void;
  setSelectedTenant: (tenant: TenantProfile | null) => void;
  addTenant: (tenant: TenantProfile) => void;
  updateTenant: (id: string, updates: Partial<TenantProfile>) => void;
  deleteTenant: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilters: (filters: Partial<TenantsState['filters']>) => void;
  getFilteredTenants: () => TenantProfile[];
}

export const useTenantsStore = create<TenantsState>((set, get) => ({
  tenants: [],
  selectedTenant: null,
  isLoading: false,
  error: null,
  filters: {
    status: 'ALL',
    property: 'ALL',
    search: '',
  },
  
  setTenants: (tenants) => set({ tenants }),
  
  setSelectedTenant: (tenant) => set({ selectedTenant: tenant }),
  
  addTenant: (tenant) => set((state) => ({
    tenants: [...state.tenants, tenant]
  })),
  
  updateTenant: (id, updates) => set((state) => ({
    tenants: state.tenants.map(tenant =>
      tenant.id === id ? { ...tenant, ...updates } : tenant
    ),
    selectedTenant: state.selectedTenant?.id === id 
      ? { ...state.selectedTenant, ...updates }
      : state.selectedTenant
  })),
  
  deleteTenant: (id) => set((state) => ({
    tenants: state.tenants.filter(tenant => tenant.id !== id),
    selectedTenant: state.selectedTenant?.id === id ? null : state.selectedTenant
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  
  getFilteredTenants: () => {
    const { tenants, filters } = get();
    return tenants.filter(tenant => {
      const matchesStatus = filters.status === 'ALL' || tenant.status === filters.status;
      const matchesProperty = filters.property === 'ALL' || tenant.propertyId === filters.property;
      const matchesSearch = filters.search === '' || 
        tenant.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        tenant.email.toLowerCase().includes(filters.search.toLowerCase());
      
      return matchesStatus && matchesProperty && matchesSearch;
    });
  },
}));
