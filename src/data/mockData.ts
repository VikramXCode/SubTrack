import { 
  Product, 
  Subscription, 
  Invoice, 
  RecurringPlan, 
  QuotationTemplate,
  PaymentTerm,
  Discount,
  Tax,
  Attribute,
  Contact,
  DashboardStats
} from '@/types';

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Professional CRM Suite',
    type: 'service',
    salesPrice: 49.99,
    costPrice: 20,
    taxId: 'tax-1',
    variants: [
      { id: 'var-1', attribute: 'Users', value: '5 Users', extraPrice: 0 },
      { id: 'var-2', attribute: 'Users', value: '10 Users', extraPrice: 25 },
      { id: 'var-3', attribute: 'Users', value: 'Unlimited', extraPrice: 100 },
    ],
    recurringPrices: [
      { id: 'rp-1', price: 49.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-1' },
      { id: 'rp-2', price: 269.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-2' },
      { id: 'rp-3', price: 479.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-3' },
    ],
    description: 'Complete CRM solution for growing businesses',
    images: [],
    category: 'Software',
    isArchived: false,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'prod-2',
    name: 'Cloud Storage Pro',
    type: 'service',
    salesPrice: 9.99,
    costPrice: 3,
    taxId: 'tax-1',
    variants: [
      { id: 'var-4', attribute: 'Storage', value: '100GB', extraPrice: 0 },
      { id: 'var-5', attribute: 'Storage', value: '500GB', extraPrice: 10 },
      { id: 'var-6', attribute: 'Storage', value: '1TB', extraPrice: 25 },
    ],
    recurringPrices: [
      { id: 'rp-4', price: 9.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-1' },
      { id: 'rp-5', price: 49.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-2' },
      { id: 'rp-6', price: 89.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-3' },
    ],
    description: 'Secure cloud storage for your files',
    images: [],
    category: 'Storage',
    isArchived: false,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'prod-3',
    name: 'Email Marketing Platform',
    type: 'service',
    salesPrice: 29.99,
    costPrice: 10,
    taxId: 'tax-1',
    variants: [
      { id: 'var-7', attribute: 'Contacts', value: '1,000 Contacts', extraPrice: 0 },
      { id: 'var-8', attribute: 'Contacts', value: '10,000 Contacts', extraPrice: 20 },
      { id: 'var-9', attribute: 'Contacts', value: 'Unlimited', extraPrice: 70 },
    ],
    recurringPrices: [
      { id: 'rp-7', price: 29.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-1' },
      { id: 'rp-8', price: 159.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-2' },
      { id: 'rp-9', price: 299.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-3' },
    ],
    description: 'Powerful email marketing automation',
    images: [],
    category: 'Marketing',
    isArchived: false,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'prod-4',
    name: 'Project Management Tool',
    type: 'service',
    salesPrice: 19.99,
    costPrice: 8,
    taxId: 'tax-1',
    variants: [
      { id: 'var-10', attribute: 'Projects', value: '5 Projects', extraPrice: 0 },
      { id: 'var-11', attribute: 'Projects', value: '25 Projects', extraPrice: 15 },
      { id: 'var-12', attribute: 'Projects', value: 'Unlimited', extraPrice: 40 },
    ],
    recurringPrices: [
      { id: 'rp-10', price: 19.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-1' },
      { id: 'rp-11', price: 99.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-2' },
      { id: 'rp-12', price: 179.99, minQty: 1, startDate: '2024-01-01', endDate: '2025-12-31', planId: 'plan-3' },
    ],
    description: 'Streamlined project management for teams',
    images: [],
    category: 'Productivity',
    isArchived: false,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
];

export const mockRecurringPlans: RecurringPlan[] = [
  { id: 'plan-1', name: 'Monthly', billingPeriod: 1, billingPeriodUnit: 'month', autoClose: false, closable: true, pausable: true, renewable: true },
  { id: 'plan-2', name: '6 Months', billingPeriod: 6, billingPeriodUnit: 'month', autoClose: false, closable: true, pausable: false, renewable: true },
  { id: 'plan-3', name: 'Yearly', billingPeriod: 1, billingPeriodUnit: 'year', autoClose: false, closable: false, pausable: false, renewable: true },
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub-1',
    number: 'SO001/SUB001',
    customerId: 'contact-1',
    customerName: 'Acme Corp',
    templateId: 'template-1',
    quotationDate: '2024-01-15',
    orderDate: '2024-01-16',
    recurringPlanId: 'plan-1',
    status: 'confirmed',
    orderLines: [
      { id: 'ol-1', productId: 'prod-1', productName: 'Professional CRM Suite', quantity: 1, unitPrice: 49.99, discount: 0, taxId: 'tax-1', taxAmount: 5, subtotal: 49.99, total: 54.99 },
    ],
    salespersonId: '2',
    salespersonName: 'Internal User',
    startDate: '2024-01-16',
    nextInvoiceDate: '2024-02-16',
    totalAmount: 54.99,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-16',
  },
  {
    id: 'sub-2',
    number: 'SO002/SUB002',
    customerId: 'contact-2',
    customerName: 'Tech Solutions Inc',
    templateId: 'template-1',
    quotationDate: '2024-01-20',
    recurringPlanId: 'plan-3',
    status: 'quotation_sent',
    orderLines: [
      { id: 'ol-2', productId: 'prod-2', productName: 'Cloud Storage Pro', quantity: 2, unitPrice: 89.99, discount: 10, taxId: 'tax-1', taxAmount: 16.2, subtotal: 161.98, total: 178.18 },
    ],
    salespersonId: '1',
    salespersonName: 'Admin User',
    startDate: '2024-01-20',
    nextInvoiceDate: '2025-01-20',
    expirationDate: '2024-02-20',
    totalAmount: 178.18,
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
  {
    id: 'sub-3',
    number: 'SO003/SUB003',
    customerId: 'contact-3',
    customerName: 'Global Enterprises',
    quotationDate: '2024-02-01',
    recurringPlanId: 'plan-2',
    status: 'draft',
    orderLines: [],
    salespersonId: '2',
    salespersonName: 'Internal User',
    startDate: '2024-02-01',
    nextInvoiceDate: '2024-08-01',
    totalAmount: 0,
    createdAt: '2024-02-01',
    updatedAt: '2024-02-01',
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: 'inv-1',
    number: 'INV/2024/001',
    subscriptionId: 'sub-1',
    subscriptionNumber: 'SO001/SUB001',
    customerId: 'contact-1',
    customerName: 'Acme Corp',
    status: 'paid',
    lines: mockSubscriptions[0].orderLines,
    totalAmount: 54.99,
    taxAmount: 5,
    dueDate: '2024-02-15',
    paidDate: '2024-02-10',
    createdAt: '2024-01-16',
  },
  {
    id: 'inv-2',
    number: 'INV/2024/002',
    subscriptionId: 'sub-1',
    subscriptionNumber: 'SO001/SUB001',
    customerId: 'contact-1',
    customerName: 'Acme Corp',
    status: 'confirmed',
    lines: mockSubscriptions[0].orderLines,
    totalAmount: 54.99,
    taxAmount: 5,
    dueDate: '2024-03-16',
    createdAt: '2024-02-16',
  },
  {
    id: 'inv-3',
    number: 'INV/2024/003',
    subscriptionId: 'sub-2',
    subscriptionNumber: 'SO002/SUB002',
    customerId: 'contact-2',
    customerName: 'Tech Solutions Inc',
    status: 'draft',
    lines: mockSubscriptions[1].orderLines,
    totalAmount: 178.18,
    taxAmount: 16.2,
    dueDate: '2024-03-20',
    createdAt: '2024-02-20',
  },
];

export const mockQuotationTemplates: QuotationTemplate[] = [
  { id: 'template-1', name: 'Standard SaaS Template', validityDays: 30, productIds: ['prod-1', 'prod-2'], recurringPlanId: 'plan-1' },
  { id: 'template-2', name: 'Enterprise Template', validityDays: 60, productIds: ['prod-1', 'prod-3', 'prod-4'], recurringPlanId: 'plan-3' },
];

export const mockPaymentTerms: PaymentTerm[] = [
  { id: 'term-1', name: 'Net 30', dueDays: 30, earlyDiscountPercent: 0, earlyDiscountDays: 0 },
  { id: 'term-2', name: 'Net 15 (2% Early)', dueDays: 15, earlyDiscountPercent: 2, earlyDiscountDays: 10 },
  { id: 'term-3', name: 'Due on Receipt', dueDays: 0, earlyDiscountPercent: 0, earlyDiscountDays: 0 },
];

export const mockDiscounts: Discount[] = [
  { id: 'disc-1', code: 'SAVE10', name: '10% Off', type: 'percentage', value: 10, startDate: '2024-01-01', endDate: '2024-12-31', usageLimit: 100, usedCount: 25, minPurchase: 50, minQuantity: 1, productIds: [], isActive: true },
  { id: 'disc-2', code: 'FLAT50', name: '$50 Off', type: 'fixed', value: 50, startDate: '2024-01-01', endDate: '2024-06-30', usageLimit: 50, usedCount: 10, minPurchase: 200, minQuantity: 1, productIds: [], isActive: true },
  { id: 'disc-3', code: 'CRM20', name: '20% Off CRM', type: 'percentage', value: 20, startDate: '2024-01-01', endDate: '2024-12-31', usageLimit: 200, usedCount: 45, minPurchase: 0, minQuantity: 1, productIds: ['prod-1'], isActive: true },
];

export const mockTaxes: Tax[] = [
  { id: 'tax-1', name: 'Standard VAT', type: 'percentage', value: 10 },
  { id: 'tax-2', name: 'Reduced VAT', type: 'percentage', value: 5 },
  { id: 'tax-3', name: 'Zero VAT', type: 'percentage', value: 0 },
];

export const mockAttributes: Attribute[] = [
  { id: 'attr-1', name: 'Users', values: [
    { id: 'av-1', value: '5 Users', extraPrice: 0 },
    { id: 'av-2', value: '10 Users', extraPrice: 25 },
    { id: 'av-3', value: 'Unlimited', extraPrice: 100 },
  ]},
  { id: 'attr-2', name: 'Storage', values: [
    { id: 'av-4', value: '100GB', extraPrice: 0 },
    { id: 'av-5', value: '500GB', extraPrice: 10 },
    { id: 'av-6', value: '1TB', extraPrice: 25 },
  ]},
  { id: 'attr-3', name: 'Support', values: [
    { id: 'av-7', value: 'Community', extraPrice: 0 },
    { id: 'av-8', value: 'Email', extraPrice: 10 },
    { id: 'av-9', value: 'Priority', extraPrice: 30 },
  ]},
];

export const mockContacts: Contact[] = [
  { id: 'contact-1', userId: '3', name: 'John Smith', email: 'john@acme.com', phone: '+1 555-0123', address: { id: 'addr-1', street: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'USA', isDefault: true }, isCompany: true, companyName: 'Acme Corp' },
  { id: 'contact-2', name: 'Jane Doe', email: 'jane@techsolutions.com', phone: '+1 555-0456', address: { id: 'addr-2', street: '456 Tech Ave', city: 'San Francisco', state: 'CA', postalCode: '94102', country: 'USA', isDefault: true }, isCompany: true, companyName: 'Tech Solutions Inc' },
  { id: 'contact-3', name: 'Bob Wilson', email: 'bob@global.com', phone: '+1 555-0789', isCompany: true, companyName: 'Global Enterprises' },
];

export const mockDashboardStats: DashboardStats = {
  activeSubscriptions: 156,
  monthlyRevenue: 24580.50,
  totalInvoices: 342,
  paidInvoices: 298,
  pendingPayments: 44,
  churnRate: 2.3,
};

export const mockRevenueData = [
  { label: 'Jan', value: 18500 },
  { label: 'Feb', value: 21200 },
  { label: 'Mar', value: 19800 },
  { label: 'Apr', value: 22100 },
  { label: 'May', value: 23400 },
  { label: 'Jun', value: 24580 },
];

export const mockSubscriptionsByPlan = [
  { label: 'Monthly', value: 78 },
  { label: '6 Months', value: 45 },
  { label: 'Yearly', value: 33 },
];

export const mockInvoicesByStatus = [
  { label: 'Paid', value: 298 },
  { label: 'Pending', value: 32 },
  { label: 'Overdue', value: 12 },
];
