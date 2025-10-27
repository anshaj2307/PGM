'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import { Textarea } from './textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Switch } from './switch';
import { Checkbox } from './checkbox';
import { RadioGroup, RadioGroupItem } from './radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';
import { Badge } from './badge';
import { Calendar, Upload, Save, X, Plus, Trash2 } from 'lucide-react';

// Form validation schemas
export const propertySchema = z.object({
  name: z.string().min(1, 'Property name is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  totalRooms: z.number().min(1, 'Total rooms must be at least 1'),
  totalBeds: z.number().min(1, 'Total beds must be at least 1'),
  amenities: z.array(z.string()).optional(),
  active: z.boolean().default(true)
});

export const tenantSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  propertyId: z.string().min(1, 'Property selection is required'),
  roomId: z.string().min(1, 'Room selection is required'),
  bedId: z.string().min(1, 'Bed selection is required'),
  emergencyContact: z.string().min(10, 'Emergency contact must be at least 10 digits'),
  address: z.string().min(1, 'Address is required'),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const invoiceSchema = z.object({
  tenantId: z.string().min(1, 'Tenant selection is required'),
  month: z.string().min(1, 'Month is required'),
  amount: z.number().min(1, 'Amount must be greater than 0'),
  dueDate: z.string().min(1, 'Due date is required'),
  description: z.string().optional()
});

// Property Form Component
export function PropertyForm({ onSubmit, initialData, isEditing = false }: {
  onSubmit: (data: any) => void;
  initialData?: any;
  isEditing?: boolean;
}) {
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(propertySchema),
    defaultValues: initialData || {
      name: '',
      address: '',
      city: '',
      totalRooms: 1,
      totalBeds: 1,
      amenities: [],
      active: true
    }
  });

  const [amenities, setAmenities] = useState(initialData?.amenities || []);
  const [newAmenity, setNewAmenity] = useState('');

  const addAmenity = () => {
    if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
      const updated = [...amenities, newAmenity.trim()];
      setAmenities(updated);
      setValue('amenities', updated);
      setNewAmenity('');
    }
  };

  const removeAmenity = (amenity: string) => {
    const updated = amenities.filter((a: string) => a !== amenity);
    setAmenities(updated);
    setValue('amenities', updated);
  };

  return (
    <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
        <CardTitle className="flex items-center text-lg font-bold text-gray-900">
          <div className="p-2 bg-blue-500 rounded-lg mr-3">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          {isEditing ? 'Edit Property' : 'Add New Property'}
        </CardTitle>
        <CardDescription className="text-sm text-gray-600 font-semibold">
          {isEditing ? 'Update property information' : 'Create a new property listing'}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" className="text-gray-700 font-semibold">Property Name</Label>
              <Input
                id="name"
                {...register('name')}
                className="bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Enter property name"
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{typeof errors.name.message === 'string' ? errors.name.message : 'Invalid input'}</p>}
            </div>

            <div>
              <Label htmlFor="city" className="text-gray-700 font-semibold">City</Label>
              <Input
                id="city"
                {...register('city')}
                className="bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Enter city"
              />
              {errors.city && <p className="text-red-600 text-sm mt-1">{typeof errors.city.message === 'string' ? errors.city.message : 'Invalid input'}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="address" className="text-gray-700 font-semibold">Address</Label>
            <Textarea
              id="address"
              {...register('address')}
              className="bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
              placeholder="Enter full address"
              rows={3}
            />
            {errors.address && <p className="text-red-600 text-sm mt-1">{typeof errors.address.message === 'string' ? errors.address.message : 'Invalid input'}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="totalRooms" className="text-gray-700 font-semibold">Total Rooms</Label>
              <Input
                id="totalRooms"
                type="number"
                {...register('totalRooms', { valueAsNumber: true })}
                className="bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Number of rooms"
              />
              {errors.totalRooms && <p className="text-red-600 text-sm mt-1">{typeof errors.totalRooms.message === 'string' ? errors.totalRooms.message : 'Invalid input'}</p>}
            </div>

            <div>
              <Label htmlFor="totalBeds" className="text-gray-700 font-semibold">Total Beds</Label>
              <Input
                id="totalBeds"
                type="number"
                {...register('totalBeds', { valueAsNumber: true })}
                className="bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Number of beds"
              />
              {errors.totalBeds && <p className="text-red-600 text-sm mt-1">{typeof errors.totalBeds.message === 'string' ? errors.totalBeds.message : 'Invalid input'}</p>}
            </div>
          </div>

          <div>
            <Label className="text-gray-700 font-semibold">Amenities</Label>
            <div className="flex gap-2 mb-3">
              <Input
                value={newAmenity}
                onChange={(e) => setNewAmenity(e.target.value)}
                placeholder="Add amenity"
                className="bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
              />
              <Button type="button" onClick={addAmenity} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {amenities.map((amenity: string, index: number) => (
                <Badge key={index} className="bg-blue-100 text-blue-800 border-blue-200">
                  {amenity}
                  <button
                    type="button"
                    onClick={() => removeAmenity(amenity)}
                    className="ml-2 hover:text-blue-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="active"
              checked={watch('active')}
              onCheckedChange={(checked) => setValue('active', checked)}
            />
            <Label htmlFor="active" className="text-gray-700 font-semibold">Active Property</Label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Save className="mr-2 h-4 w-4" />
              {isEditing ? 'Update Property' : 'Create Property'}
            </Button>
            <Button type="button" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

// Tenant Form Component
export function TenantForm({ onSubmit, initialData, isEditing = false, properties = [] }: {
  onSubmit: (data: any) => void;
  initialData?: any;
  isEditing?: boolean;
  properties?: Array<{ id: string; name: string; rooms?: Array<{ id: string; name: string; beds?: Array<{ id: string; name: string }> }> }>;
}) {
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(tenantSchema),
    defaultValues: initialData || {
      name: '',
      email: '',
      phone: '',
      propertyId: '',
      roomId: '',
      bedId: '',
      emergencyContact: '',
      address: '',
      username: '',
      password: ''
    }
  });

  const selectedProperty = watch('propertyId');
  const selectedRoom = watch('roomId');

  return (
    <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
        <CardTitle className="flex items-center text-lg font-bold text-gray-900">
          <div className="p-2 bg-green-500 rounded-lg mr-3">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          {isEditing ? 'Edit Tenant' : 'Add New Tenant'}
        </CardTitle>
        <CardDescription className="text-sm text-gray-600 font-semibold">
          {isEditing ? 'Update tenant information' : 'Register a new tenant'}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" className="text-gray-700 font-semibold">Full Name</Label>
              <Input
                id="name"
                {...register('name')}
                className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Enter full name"
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{typeof errors.name.message === 'string' ? errors.name.message : 'Invalid input'}</p>}
            </div>

            <div>
              <Label htmlFor="email" className="text-gray-700 font-semibold">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Enter email address"
              />
              {errors.email && <p className="text-red-600 text-sm mt-1">{typeof errors.email.message === 'string' ? errors.email.message : 'Invalid input'}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="phone" className="text-gray-700 font-semibold">Phone Number</Label>
              <Input
                id="phone"
                {...register('phone')}
                className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Enter phone number"
              />
              {errors.phone && <p className="text-red-600 text-sm mt-1">{typeof errors.phone.message === 'string' ? errors.phone.message : 'Invalid input'}</p>}
            </div>

            <div>
              <Label htmlFor="emergencyContact" className="text-gray-700 font-semibold">Emergency Contact</Label>
              <Input
                id="emergencyContact"
                {...register('emergencyContact')}
                className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Emergency contact number"
              />
              {errors.emergencyContact && <p className="text-red-600 text-sm mt-1">{typeof errors.emergencyContact.message === 'string' ? errors.emergencyContact.message : 'Invalid input'}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="propertyId" className="text-gray-700 font-semibold">Property</Label>
            <Select onValueChange={(value) => setValue('propertyId', value)}>
              <SelectTrigger className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300">
                <SelectValue placeholder="Select property" />
              </SelectTrigger>
              <SelectContent>
                {properties.map((property) => (
                  <SelectItem key={property.id} value={property.id}>
                    {property.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.propertyId && <p className="text-red-600 text-sm mt-1">{typeof errors.propertyId.message === 'string' ? errors.propertyId.message : 'Invalid input'}</p>}
          </div>

          {selectedProperty && (
            <div>
              <Label htmlFor="roomId" className="text-gray-700 font-semibold">Room</Label>
              <Select onValueChange={(value) => setValue('roomId', value)}>
                <SelectTrigger className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300">
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent>
                  {properties.find(p => p.id === selectedProperty)?.rooms?.map((room) => (
                    <SelectItem key={room.id} value={room.id}>
                      <div className="flex flex-col">
                        <span className="font-semibold">{room.name}</span>
                        <span className="text-sm text-gray-500">
                          Room {room.name} • Capacity: {room.beds?.length || 0} • Occupied: 0/{room.beds?.length || 0}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.roomId && <p className="text-red-600 text-sm mt-1">{typeof errors.roomId.message === 'string' ? errors.roomId.message : 'Invalid input'}</p>}
            </div>
          )}

          {selectedRoom && (
            <div>
              <Label htmlFor="bedId" className="text-gray-700 font-semibold">Bed</Label>
              <Select onValueChange={(value) => setValue('bedId', value)}>
                <SelectTrigger className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300">
                  <SelectValue placeholder="Select bed" />
                </SelectTrigger>
                <SelectContent>
                  {properties.find(p => p.id === selectedProperty)?.rooms?.find(r => r.id === selectedRoom)?.beds?.map((bed) => (
                    <SelectItem 
                      key={bed.id} 
                      value={bed.id}
                      disabled={false}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-semibold">
                          {bed.name}
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">
                          Available
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.bedId && <p className="text-red-600 text-sm mt-1">{typeof errors.bedId.message === 'string' ? errors.bedId.message : 'Invalid input'}</p>}
            </div>
          )}

          {/* Room Details Section */}
          {selectedRoom && (
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 border border-blue-200">
              <h4 className="text-sm font-bold text-gray-900 mb-3">Room Details</h4>
              {(() => {
                const selectedRoomData = properties.find(p => p.id === selectedProperty)?.rooms?.find(r => r.id === selectedRoom);
                if (!selectedRoomData) return null;
                
                return (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 font-medium">Room Number:</span>
                      <span className="ml-2 font-bold text-gray-900">{selectedRoomData.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium">Capacity:</span>
                      <span className="ml-2 font-bold text-gray-900">{selectedRoomData.beds?.length || 0} tenants</span>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium">Currently Occupied:</span>
                      <span className="ml-2 font-bold text-gray-900">0 tenants</span>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium">Available Beds:</span>
                      <span className="ml-2 font-bold text-green-600">
                        {selectedRoomData.beds?.length || 0} beds
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          <div>
            <Label htmlFor="address" className="text-gray-700 font-semibold">Address</Label>
            <Textarea
              id="address"
              {...register('address')}
              className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
              placeholder="Enter permanent address"
              rows={3}
            />
            {errors.address && <p className="text-red-600 text-sm mt-1">{typeof errors.address.message === 'string' ? errors.address.message : 'Invalid input'}</p>}
          </div>

          {/* Allocation Summary */}
          {selectedRoom && selectedProperty && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
              <h4 className="text-sm font-bold text-gray-900 mb-3">Allocation Summary</h4>
              {(() => {
                const selectedPropertyData = properties.find(p => p.id === selectedProperty);
                const selectedRoomData = selectedPropertyData?.rooms?.find(r => r.id === selectedRoom);
                if (!selectedPropertyData || !selectedRoomData) return null;
                
                return (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">Property:</span>
                      <span className="font-bold text-gray-900">{selectedPropertyData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">Room:</span>
                      <span className="font-bold text-gray-900">Room {selectedRoomData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">Room Capacity:</span>
                      <span className="font-bold text-gray-900">{selectedRoomData.beds?.length || 0} tenants</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">Current Occupancy:</span>
                      <span className="font-bold text-gray-900">0/{selectedRoomData.beds?.length || 0}</span>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Login Credentials Section */}
          <div className="border-t pt-6 mt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Login Credentials</h3>
            <p className="text-sm text-gray-600 mb-4 font-medium">
              Set username and password for tenant to access their account
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="username" className="text-gray-700 font-semibold">Username</Label>
                <Input
                  id="username"
                  {...register('username')}
                  className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                  placeholder="Enter username for tenant"
                />
                {errors.username && <p className="text-red-600 text-sm mt-1">{typeof errors.username.message === 'string' ? errors.username.message : 'Invalid input'}</p>}
              </div>

              <div>
                <Label htmlFor="password" className="text-gray-700 font-semibold">Password</Label>
                <Input
                  id="password"
                  type="password"
                  {...register('password')}
                  className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                  placeholder="Enter password for tenant"
                />
                {errors.password && <p className="text-red-600 text-sm mt-1">{typeof errors.password.message === 'string' ? errors.password.message : 'Invalid input'}</p>}
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Save className="mr-2 h-4 w-4" />
              {isEditing ? 'Update Tenant' : 'Create Tenant'}
            </Button>
            <Button type="button" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

// Invoice Form Component
export function InvoiceForm({ onSubmit, initialData, isEditing = false, tenants = [] }: {
  onSubmit: (data: any) => void;
  initialData?: any;
  isEditing?: boolean;
  tenants?: Array<{ id: string; name: string; email: string }>;
}) {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    resolver: zodResolver(invoiceSchema),
    defaultValues: initialData || {
      tenantId: '',
      month: '',
      amount: 0,
      dueDate: '',
      description: ''
    }
  });

  return (
    <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
        <CardTitle className="flex items-center text-lg font-bold text-gray-900">
          <div className="p-2 bg-purple-500 rounded-lg mr-3">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          {isEditing ? 'Edit Invoice' : 'Create New Invoice'}
        </CardTitle>
        <CardDescription className="text-sm text-gray-600 font-semibold">
          {isEditing ? 'Update invoice details' : 'Generate a new invoice for tenant'}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="tenantId" className="text-gray-700 font-semibold">Tenant</Label>
            <Select onValueChange={(value) => setValue('tenantId', value)}>
              <SelectTrigger className="bg-gradient-to-r from-gray-50 to-purple-50 border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-xl font-medium transition-all duration-300">
                <SelectValue placeholder="Select tenant" />
              </SelectTrigger>
              <SelectContent>
                {tenants.map((tenant) => (
                  <SelectItem key={tenant.id} value={tenant.id}>
                    {tenant.name} ({tenant.email})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.tenantId && <p className="text-red-600 text-sm mt-1">{typeof errors.tenantId.message === 'string' ? errors.tenantId.message : 'Invalid input'}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="month" className="text-gray-700 font-semibold">Month</Label>
              <Input
                id="month"
                type="month"
                {...register('month')}
                className="bg-gradient-to-r from-gray-50 to-purple-50 border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-xl font-medium transition-all duration-300"
              />
              {errors.month && <p className="text-red-600 text-sm mt-1">{typeof errors.month.message === 'string' ? errors.month.message : 'Invalid input'}</p>}
            </div>

            <div>
              <Label htmlFor="amount" className="text-gray-700 font-semibold">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                {...register('amount', { valueAsNumber: true })}
                className="bg-gradient-to-r from-gray-50 to-purple-50 border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-xl font-medium transition-all duration-300"
                placeholder="Enter amount"
              />
              {errors.amount && <p className="text-red-600 text-sm mt-1">{typeof errors.amount.message === 'string' ? errors.amount.message : 'Invalid input'}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="dueDate" className="text-gray-700 font-semibold">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              {...register('dueDate')}
              className="bg-gradient-to-r from-gray-50 to-purple-50 border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-xl font-medium transition-all duration-300"
            />
            {errors.dueDate && <p className="text-red-600 text-sm mt-1">{typeof errors.dueDate.message === 'string' ? errors.dueDate.message : 'Invalid input'}</p>}
          </div>

          <div>
            <Label htmlFor="description" className="text-gray-700 font-semibold">Description (Optional)</Label>
            <Textarea
              id="description"
              {...register('description')}
              className="bg-gradient-to-r from-gray-50 to-purple-50 border-2 border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-xl font-medium transition-all duration-300"
              placeholder="Additional notes or description"
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Save className="mr-2 h-4 w-4" />
              {isEditing ? 'Update Invoice' : 'Create Invoice'}
            </Button>
            <Button type="button" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
