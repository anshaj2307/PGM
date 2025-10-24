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
    const userData = await request.json();
    const newUser = {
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
    const propertyData = await request.json();
    const newProperty = {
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
    const tenantData = await request.json();
    const newTenant = {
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
    const invoiceData = await request.json();
    const newInvoice = {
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

  // Tickets endpoints
  http.get('/api/tickets', () => {
    return HttpResponse.json({
      data: ticketsData,
      message: 'Tickets retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/tickets', async ({ request }) => {
    const ticketData = await request.json();
    const newTicket = {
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
