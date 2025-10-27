'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { RequireRole } from '@/components/common/RBAC';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Download,
  Eye,
  Calendar,
  DollarSign
} from 'lucide-react';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import { useBillingStore } from '@/store/billing';
import { useUIStore } from '@/store/ui';
import { UPIPaymentModal } from '@/app/tenant/payments/UPIPaymentModal';
import { useUPISettings } from '@/hooks/useUPISettings';

// Mock data for tenant payments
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
    method: 'UPI',
  },
  {
    id: 'invoice-2',
    ownerId: 'owner-1',
    tenantId: 'tenant-1',
    month: 'February 2024',
    amount: 15000,
    status: 'DUE' as const,
    dueDate: '2024-02-29',
    paidAt: undefined,
    receiptNo: undefined,
    method: undefined,
  },
  {
    id: 'invoice-3',
    ownerId: 'owner-1',
    tenantId: 'tenant-1',
    month: 'March 2024',
    amount: 15000,
    status: 'DUE' as const,
    dueDate: '2024-03-31',
    paidAt: undefined,
    receiptNo: undefined,
    method: undefined,
  },
];

const mockPaymentHistory = [
  {
    id: 'payment-1',
    invoiceId: 'invoice-1',
    amount: 15000,
    method: 'UPI',
    status: 'SUCCESS',
    date: '2024-01-25',
    transactionId: 'TXN123456789',
  },
];

export default function TenantPaymentsPage() {
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState<any>(null);
  const { invoices, setInvoices, getTotalRevenue, getOutstandingDues } = useBillingStore();
  const { addNotification } = useUIStore();
  const { settings: upiSettings } = useUPISettings();

  // Initialize with mock data if empty
  React.useEffect(() => {
    if (invoices.length === 0) {
      setInvoices(mockInvoices);
    }
  }, [invoices.length, setInvoices]);

  const handlePayNow = (invoiceId: string) => {
    const invoice = invoices.find(inv => inv.id === invoiceId);
    if (invoice) {
      setCurrentInvoice(invoice);
      setShowUPIModal(true);
      addNotification({
        type: 'info',
        title: 'Choose Payment Method',
        message: 'Select your preferred UPI app to make the payment',
        read: false
      });
    }
  };

  const handleDownloadReceipt = (receiptNo: string) => {
    addNotification({
      type: 'success',
      title: 'Download Receipt',
      message: `Downloading receipt ${receiptNo}...`,
      read: false
    });
    // In real app, generate and download PDF
  };

  const handleViewInvoice = (invoiceId: string) => {
    const invoice = invoices.find(inv => inv.id === invoiceId);
    if (invoice) {
      addNotification({
        type: 'info',
        title: 'View Invoice',
        message: `Viewing invoice details for ${invoice.month}...`,
        read: false
      });
    }
  };

  const totalPaid = mockInvoices
    .filter(inv => inv.status === 'PAID')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const totalDue = mockInvoices
    .filter(inv => inv.status === 'DUE')
    .reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <RequireRole role="TENANT">
      <MainLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
        <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
        <p className="text-gray-700 font-semibold">Manage your rent payments and view payment history</p>
          </div>

          {/* Payment Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-green-50 to-green-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-green-800">Total Paid</CardTitle>
                <div className="p-2 bg-green-500 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-900">
                  {formatCurrency(totalPaid)}
                </div>
        <p className="text-sm text-green-700 font-bold">
          This year
        </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-50 to-red-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-red-800">Outstanding Dues</CardTitle>
                <div className="p-2 bg-red-500 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-900">
                  {formatCurrency(totalDue)}
                </div>
                <p className="text-sm text-red-700 font-bold">
                  Pending payments
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-blue-800">Next Due Date</CardTitle>
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Calendar className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900">
                  {formatDate(mockInvoices.find(inv => inv.status === 'DUE')?.dueDate || '')}
                </div>
                <p className="text-sm text-blue-700 font-bold">
                  Next payment due
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Current Invoices */}
          <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
              <CardTitle className="text-lg font-bold text-gray-900">Current Invoices</CardTitle>
              <CardDescription className="text-sm text-gray-600 font-semibold">Your rent invoices and payment status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockInvoices.map((invoice) => (
                  <div key={invoice.id} className="bg-gradient-to-r from-white to-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300">
                    {/* Mobile Layout */}
                    <div className="block sm:hidden">
                      <div className="flex items-start space-x-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                          <CreditCard className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-gray-900 text-base">{invoice.month} Rent</h4>
                          <div className="text-lg font-bold text-gray-900 mt-1">
                            {formatCurrency(invoice.amount)}
                          </div>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge className={getStatusColor(invoice.status)}>
                              {invoice.status}
                            </Badge>
                            {invoice.receiptNo && (
                              <span className="text-xs text-gray-500">
                                Receipt: {invoice.receiptNo}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600 font-medium mb-4">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-2" />
                          Due: {formatDate(invoice.dueDate)}
                        </div>
                        {invoice.paidAt && (
                          <div className="flex items-center">
                            <CheckCircle className="h-3 w-3 mr-2" />
                            Paid: {formatDate(invoice.paidAt)}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col space-y-2">
                        {invoice.status === 'PAID' && invoice.receiptNo && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="w-full bg-green-50 border-green-200 text-green-700 hover:bg-green-100 hover:border-green-300"
                            onClick={() => handleDownloadReceipt(invoice.receiptNo!)}
                          >
                            <Download className="mr-2 h-4 w-4" />
                            Download Receipt
                          </Button>
                        )}
                        {invoice.status === 'DUE' && (
                          <Button 
                            size="sm"
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg"
                            onClick={() => handlePayNow(invoice.id)}
                          >
                            <CreditCard className="mr-2 h-4 w-4" />
                            Pay Now
                          </Button>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="w-full bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 hover:border-blue-300"
                          onClick={() => handleViewInvoice(invoice.id)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden sm:flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                          <CreditCard className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg">{invoice.month} Rent</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 font-medium">
                            <span className="flex items-center">
                              <Calendar className="h-3 w-3 mr-1" />
                              Due: {formatDate(invoice.dueDate)}
                            </span>
                            {invoice.paidAt && (
                              <span className="flex items-center">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Paid: {formatDate(invoice.paidAt)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-xl font-bold text-gray-900">
                            {formatCurrency(invoice.amount)}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getStatusColor(invoice.status)}>
                              {invoice.status}
                            </Badge>
                            {invoice.receiptNo && (
                              <span className="text-xs text-gray-500">
                                Receipt: {invoice.receiptNo}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          {invoice.status === 'PAID' && invoice.receiptNo && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="bg-green-50 border-green-200 text-green-700 hover:bg-green-100 hover:border-green-300"
                              onClick={() => handleDownloadReceipt(invoice.receiptNo!)}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          )}
                          {invoice.status === 'DUE' && (
                            <Button 
                              size="sm"
                              className="bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg"
                              onClick={() => handlePayNow(invoice.id)}
                            >
                              <CreditCard className="mr-2 h-4 w-4" />
                              Pay Now
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 hover:border-blue-300"
                            onClick={() => handleViewInvoice(invoice.id)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment History */}
          <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
              <CardTitle className="text-lg font-bold text-gray-900">Payment History</CardTitle>
              <CardDescription className="text-sm text-gray-600 font-semibold">Your completed payments and receipts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPaymentHistory.map((payment) => (
                  <div key={payment.id} className="bg-gradient-to-r from-white to-green-50 border border-green-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition-all duration-300 hover:border-green-300">
                    {/* Mobile Layout */}
                    <div className="block sm:hidden">
                      <div className="flex items-start space-x-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                          <CheckCircle className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-gray-900 text-base">Payment Successful</h4>
                          <div className="text-lg font-bold text-green-700 mt-1">
                            {formatCurrency(payment.amount)}
                          </div>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge className="bg-green-200 text-green-800 font-semibold">
                              {payment.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600 font-medium mb-4">
                        <div className="flex items-center">
                          <CreditCard className="h-3 w-3 mr-2" />
                          {payment.method} • {formatDate(payment.date)}
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="h-3 w-3 mr-2" />
                          Transaction ID: {payment.transactionId}
                        </div>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full bg-green-50 border-green-200 text-green-700 hover:bg-green-100 hover:border-green-300"
                        onClick={() => handleDownloadReceipt(payment.transactionId)}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download Receipt
                      </Button>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden sm:flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                          <CheckCircle className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg">Payment Successful</h4>
                          <div className="text-sm text-gray-600 font-medium">
                            {payment.method} • {formatDate(payment.date)}
                          </div>
                          <div className="text-xs text-gray-500 font-medium">
                            Transaction ID: {payment.transactionId}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-xl font-bold text-green-700">
                            {formatCurrency(payment.amount)}
                          </div>
                          <Badge className="bg-green-200 text-green-800 font-semibold">
                            {payment.status}
                          </Badge>
                        </div>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="bg-green-50 border-green-200 text-green-700 hover:bg-green-100 hover:border-green-300"
                          onClick={() => handleDownloadReceipt(payment.transactionId)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
              <CardTitle className="text-lg font-bold text-gray-900">Payment Methods</CardTitle>
              <CardDescription className="text-sm text-gray-600 font-semibold">Choose your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-white to-blue-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">UPI</h4>
                      <p className="text-sm text-blue-700 font-semibold">Instant payment</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-white to-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg hover:border-green-300 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Credit/Debit Card</h4>
                      <p className="text-sm text-green-700 font-semibold">Secure payment</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-white to-purple-50 border border-purple-200 rounded-lg p-6 hover:shadow-lg hover:border-purple-300 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Net Banking</h4>
                      <p className="text-sm text-purple-700 font-semibold">Bank transfer</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* UPI Payment Modal */}
        {showUPIModal && currentInvoice && (
          <UPIPaymentModal
            isOpen={showUPIModal}
            onClose={() => {
              setShowUPIModal(false);
              setCurrentInvoice(null);
            }}
            invoice={currentInvoice}
            upiId={upiSettings.upiId}
            upiName={upiSettings.upiName}
            onPaymentInitiated={(appName, amount) => {
              addNotification({
                type: 'success',
                title: 'Payment Initiated',
                message: `Opening ${appName} for payment of ₹${amount.toLocaleString()}`,
                read: false,
              });
            }}
          />
        )}
      </MainLayout>
    </RequireRole>
  );
}