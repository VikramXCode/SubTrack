import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// Layouts
import BackendLayout from "./components/layout/BackendLayout";
import PortalLayout from "./components/layout/PortalLayout";

// Backend Pages
import DashboardPage from "./pages/backend/DashboardPage";
import ProductListPage from "./pages/backend/products/ProductListPage";
import ProductFormPage from "./pages/backend/products/ProductFormPage";
import SubscriptionListPage from "./pages/backend/subscriptions/SubscriptionListPage";
import SubscriptionFormPage from "./pages/backend/subscriptions/SubscriptionFormPage";
import InvoiceListPage from "./pages/backend/invoices/InvoiceListPage";
import InvoiceFormPage from "./pages/backend/invoices/InvoiceFormPage";
import ContactListPage from "./pages/backend/contacts/ContactListPage";
import ContactFormPage from "./pages/backend/contacts/ContactFormPage";
import ReportingPage from "./pages/backend/ReportingPage";
import RecurringPlansPage from "./pages/backend/config/RecurringPlansPage";
import QuotationTemplatesPage from "./pages/backend/config/QuotationTemplatesPage";
import PaymentTermsPage from "./pages/backend/config/PaymentTermsPage";
import DiscountsPage from "./pages/backend/config/DiscountsPage";
import TaxesPage from "./pages/backend/config/TaxesPage";
import AttributesPage from "./pages/backend/config/AttributesPage";

// Portal Pages
import PortalHomePage from "./pages/portal/PortalHomePage";
import ShopPage from "./pages/portal/ShopPage";
import ProductDetailPage from "./pages/portal/ProductDetailPage";
import CartPage from "./pages/portal/CartPage";
import CheckoutPage from "./pages/portal/CheckoutPage";
import AccountPage from "./pages/portal/AccountPage";
import OrdersPage from "./pages/portal/OrdersPage";
import PortalInvoicePage from "./pages/portal/PortalInvoicePage";
import BulkOrderPage from "./pages/portal/BulkOrderPage";
import QuotationListPage from "./pages/backend/quotations/QuotationListPage";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Redirect root — authenticated users go to their home */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              
              {/* Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* Backend Routes — admin & internal only */}
              <Route path="/backend" element={
                <ProtectedRoute allowedRoles={['admin', 'internal']}>
                  <ErrorBoundary>
                    <BackendLayout />
                  </ErrorBoundary>
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="/backend/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="products" element={<ProductListPage />} />
                <Route path="products/:id" element={<ProductFormPage />} />
                <Route path="subscriptions" element={<SubscriptionListPage />} />
                <Route path="subscriptions/:id" element={<SubscriptionFormPage />} />
                <Route path="invoices" element={<InvoiceListPage />} />
                <Route path="invoices/:id" element={<InvoiceFormPage />} />
                <Route path="contacts" element={<ContactListPage />} />
                <Route path="contacts/:id" element={<ContactFormPage />} />
                <Route path="quotations" element={<QuotationListPage />} />
                <Route path="reporting" element={<ReportingPage />} />
                <Route path="config/plans" element={<RecurringPlansPage />} />
                <Route path="config/templates" element={<QuotationTemplatesPage />} />
                <Route path="config/payment-terms" element={<PaymentTermsPage />} />
                <Route path="config/discounts" element={<DiscountsPage />} />
                <Route path="config/taxes" element={<TaxesPage />} />
                <Route path="config/attributes" element={<AttributesPage />} />
              </Route>

              {/* Portal Routes — portal users (and admins) */}
              <Route path="/portal" element={
                <ProtectedRoute allowedRoles={['portal', 'admin']}>
                  <ErrorBoundary>
                    <PortalLayout />
                  </ErrorBoundary>
                </ProtectedRoute>
              }>
                <Route index element={<PortalHomePage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route path="shop/:id" element={<ProductDetailPage />} />
                <Route path="product/:id" element={<ProductDetailPage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="bulk-orders" element={<BulkOrderPage />} />
                <Route path="account" element={<AccountPage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="orders/:orderId/invoices/:invoiceId" element={<PortalInvoicePage />} />
                <Route path="invoice/:id" element={<PortalInvoicePage />} />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
