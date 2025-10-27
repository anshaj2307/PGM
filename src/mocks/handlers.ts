import { http, HttpResponse } from 'msw';
import usersData from './data/users.json';
import propertiesData from './data/properties.json';
import tenantsData from './data/tenants.json';
import invoicesData from './data/invoices.json';
import paymentsData from './data/payments.json';
import ticketsData from './data/tickets.json';

export const handlers = [
  // Auth endpoints
  http.post('/api/auth/login', async ({ request }) => {
    const { email, password } = await request.json() as { email: string; password: string };
    
    const user = usersData.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return HttpResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const { password: _, ...userWithoutPassword } = user;
    return HttpResponse.json({
      data: userWithoutPassword,
      message: 'Login successful',
      success: true,
    });
  }),

  http.post('/api/auth/register', async ({ request }) => {
    const userData = await request.json() as Record<string, any>;
    const newUser: Record<string, any> = {
      id: `user-${Date.now()}`,
      ...userData,
      createdAt: new Date().toISOString(),
    };
    
    return HttpResponse.json({
      data: newUser,
      message: 'Registration successful',
      success: true,
    });
  }),

  http.get('/api/auth/me', ({ request }) => {
    // Mock session data
    return HttpResponse.json({
      data: usersData[0],
      message: 'User data retrieved',
      success: true,
    });
  }),

  // Properties endpoints
  http.get('/api/properties', () => {
    return HttpResponse.json({
      data: propertiesData,
      message: 'Properties retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/properties', async ({ request }) => {
    const propertyData = await request.json() as Record<string, any>;
    const newProperty: Record<string, any> = {
      id: `property-${Date.now()}`,
      ...propertyData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return HttpResponse.json({
      data: newProperty,
      message: 'Property created successfully',
      success: true,
    });
  }),

  http.get('/api/properties/:id', ({ params }) => {
    const property = propertiesData.find(p => p.id === params.id);
    if (!property) {
      return HttpResponse.json(
        { message: 'Property not found' },
        { status: 404 }
      );
    }
    
    return HttpResponse.json({
      data: property,
      message: 'Property retrieved successfully',
      success: true,
    });
  }),

  // Tenants endpoints
  http.get('/api/tenants', () => {
    return HttpResponse.json({
      data: tenantsData,
      message: 'Tenants retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/tenants', async ({ request }) => {
    const tenantData = await request.json() as Record<string, any>;
    const newTenant: Record<string, any> = {
      id: `tenant-${Date.now()}`,
      ...tenantData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return HttpResponse.json({
      data: newTenant,
      message: 'Tenant created successfully',
      success: true,
    });
  }),

  // Invoices endpoints
  http.get('/api/invoices', () => {
    return HttpResponse.json({
      data: invoicesData,
      message: 'Invoices retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/invoices', async ({ request }) => {
    const invoiceData = await request.json() as Record<string, any>;
    const newInvoice: Record<string, any> = {
      id: `invoice-${Date.now()}`,
      ...invoiceData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return HttpResponse.json({
      data: newInvoice,
      message: 'Invoice created successfully',
      success: true,
    });
  }),

  // Payments endpoints
  http.get('/api/payments', () => {
    return HttpResponse.json({
      data: paymentsData,
      message: 'Payments retrieved successfully',
      success: true,
    });
  }),

  // Commented out Razorpay integration - using UPI instead
  /*
  http.post('/api/payments/razorpay/order', async ({ request }) => {
    const { amount, invoiceId } = await request.json();
    
    return HttpResponse.json({
      data: {
        orderId: `order_${Date.now()}`,
        amount: amount * 100, // Razorpay expects amount in paise
        currency: 'INR',
        receipt: `receipt_${invoiceId}`,
      },
      message: 'Razorpay order created',
      success: true,
    });
  }),
  */

  // UPI Payment endpoint
  http.post('/api/payments/upi', async ({ request }) => {
    const body = await request.json() as { amount: number; invoiceId: string; upiId: string };
    const { amount, invoiceId, upiId } = body;
    
    return HttpResponse.json({
      data: {
        upiId: upiId,
        amount: amount,
        currency: 'INR',
        transactionId: `upi_${Date.now()}`,
        upiLink: `upi://pay?pa=${upiId}&pn=Smart PG Manager&am=${amount}&cu=INR&tn=Rent payment for ${invoiceId}`,
      },
      message: 'UPI payment link generated',
      success: true,
    });
  }),

  // UPI Collect Request API
  http.post('/api/upi/collect', async ({ request }) => {
    try {
      const body = await request.json() as {
        payeeAddress: string;
        payeeName: string;
        amount: number;
        currency: string;
        transactionNote: string;
        transactionRef: string;
        merchantId: string;
        merchantName: string;
      };
      const { payeeAddress, payeeName, amount, currency, transactionNote, transactionRef, merchantId, merchantName } = body;

      console.log('UPI Collect Request received:', {
        payeeAddress,
        payeeName,
        amount,
        currency,
        transactionNote,
        transactionRef,
        merchantId,
        merchantName
      });

      // Simulate sending UPI collect request to the tenant's UPI ID
      // In a real implementation, this would integrate with UPI service providers
      // like Razorpay, PayU, or direct UPI APIs
      
      // For demo purposes, we'll simulate the request
      setTimeout(() => {
        console.log(`UPI Collect Request sent to ${payeeAddress} for ₹${amount}`);
        console.log(`From: ${merchantName} (${merchantId})`);
        console.log(`Note: ${transactionNote}`);
        console.log(`Reference: ${transactionRef}`);
      }, 1000);

      return HttpResponse.json({
        data: {
          collectRequestId: `collect_${Date.now()}`,
          status: 'sent',
          payeeAddress,
          amount,
          currency,
          transactionRef,
          expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(), // 5 minutes
        },
        message: 'UPI collect request sent successfully',
        success: true,
      });
    } catch (error) {
      console.error("Error processing UPI collect request:", error);
      return HttpResponse.json(
        {
          message: "Failed to send UPI collect request",
          success: false,
          data: null,
        },
        { status: 500 }
      );
    }
  }),

  // Tickets endpoints
  http.get('/api/tickets', () => {
    return HttpResponse.json({
      data: ticketsData,
      message: 'Tickets retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/tickets', async ({ request }) => {
    const ticketData = await request.json() as Record<string, any>;
    const newTicket: Record<string, any> = {
      id: `ticket-${Date.now()}`,
      ...ticketData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return HttpResponse.json({
      data: newTicket,
      message: 'Ticket created successfully',
      success: true,
    });
  }),

  // Reports endpoints
  http.get('/api/reports/revenue', () => {
    const revenueData = [
      { month: 'Jan 2024', revenue: 27000, occupancy: 85 },
      { month: 'Feb 2024', revenue: 24000, occupancy: 80 },
      { month: 'Mar 2024', revenue: 30000, occupancy: 90 },
    ];
    
    return HttpResponse.json({
      data: revenueData,
      message: 'Revenue data retrieved',
      success: true,
    });
  }),

  http.get('/api/reports/occupancy', () => {
    const occupancyData = [
      { propertyId: 'property-1', propertyName: 'Sunshine PG', occupancy: 90, totalBeds: 20, occupiedBeds: 18 },
      { propertyId: 'property-2', propertyName: 'Green Valley PG', occupancy: 75, totalBeds: 16, occupiedBeds: 12 },
    ];
    
    return HttpResponse.json({
      data: occupancyData,
      message: 'Occupancy data retrieved',
      success: true,
    });
  }),
];
