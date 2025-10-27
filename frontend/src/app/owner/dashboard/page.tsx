'use client';

import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { RequireRole } from '@/components/common/RBAC';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChartComponent, BarChartComponent, PieChartComponent } from '@/components/ui/charts';
import { 
  Building, 
  Users, 
  DollarSign, 
  TrendingUp,
  AlertCircle,
  Calendar,
  CreditCard,
  Home,
  Star,
  Sparkles,
  Zap,
  ArrowRight,
  CheckCircle,
  Clock,
  Shield,
  Bell,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { usePropertiesStore } from '@/store/properties';
import { useTenantsStore } from '@/store/tenants';
import { useBillingStore } from '@/store/billing';
import { useMaintenanceStore } from '@/store/maintenance';
import { useUIStore } from '@/store/ui';
import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';
import Link from 'next/link';

// Mock data for owner dashboard
const mockStats = {
  totalProperties: 2,
  totalTenants: 18,
  monthlyRevenue: 270000,
  occupancyRate: 85,
  outstandingDues: 45000,
  maintenanceRequests: 3,
};

const mockRecentActivity = [
  {
    id: '1',
    type: 'PAYMENT',
    description: 'Jane Smith paid February rent',
    amount: 15000,
    date: '2024-02-15',
  },
  {
    id: '2',
    type: 'REQUEST',
    description: 'New maintenance request from Room 101',
    date: '2024-02-14',
  },
  {
    id: '3',
    type: 'TENANT',
    description: 'New tenant Mike Johnson added',
    date: '2024-02-13',
  },
];

const mockUpcomingDues = [
  {
    id: '1',
    tenantName: 'Sarah Wilson',
    property: 'Green Valley PG',
    amount: 12000,
    dueDate: '2024-02-28',
  },
  {
    id: '2',
    tenantName: 'Alex Brown',
    property: 'Sunshine PG',
    amount: 15000,
    dueDate: '2024-02-29',
  },
];

// Chart data
const revenueData = [
  { name: 'Jan', value: 45000, revenue: 45000, expenses: 20000, profit: 25000 },
  { name: 'Feb', value: 52000, revenue: 52000, expenses: 22000, profit: 30000 },
  { name: 'Mar', value: 48000, revenue: 48000, expenses: 18000, profit: 30000 },
  { name: 'Apr', value: 61000, revenue: 61000, expenses: 25000, profit: 36000 },
  { name: 'May', value: 55000, revenue: 55000, expenses: 20000, profit: 35000 },
  { name: 'Jun', value: 67000, revenue: 67000, expenses: 28000, profit: 39000 },
];

const occupancyData = [
  { name: 'Sunshine PG', value: 85 },
  { name: 'Green Valley PG', value: 90 },
  { name: 'Royal Gardens', value: 60 },
  { name: 'City Center PG', value: 75 },
];

export default function OwnerDashboard() {
  const { data: session } = useSession();
  const { properties, setProperties } = usePropertiesStore();
  const { tenants, setTenants } = useTenantsStore();
  const { getTotalRevenue, getOutstandingDues } = useBillingStore();
  const { getTicketStats } = useMaintenanceStore();
  const { addNotification, setModalOpen } = useUIStore();

  // Initialize with mock data if empty
  React.useEffect(() => {
    if (properties.length === 0) {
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
        },
      ];
      setProperties(mockProperties);
    }
  }, [properties.length, setProperties]);

  const handleQuickAction = (action: string) => {
      addNotification({
        type: 'info',
        title: 'Quick Action',
        message: `${action} action triggered!`,
        read: false,
      });
  };

  const handleViewDetails = (type: string, id: string) => {
    addNotification({
      type: 'success',
      title: 'View Details',
      message: `Viewing ${type} details for ID: ${id}`,
      read: false,
    });
  };

  return (
    <RequireRole role="OWNER">
      <MainLayout>
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-purple-200/20 rounded-full blur-xl animate-float-delay"></div>
          <div className="absolute bottom-20 left-1/4 w-28 h-28 bg-green-200/20 rounded-full blur-xl animate-float-delay-2"></div>
          <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-pink-200/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-yellow-200/10 rounded-full blur-2xl animate-pulse"></div>
        </div>

        <motion.div 
          className="space-y-8 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Enhanced Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center space-y-4"
          >
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded-full shadow-lg border border-white/20">
              <Sparkles className="h-5 w-5 text-yellow-500 mr-2 animate-pulse" />
              <span className="text-sm font-bold text-gray-800">Property Management Dashboard</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Owner Dashboard
            </h1>
              <p className="text-xl text-gray-800 max-w-2xl mx-auto font-semibold">
                Welcome back, <span className="font-bold text-blue-800">{session?.user?.name}</span>! 
                Here's what's happening with your properties.
              </p>
          </motion.div>

          {/* Key Metrics */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-blue-800">Total Properties</CardTitle>
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Building className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900">{mockStats.totalProperties}</div>
                <p className="text-sm text-blue-700 font-medium">
                  Active properties
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-green-800">Total Tenants</CardTitle>
                <div className="p-2 bg-green-500 rounded-lg">
                  <Users className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-900">{mockStats.totalTenants}</div>
                <p className="text-sm text-green-700 font-medium">
                  Active tenants
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-purple-800">Monthly Revenue</CardTitle>
                <div className="p-2 bg-purple-500 rounded-lg">
                  <DollarSign className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-900">{formatCurrency(mockStats.monthlyRevenue)}</div>
                <p className="text-sm text-purple-700 font-medium">
                  This month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-orange-800">Occupancy Rate</CardTitle>
                <div className="p-2 bg-orange-500 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-900">{mockStats.occupancyRate}%</div>
                <p className="text-sm text-orange-700 font-medium">
                  Average occupancy
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/owner/properties">
              <Card 
                className="bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl border-0"
                onClick={() => handleQuickAction('Properties Management')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-500 rounded-xl">
                      <Building className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-blue-900 text-lg">Properties</h3>
                      <p className="text-sm text-blue-700 font-medium">Manage properties</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/owner/tenants">
              <Card 
                className="bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl border-0"
                onClick={() => handleQuickAction('Tenants Management')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-green-500 rounded-xl">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-green-900 text-lg">Tenants</h3>
                      <p className="text-sm text-green-700 font-medium">Manage tenants</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/owner/billing">
              <Card 
                className="bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl border-0"
                onClick={() => handleQuickAction('Billing Management')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-purple-500 rounded-xl">
                      <CreditCard className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-purple-900 text-lg">Billing</h3>
                      <p className="text-sm text-purple-700 font-medium">Manage invoices</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/owner/reports">
              <Card 
                className="bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl border-0"
                onClick={() => handleQuickAction('Reports & Analytics')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-orange-500 rounded-xl">
                      <TrendingUp className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-orange-900 text-lg">Reports</h3>
                      <p className="text-sm text-orange-700 font-medium">View analytics</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Recent Activity */}
            <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                <CardTitle className="text-lg font-bold text-gray-900">Recent Activity</CardTitle>
                <CardDescription className="text-sm text-gray-600 font-medium">Latest updates from your properties</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {mockRecentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center shadow-md">
                        {activity.type === 'PAYMENT' && <CreditCard className="h-5 w-5 text-blue-700" />}
                        {activity.type === 'REQUEST' && <AlertCircle className="h-5 w-5 text-orange-700" />}
                        {activity.type === 'TENANT' && <Users className="h-5 w-5 text-green-700" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{activity.description}</p>
                        <p className="text-xs text-gray-600 font-medium">{formatDate(activity.date)}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {activity.amount && (
                          <div className="text-sm font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">
                            {formatCurrency(activity.amount)}
                          </div>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700 font-semibold"
                          onClick={() => handleViewDetails(activity.type, activity.id)}
                        >
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Dues */}
            <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 rounded-t-lg">
                <CardTitle className="text-lg font-bold text-gray-900">Upcoming Dues</CardTitle>
                <CardDescription className="text-sm text-gray-600 font-medium">Tenants with pending payments</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {mockUpcomingDues.map((due) => (
                    <div key={due.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200 hover:shadow-md transition-all duration-200">
                      <div>
                        <p className="font-bold text-gray-900 text-base">{due.tenantName}</p>
                        <p className="text-sm text-gray-700 font-medium">{due.property}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <p className="font-bold text-red-700 text-lg">{formatCurrency(due.amount)}</p>
                          <p className="text-sm text-gray-600 font-medium">Due: {formatDate(due.dueDate)}</p>
                        </div>
                        <Button
                          size="sm"
                          className="bg-orange-600 text-white hover:bg-orange-700 font-semibold shadow-md"
                          onClick={() => {
                            addNotification({
                              type: 'info',
                              title: 'Send Reminder',
                              message: `Sending payment reminder to ${due.tenantName}`,
                              read: false,
                            });
                          }}
                        >
                          Remind
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Alerts and Notifications */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card className="bg-gradient-to-br from-red-50 to-red-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-red-800">Outstanding Dues</CardTitle>
                <div className="p-2 bg-red-500 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-900">
                  {formatCurrency(mockStats.outstandingDues)}
                </div>
                <p className="text-sm text-red-700 font-medium">
                  Pending payments
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-orange-800">Maintenance Requests</CardTitle>
                <div className="p-2 bg-orange-500 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-900">
                  {mockStats.maintenanceRequests}
                </div>
                <p className="text-sm text-orange-700 font-medium">
                  Pending requests
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-green-800">Revenue Growth</CardTitle>
                <div className="p-2 bg-green-500 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-900">+12.5%</div>
                <p className="text-sm text-green-700 font-medium">
                  vs last month
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Charts Section */}
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <LineChartComponent
              data={revenueData}
              title="Revenue Trend"
              description="Monthly revenue over time"
            />
            <PieChartComponent
              data={occupancyData}
              title="Property Occupancy"
              description="Occupancy rates by property"
            />
          </motion.div>
        </motion.div>
      </MainLayout>
    </RequireRole>
  );
}
