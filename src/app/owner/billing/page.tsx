'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { RequireRole } from '@/components/common/RBAC';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { InvoiceForm } from '@/components/ui/forms';
import { DataTable, Column, StatusBadge } from '@/components/ui/data-table';
import { LineChartComponent, BarChartComponent, PieChartComponent } from '@/components/ui/charts';
import { 
  CreditCard, 
  Plus, 
  Search, 
  Download, 
  Send, 
  Eye,
  Calendar,
  DollarSign,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Edit,
  Trash2
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useBillingStore } from '@/store/billing';
import { useUIStore } from '@/store/ui';

// Mock data for invoices
const mockInvoices = [
  {
    id: 'invoice-1',
    ownerId: 'owner-1',
    tenantId: 'tenant-1',
    month: 'January 2024',
    amount: 15000,
    status: 'PAID' as const,
    dueDate: '2024-01-31',
    paidAt: '2024-01-25',
    receiptNo: 'RCP-001',
  },
  {
    id: 'invoice-2',
    ownerId: 'owner-1',
    tenantId: 'tenant-2',
    month: 'February 2024',
    amount: 12000,
    status: 'DUE' as const,
    dueDate: '2024-02-29',
    paidAt: undefined,
    receiptNo: undefined,
  },
  {
    id: 'invoice-3',
    ownerId: 'owner-1',
    tenantId: 'tenant-3',
    month: 'January 2024',
    amount: 18000,
    status: 'OVERDUE' as const,
    dueDate: '2024-01-31',
    paidAt: undefined,
    receiptNo: undefined,
  },
];

// Mock tenants for display
const mockTenants: Record<string, { name: string; email: string; property: string; room: string }> = {
  'tenant-1': { name: 'John Doe', email: 'john@example.com', property: 'Sunshine PG', room: 'Room 101' },
  'tenant-2': { name: 'Jane Smith', email: 'jane@example.com', property: 'Green Valley PG', room: 'Room 201' },
  'tenant-3': { name: 'Bob Johnson', email: 'bob@example.com', property: 'Royal Gardens', room: 'Room 301' },
};

// Chart data
const revenueData = [
  { name: 'Jan', value: 45000, revenue: 45000, expenses: 20000, profit: 25000 },
  { name: 'Feb', value: 52000, revenue: 52000, expenses: 22000, profit: 30000 },
  { name: 'Mar', value: 48000, revenue: 48000, expenses: 18000, profit: 30000 },
  { name: 'Apr', value: 61000, revenue: 61000, expenses: 25000, profit: 36000 },
  { name: 'May', value: 55000, revenue: 55000, expenses: 20000, profit: 35000 },
  { name: 'Jun', value: 67000, revenue: 67000, expenses: 28000, profit: 39000 },
];

const paymentStatusData = [
  { name: 'Paid', value: 65, color: '#10b981' },
  { name: 'Due', value: 25, color: '#f59e0b' },
  { name: 'Overdue', value: 10, color: '#ef4444' },
];

export default function BillingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<any>(null);
  const { invoices, setInvoices, getTotalRevenue, getOutstandingDues } = useBillingStore();
  const { addNotification } = useUIStore();

  // Initialize with mock data if empty
  React.useEffect(() => {
    if (invoices.length === 0) {
      setInvoices(mockInvoices);
    }
  }, [invoices.length, setInvoices]);

  const filteredInvoices = invoices.filter(invoice => {
    const tenantData = mockTenants[invoice.tenantId];
    const matchesSearch = 
      tenantData?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenantData?.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenantData?.property.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || invoice.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = getTotalRevenue();
  const outstandingDues = getOutstandingDues();

  const handleInvoiceSubmit = (data: any) => {
    if (editingInvoice) {
      // Update existing invoice
      const updatedInvoices = invoices.map(i => 
        i.id === editingInvoice.id ? { ...i, ...data } : i
      );
      setInvoices(updatedInvoices);
      addNotification({
        type: 'success',
        title: 'Invoice Updated',
        message: `Invoice for ${data.month} has been updated successfully.`,
        read: false,
      });
    } else {
      // Add new invoice
      const newInvoice = {
        ...data,
        id: `invoice-${Date.now()}`,
        ownerId: 'owner-1',
      };
      setInvoices([...invoices, newInvoice]);
      addNotification({
        type: 'success',
        title: 'Invoice Created',
        message: `Invoice for ${data.month} has been created successfully.`,
        read: false,
      });
    }
    setShowForm(false);
    setEditingInvoice(null);
  };

  const handleEditInvoice = (invoice: any) => {
    setEditingInvoice(invoice);
    setShowForm(true);
  };

  const handleDeleteInvoice = (invoiceId: string) => {
    const invoice = invoices.find(i => i.id === invoiceId);
    if (invoice) {
      setInvoices(invoices.filter(i => i.id !== invoiceId));
      addNotification({
        type: 'success',
        title: 'Invoice Deleted',
        message: `Invoice has been deleted successfully.`,
        read: false,
      });
    }
  };

  const handleViewInvoice = (invoice: any) => {
    addNotification({
      type: 'info',
      title: 'View Invoice',
      message: `Viewing invoice details...`,
      read: false,
    });
  };

  const handleSendReminder = (invoiceId: string) => {
    addNotification({
      type: 'success',
      title: 'Reminder Sent',
      message: 'Payment reminder has been sent to the tenant.',
      read: false,
    });
  };

  const handleDownloadReceipt = (receiptNo: string) => {
    addNotification({
      type: 'info',
      title: 'Download Receipt',
      message: `Downloading receipt ${receiptNo}...`,
      read: false,
    });
  };

  // Table columns
  const columns: Column<typeof invoices[0]>[] = [
    { key: 'month', label: 'Month', sortable: true },
    { 
      key: 'amount', 
      label: 'Amount', 
      sortable: true,
      render: (value: number) => formatCurrency(value)
    },
    { 
      key: 'status', 
      label: 'Status', 
      sortable: true,
      render: (value: string) => <StatusBadge status={value} />
    },
    { key: 'dueDate', label: 'Due Date', sortable: true },
    { key: 'paidAt', label: 'Paid Date', sortable: true },
  ];

  return (
    <RequireRole role="OWNER">
      <MainLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Billing</h1>
              <p className="text-gray-700 font-medium">Manage invoices and payments</p>
            </div>
            <Button 
              onClick={() => {
                setEditingInvoice(null);
                setShowForm(true);
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Invoice
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-green-50 to-green-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-green-800">Total Revenue</CardTitle>
                <div className="p-2 bg-green-500 rounded-lg">
                  <DollarSign className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-900">
                  {formatCurrency(totalRevenue)}
                </div>
                <p className="text-sm text-green-700 font-semibold">
                  From paid invoices
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-orange-800">Outstanding Dues</CardTitle>
                <div className="p-2 bg-orange-500 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-900">
                  {formatCurrency(outstandingDues)}
                </div>
                <p className="text-sm text-orange-700 font-semibold">
                  Pending payments
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-blue-800">Total Invoices</CardTitle>
                <div className="p-2 bg-blue-500 rounded-lg">
                  <CreditCard className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900">
                  {invoices.length}
                </div>
                <p className="text-sm text-blue-700 font-semibold">
                  All invoices
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LineChartComponent
              data={revenueData}
              title="Revenue Trend"
              description="Monthly revenue over time"
            />
            <PieChartComponent
              data={paymentStatusData}
              title="Payment Status"
              description="Distribution of payment statuses"
            />
          </div>

          {/* Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <InvoiceForm
                  onSubmit={handleInvoiceSubmit}
                  initialData={editingInvoice}
                  isEditing={!!editingInvoice}
                  tenants={Object.entries(mockTenants).map(([id, data]) => ({
                    id,
                    name: data.name,
                    email: data.email
                  }))}
                />
                <div className="p-4 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setShowForm(false);
                      setEditingInvoice(null);
                    }}
                    className="w-full"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Invoices Table */}
          <DataTable
            data={filteredInvoices}
            columns={columns}
            onRowClick={handleViewInvoice}
            actions={(row) => (
              <>
                <button 
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center"
                  onClick={() => handleViewInvoice(row)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Invoice
                </button>
                {row.status === 'DUE' && (
                  <button 
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center"
                    onClick={() => handleSendReminder(row.id)}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Reminder
                  </button>
                )}
                {row.status === 'PAID' && row.receiptNo && (
                  <button 
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center"
                    onClick={() => handleDownloadReceipt(row.receiptNo!)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Receipt
                  </button>
                )}
                <button 
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center"
                  onClick={() => handleEditInvoice(row)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </button>
                <button 
                  className="w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100 flex items-center"
                  onClick={() => handleDeleteInvoice(row.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>
              </>
            )}
          />
        </div>
      </MainLayout>
    </RequireRole>
  );
}