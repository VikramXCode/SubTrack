import { z } from 'zod';

// Auth Schemas
export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const signupSchema = z.object({
  name: z.string().min(1, 'Name is required').min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const resetPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

// Product Schema
export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(200, 'Name too long'),
  type: z.enum(['service', 'goods'], { required_error: 'Type is required' }),
  salesPrice: z.number().min(0, 'Sales price must be ≥ 0'),
  costPrice: z.number().min(0, 'Cost price must be ≥ 0'),
  taxId: z.number().optional(),
  description: z.string().optional(),
});

// Contact Schema
export const contactSchema = z.object({
  name: z.string().min(1, 'Contact name is required').max(200, 'Name too long'),
  email: z.string().email('Invalid email').or(z.literal('')).optional(),
  phone: z.string().max(30, 'Phone too long').optional(),
  address: z.string().max(500, 'Address too long').optional(),
});

// Subscription Order Line Schema
export const orderLineSchema = z.object({
  productId: z.number().min(1, 'Product is required'),
  quantity: z.number().min(1, 'Quantity must be ≥ 1'),
  unitPrice: z.number().min(0, 'Price must be ≥ 0'),
  discount: z.number().min(0).max(100, 'Discount 0–100%'),
});

// Subscription Schema
export const subscriptionSchema = z.object({
  contactId: z.number().min(1, 'Contact is required'),
  recurringPlanId: z.number().optional(),
  quotationTemplateId: z.number().optional(),
  paymentTermId: z.number().optional(),
  orderLines: z.array(orderLineSchema).min(1, 'At least one order line is required'),
});

// Config Schemas
export const recurringPlanSchema = z.object({
  name: z.string().min(1, 'Plan name is required'),
  billingPeriodUnit: z.enum(['month', 'year', 'week', 'day']),
  billingPeriodValue: z.number().min(1, 'Billing period must be ≥ 1'),
  isClosable: z.boolean().optional(),
  isPausable: z.boolean().optional(),
  isRenewable: z.boolean().optional(),
});

export const taxSchema = z.object({
  name: z.string().min(1, 'Tax name is required'),
  computation: z.enum(['percentage', 'fixed']),
  amount: z.number().min(0, 'Amount must be ≥ 0'),
});

export const discountSchema = z.object({
  name: z.string().min(1, 'Discount name is required'),
  code: z.string().min(1, 'Code is required'),
  type: z.enum(['percentage', 'fixed']),
  amount: z.number().min(0, 'Amount must be ≥ 0'),
  limitUsage: z.boolean().optional(),
  maxUsage: z.number().min(0).optional(),
  minPurchase: z.number().min(0).optional(),
});

export const paymentTermSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  dueDays: z.number().min(0, 'Due days must be ≥ 0'),
  earlyDiscountType: z.enum(['percentage', 'fixed']).optional(),
  earlyDiscountAmount: z.number().min(0).optional(),
  earlyDiscountDays: z.number().min(0).optional(),
});

export const quotationTemplateSchema = z.object({
  name: z.string().min(1, 'Template name is required'),
  validityDays: z.number().min(1, 'Validity must be ≥ 1'),
  recurringPlanId: z.number().optional(),
  lastForever: z.boolean().optional(),
});

// Helpers
export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type SubscriptionInput = z.infer<typeof subscriptionSchema>;
