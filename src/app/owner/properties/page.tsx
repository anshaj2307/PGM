'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { RequireRole } from '@/components/common/RBAC';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PropertyForm } from '@/components/ui/forms';
import { DataTable, Column, StatusBadge } from '@/components/ui/data-table';
import { 
  Building, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye,
  Users,
  Bed,
  Home
} from 'lucide-react';
import { usePropertiesStore } from '@/store/properties';
import { useUIStore } from '@/store/ui';

// Mock data for properties
const mockProperties = [
  {
    id: '1',
    ownerId: 'owner-1',
    name: 'Sunshine PG',
    address: '123 Main Street, Koramangala',
    city: 'Bangalore',
    totalRooms: 10,
    totalBeds: 20,
    amenities: ['WiFi', 'AC', 'Parking', 'Security'],
    active: true,
    rooms: [
      { 
        id: 'r1', 
        propertyId: '1',
        name: 'Room 101',
        roomNumber: '101', 
        capacity: 2, 
        occupied: 1, 
        beds: [
          { id: 'b1', roomId: 'r1', name: 'Bed A', occupied: true },
          { id: 'b2', roomId: 'r1', name: 'Bed B', occupied: false }
        ]
      },
      { 
        id: 'r2', 
        propertyId: '1',
        name: 'Room 102',
        roomNumber: '102', 
        capacity: 2, 
        occupied: 0, 
        beds: [
          { id: 'b3', roomId: 'r2', name: 'Bed A', occupied: false },
          { id: 'b4', roomId: 'r2', name: 'Bed B', occupied: false }
        ]
      },
      { 
        id: 'r3', 
        propertyId: '1',
        name: 'Room 103',
        roomNumber: '103', 
        capacity: 3, 
        occupied: 2, 
        beds: [
          { id: 'b5', roomId: 'r3', name: 'Bed A', occupied: true },
          { id: 'b6', roomId: 'r3', name: 'Bed B', occupied: true },
          { id: 'b7', roomId: 'r3', name: 'Bed C', occupied: false }
        ]
      },
      { 
        id: 'r4', 
        propertyId: '1',
        name: 'Room 104',
        roomNumber: '104', 
        capacity: 2, 
        occupied: 2, 
        beds: [
          { id: 'b8', roomId: 'r4', name: 'Bed A', occupied: true },
          { id: 'b9', roomId: 'r4', name: 'Bed B', occupied: true }
        ]
      },
      { 
        id: 'r5', 
        propertyId: '1',
        name: 'Room 105',
        roomNumber: '105', 
        capacity: 1, 
        occupied: 1, 
        beds: [
          { id: 'b10', roomId: 'r5', name: 'Single Bed', occupied: true }
        ]
      },
    ]
  },
  {
    id: '2',
    ownerId: 'owner-1',
    name: 'Green Valley PG',
    address: '456 Park Avenue, Indiranagar',
    city: 'Bangalore',
    totalRooms: 8,
    totalBeds: 16,
    amenities: ['WiFi', 'AC', 'CCTV'],
    active: true,
    rooms: [
      { 
        id: 'r6', 
        propertyId: '2',
        name: 'Room 201',
        roomNumber: '201', 
        capacity: 2, 
        occupied: 1, 
        beds: [
          { id: 'b11', roomId: 'r6', name: 'Bed A', occupied: true },
          { id: 'b12', roomId: 'r6', name: 'Bed B', occupied: false }
        ]
      },
      { 
        id: 'r7', 
        propertyId: '2',
        name: 'Room 202',
        roomNumber: '202', 
        capacity: 1, 
        occupied: 0, 
        beds: [
          { id: 'b13', roomId: 'r7', name: 'Single Bed', occupied: false }
        ]
      },
      { 
        id: 'r8', 
        propertyId: '2',
        name: 'Room 203',
        roomNumber: '203', 
        capacity: 2, 
        occupied: 2, 
        beds: [
          { id: 'b14', roomId: 'r8', name: 'Bed A', occupied: true },
          { id: 'b15', roomId: 'r8', name: 'Bed B', occupied: true }
        ]
      },
    ]
  },
  {
    id: '3',
    ownerId: 'owner-1',
    name: 'Royal Gardens',
    address: '789 Garden Road, Whitefield',
    city: 'Bangalore',
    totalRooms: 12,
    totalBeds: 24,
    amenities: ['WiFi', 'AC', 'Parking', 'Security', 'Gym'],
    active: false,
    rooms: [
      { 
        id: 'r9', 
        propertyId: '3',
        name: 'Room 301',
        roomNumber: '301', 
        capacity: 2, 
        occupied: 0, 
        beds: [
          { id: 'b16', roomId: 'r9', name: 'Bed A', occupied: false },
          { id: 'b17', roomId: 'r9', name: 'Bed B', occupied: false }
        ]
      },
      { 
        id: 'r10', 
        propertyId: '3',
        name: 'Room 302',
        roomNumber: '302', 
        capacity: 2, 
        occupied: 1, 
        beds: [
          { id: 'b18', roomId: 'r10', name: 'Bed A', occupied: true },
          { id: 'b19', roomId: 'r10', name: 'Bed B', occupied: false }
        ]
      },
    ]
  },
];

export default function PropertiesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState<any>(null);
  const { properties, setProperties, deleteProperty } = usePropertiesStore();
  const { addNotification } = useUIStore();

  // Initialize with mock data if empty
  React.useEffect(() => {
    if (properties.length === 0) {
      setProperties(mockProperties);
    }
  }, [properties.length, setProperties]);

  const handlePropertySubmit = (data: any) => {
    if (editingProperty) {
      // Update existing property
      const updatedProperties = properties.map(p => 
        p.id === editingProperty.id ? { ...p, ...data } : p
      );
      setProperties(updatedProperties);
      addNotification({
        type: 'success',
        title: 'Property Updated',
        message: `${data.name} has been updated successfully.`,
        read: false,
      });
    } else {
      // Add new property
      const newProperty = {
        ...data,
        id: Date.now().toString(),
        ownerId: 'owner-1',
      };
      setProperties([...properties, newProperty]);
      addNotification({
        type: 'success',
        title: 'Property Added',
        message: `${data.name} has been added successfully.`,
        read: false,
      });
    }
    setShowForm(false);
    setEditingProperty(null);
  };

  const handleEditProperty = (property: any) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  const handleDeleteProperty = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    if (property) {
      deleteProperty(propertyId);
      addNotification({
        type: 'success',
        title: 'Property Deleted',
        message: `${property.name} has been deleted.`,
        read: false,
      });
    }
  };

  const handleViewProperty = (property: any) => {
    addNotification({
      type: 'info',
      title: 'View Property',
      message: `Viewing details for ${property.name}...`,
      read: false,
    });
  };

  // Table columns
  const columns: Column<typeof properties[0]>[] = [
    { key: 'name', label: 'Property Name', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'city', label: 'City', sortable: true },
    { key: 'totalRooms', label: 'Rooms', sortable: true },
    { key: 'totalBeds', label: 'Beds', sortable: true },
    { 
      key: 'active', 
      label: 'Status', 
      sortable: true,
      render: (value: boolean) => <StatusBadge status={value ? 'Active' : 'Inactive'} />
    },
  ];

  return (
    <RequireRole role="OWNER">
      <MainLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
              <p className="text-gray-700 font-semibold">Manage your PG properties</p>
            </div>
            <Button 
              onClick={() => {
                setEditingProperty(null);
                setShowForm(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Property
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-blue-800">Total Properties</CardTitle>
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Building className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900">{properties.length}</div>
                <p className="text-sm text-blue-700 font-semibold">Properties managed</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-green-800">Active Properties</CardTitle>
                <div className="p-2 bg-green-500 rounded-lg">
                  <Home className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-900">
                  {properties.filter(p => p.active).length}
                </div>
                <p className="text-sm text-green-700 font-semibold">Currently active</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-purple-800">Total Rooms</CardTitle>
                <div className="p-2 bg-purple-500 rounded-lg">
                  <Bed className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-900">
                  {properties.reduce((sum, p) => sum + p.totalRooms, 0)}
                </div>
                <p className="text-sm text-purple-700 font-semibold">Rooms available</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-orange-800">Total Beds</CardTitle>
                <div className="p-2 bg-orange-500 rounded-lg">
                  <Users className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-900">
                  {properties.reduce((sum, p) => sum + p.totalBeds, 0)}
                </div>
                <p className="text-sm text-orange-700 font-semibold">Beds available</p>
              </CardContent>
            </Card>
          </div>

          {/* Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <PropertyForm
                  onSubmit={handlePropertySubmit}
                  initialData={editingProperty}
                  isEditing={!!editingProperty}
                />
                <div className="p-4 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setShowForm(false);
                      setEditingProperty(null);
                    }}
                    className="w-full"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Properties Table */}
          <DataTable
            data={properties}
            columns={columns}
            onRowClick={handleViewProperty}
            actions={(row) => (
              <>
                <button 
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center"
                  onClick={() => handleEditProperty(row)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </button>
                <button 
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center"
                  onClick={() => handleViewProperty(row)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </button>
                <button 
                  className="w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100 flex items-center"
                  onClick={() => handleDeleteProperty(row.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>
              </>
            )}
          />

          {/* Room Details for Each Property */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Room Occupancy Details</h2>
            {properties.map((property) => (
              <Card key={property.id} className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                  <CardTitle className="text-lg font-bold text-gray-900">{property.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-600 font-medium">
                    {property.address} • {property.city}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  {property.rooms && property.rooms.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {property.rooms.map((room) => (
                        <div key={room.id} className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-bold text-gray-900">Room {room.roomNumber}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              room.occupied === room.capacity 
                                ? "bg-red-100 text-red-600" 
                                : room.occupied > 0 
                                  ? "bg-yellow-100 text-yellow-600"
                                  : "bg-green-100 text-green-600"
                            }`}>
                              {room.occupied === room.capacity ? "Full" : room.occupied > 0 ? "Partial" : "Empty"}
                            </span>
                          </div>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Capacity:</span>
                              <span className="font-semibold">{room.capacity} tenants</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Occupied:</span>
                              <span className="font-semibold">{room.occupied} tenants</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Available:</span>
                              <span className="font-semibold text-green-600">{room.capacity - room.occupied} beds</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  room.occupied === room.capacity 
                                    ? "bg-red-500" 
                                    : room.occupied > 0 
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                                }`}
                                style={{ width: `${(room.occupied / room.capacity) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium">No room details available</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </MainLayout>
    </RequireRole>
  );
}