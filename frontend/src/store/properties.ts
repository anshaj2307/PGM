import { create } from 'zustand';
import { Property } from '@/lib/types';

interface PropertiesState {
  properties: Property[];
  selectedProperty: Property | null;
  isLoading: boolean;
  error: string | null;
  setProperties: (properties: Property[]) => void;
  setSelectedProperty: (property: Property | null) => void;
  addProperty: (property: Property) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const usePropertiesStore = create<PropertiesState>((set, get) => ({
  properties: [],
  selectedProperty: null,
  isLoading: false,
  error: null,
  
  setProperties: (properties) => set({ properties }),
  
  setSelectedProperty: (property) => set({ selectedProperty: property }),
  
  addProperty: (property) => set((state) => ({
    properties: [...state.properties, property]
  })),
  
  updateProperty: (id, updates) => set((state) => ({
    properties: state.properties.map(property =>
      property.id === id ? { ...property, ...updates } : property
    ),
    selectedProperty: state.selectedProperty?.id === id 
      ? { ...state.selectedProperty, ...updates }
      : state.selectedProperty
  })),
  
  deleteProperty: (id) => set((state) => ({
    properties: state.properties.filter(property => property.id !== id),
    selectedProperty: state.selectedProperty?.id === id ? null : state.selectedProperty
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
}));
