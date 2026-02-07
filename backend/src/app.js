const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');

// Route imports
const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const contactRoutes = require('./routes/contact.routes');
const attributeRoutes = require('./routes/attribute.routes');
const recurringPlanRoutes = require('./routes/recurringPlan.routes');
const taxRoutes = require('./routes/tax.routes');
const quotationTemplateRoutes = require('./routes/quotationTemplate.routes');
const paymentTermRoutes = require('./routes/paymentTerm.routes');
const discountRoutes = require('./routes/discount.routes');
const subscriptionRoutes = require('./routes/subscription.routes');
const invoiceRoutes = require('./routes/invoice.routes');
const cartRoutes = require('./routes/cart.routes');
const portalOrderRoutes = require('./routes/portalOrder.routes');
const quotationRequestRoutes = require('./routes/quotationRequest.routes');

const app = express();

// Global middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/attributes', attributeRoutes);
app.use('/api/recurring-plans', recurringPlanRoutes);
app.use('/api/taxes', taxRoutes);
app.use('/api/quotation-templates', quotationTemplateRoutes);
app.use('/api/payment-terms', paymentTermRoutes);
app.use('/api/discounts', discountRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/my/orders', portalOrderRoutes);
app.use('/api/quotation-requests', quotationRequestRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
