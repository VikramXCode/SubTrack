// User & Authentication Types
export type UserRole = 'admin' | 'internal' | 'portal';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Product Types
export type ProductType = 'service' | 'goods';

export interface ProductVariant {
  id: number;
  productId: number;
  attributeId: number;
  attributeValueId: number;
  extraPrice: number;
  attribute?: Attribute;
  attributeValue?: AttributeValue;
}

export interface RecurringPrice {
  id: number;
  productId: number;
  recurringPlanId: number;
  price: number;
  minQty: number;
  startDate?: string;
  endDate?: string;
  recurringPlan?: RecurringPlan;
}

export interface Product {
  id: number;
  name: string;
  type: ProductType;
  salesPrice: number;
  costPrice: number;
  taxId?: number;
  tax?: Tax;
  defaultRecurringPlanId?: number;
  variants: ProductVariant[];
  recurringPrices: RecurringPrice[];
  description?: string;
  isArchived: boolean;
  createdAt?: string;
  updatedAt?: string;
  images?: string[];
  category?: string;
}

// Subscription Types
export type SubscriptionState = 'draft' | 'quotation_sent' | 'confirmed' | 'cancelled' | 'closed';
export type SubscriptionType = 'original' | 'renewal' | 'upsell';

export interface OrderLine {
  id: number;
  subscriptionId?: number;
  productId: number;
  variantId?: number;
  quantity: number;
  unitPrice: number;
  discount: number;
  taxId?: number;
  amount: number;
  product?: Product;
  variant?: ProductVariant;
  tax?: Tax;
}

export interface Subscription {
  id: number;
  number: string;
  customerId: number;
  customer?: Contact;
  salespersonId?: number;
  salesperson?: { id: number; name: string; email: string };
  quotationTemplateId?: number;
  quotationTemplate?: QuotationTemplate;
  recurringPlanId?: number;
  recurringPlan?: RecurringPlan;
  paymentTermId?: number;
  paymentTerm?: PaymentTerm;
  expirationDate?: string;
  quotationDate?: string;
  orderDate?: string;
  startDate?: string;
  endDate?: string;
  nextInvoiceDate?: string;
  state: SubscriptionState;
  subscriptionType: SubscriptionType;
  parentSubscriptionId?: number;
  orderLines: OrderLine[];
  invoices?: Invoice[];
  childSubscriptions?: Subscription[];
  createdAt?: string;
  updatedAt?: string;
}

// Invoice Types
export type InvoiceState = 'draft' | 'confirmed' | 'paid' | 'cancelled';

export interface InvoiceLine {
  id: number;
  invoiceId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  taxId?: number;
  amount: number;
  discountAmount: number;
  product?: Product;
  tax?: Tax;
}

export interface Invoice {
  id: number;
  number: string;
  subscriptionId?: number;
  subscription?: { id: number; number: string };
  customerId: number;
  customer?: Contact;
  invoiceDate: string;
  dueDate?: string;
  state: InvoiceState;
  paymentTermId?: number;
  paymentTerm?: PaymentTerm;
  untaxedAmount: number;
  taxAmount: number;
  total: number;
  amountPaid: number;
  amountDue: number;
  paymentMethod?: string;
  paymentDate?: string;
  lines: InvoiceLine[];
  createdAt?: string;
}

// Configuration Types
export type BillingPeriodUnit = 'weeks' | 'month' | 'year';
export type AutoCloseUnit = 'days' | 'month';

export interface RecurringPlan {
  id: number;
  name: string;
  billingPeriodValue: number;
  billingPeriodUnit: BillingPeriodUnit;
  autoCloseValue?: number;
  autoCloseUnit?: AutoCloseUnit;
  closable: boolean;
  pausable: boolean;
  renewable: boolean;
}

export interface QuotationTemplate {
  id: number;
  name: string;
  validityDays: number;
  recurringPlanId?: number;
  recurringPlan?: RecurringPlan;
  lastForever: boolean;
  endAfterValue?: number;
  endAfterUnit?: string;
}

export interface PaymentTerm {
  id: number;
  name: string;
  dueDays: number;
  earlyDiscountAmount?: number;
  earlyDiscountType?: string;
}

export type DiscountType = 'percentage' | 'fixed';

export interface Discount {
  id: number;
  name: string;
  code: string;
  type: DiscountType;
  amount: number;
  startDate?: string;
  endDate?: string;
  limitUsage: boolean;
  maxUsage?: number;
  currentUsage: number;
  minPurchase?: number;
  minQuantity?: number;
  productId?: number;
  product?: Product;
}

export type TaxComputation = 'percentage' | 'fixed';

export interface Tax {
  id: number;
  name: string;
  amount: number;
  computation: TaxComputation;
}

export interface Attribute {
  id: number;
  name: string;
  values: AttributeValue[];
}

export interface AttributeValue {
  id: number;
  value: string;
  extraPrice: number;
  attributeId?: number;
}

// Contact Types
export interface Contact {
  id: number;
  userId?: number;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
}

// Cart Types
export interface CartItem {
  id: number;
  cartId: number;
  productId: number;
  variantId?: number;
  recurringPlanId?: number;
  quantity: number;
  product?: Product;
  variant?: ProductVariant;
  recurringPlan?: RecurringPlan;
}

export interface Cart {
  id: number;
  userId: number;
  discountId?: number;
  discount?: Discount;
  items: CartItem[];
}

// Portal Order Types
export interface PortalOrder {
  id: number;
  number: string;
  state: SubscriptionState;
  recurringPlan?: RecurringPlan;
  customer?: Contact;
  orderLines: OrderLine[];
  invoices?: Invoice[];
  startDate?: string;
  nextInvoiceDate?: string;
  createdAt?: string;
}

// Reporting Types
export interface DashboardStats {
  activeSubscriptions: number;
  monthlyRevenue: number;
  totalInvoices: number;
  paidInvoices: number;
  pendingPayments: number;
  churnRate: number;
}

export interface ChartData {
  label: string;
  value: number;
}

// API request types
export interface CreateProductData {
  name: string;
  type: ProductType;
  salesPrice: number;
  costPrice: number;
  taxId?: number;
  description?: string;
}

export interface CreateSubscriptionData {
  customerId: number;
  quotationTemplateId?: number;
  recurringPlanId?: number;
  paymentTermId?: number;
  expirationDate?: string;
  quotationDate?: string;
  startDate?: string;
  nextInvoiceDate?: string;
  salespersonId?: number;
  orderLines?: Array<{
    productId: number;
    variantId?: number;
    quantity: number;
    unitPrice: number;
    discount?: number;
    taxId?: number;
  }>;
}

export interface CreateContactData {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
}

export interface UpsellData {
  orderLines: Array<{
    productId: number;
    variantId?: number;
    quantity: number;
    unitPrice: number;
    discount?: number;
    taxId?: number;
  }>;
}
