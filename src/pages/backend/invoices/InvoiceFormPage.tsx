import { useParams, useNavigate } from 'react-router-dom';
import { useInvoice, useConfirmInvoice, useCancelInvoice, useResetInvoiceToDraft, usePayInvoice } from '@/hooks/useInvoices';
import { formatCurrency } from '@/lib/utils';
import { PageHeader } from '@/components/ui/page-header';
import { FormSection } from '@/components/ui/form-section';
import { StateBar } from '@/components/ui/state-bar';
import { DataTable } from '@/components/ui/data-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, X, RotateCcw, CreditCard } from 'lucide-react';

const invoiceStates = [
  { key: 'draft', label: 'Draft' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'paid', label: 'Paid' },
  { key: 'cancelled', label: 'Cancelled' },
];

export default function InvoiceFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const invoiceId = Number(id);

  const { data: invoice, isLoading } = useInvoice(invoiceId);
  const confirmMutation = useConfirmInvoice();
  const cancelMutation = useCancelInvoice();
  const resetMutation = useResetInvoiceToDraft();
  const payMutation = usePayInvoice();

  if (isLoading || !invoice) {
    return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  }

  const state = invoice.state;

  return (
    <div className="space-y-6">
      <PageHeader
        title={invoice.number}
        backLink="/backend/invoices"
        actions={
          <div className="flex gap-2 flex-wrap">
            {state === 'draft' && (
              <Button onClick={() => confirmMutation.mutate(invoiceId)} disabled={confirmMutation.isPending}>
                <CheckCircle className="h-4 w-4 mr-1" /> Confirm
              </Button>
            )}
            {state === 'confirmed' && (
              <>
                <Button onClick={() => payMutation.mutate({ id: invoiceId })} disabled={payMutation.isPending}>
                  <CreditCard className="h-4 w-4 mr-1" /> Register Payment
                </Button>
                <Button variant="outline" onClick={() => resetMutation.mutate(invoiceId)} disabled={resetMutation.isPending}>
                  <RotateCcw className="h-4 w-4 mr-1" /> Reset to Draft
                </Button>
              </>
            )}
            {['draft', 'confirmed'].includes(state) && (
              <Button variant="destructive" onClick={() => cancelMutation.mutate(invoiceId)} disabled={cancelMutation.isPending}>
                <X className="h-4 w-4 mr-1" /> Cancel
              </Button>
            )}
          </div>
        }
      />

      <StateBar items={invoiceStates} currentState={state} />

      <FormSection title="Invoice Information">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Invoice Number</p>
            <p className="font-medium mt-0.5">{invoice.number}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Status</p>
            <p className="font-medium mt-0.5 capitalize">{state}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Invoice Date</p>
            <p className="font-medium mt-0.5">{new Date(invoice.invoiceDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Due Date</p>
            <p className="font-medium mt-0.5">{invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : '-'}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Customer</p>
            <p className="font-medium mt-0.5">{invoice.customer?.name || '-'}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Subscription</p>
            <p className="font-medium mt-0.5">{invoice.subscription?.number || '-'}</p>
          </div>
          {invoice.paymentMethod && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Payment Method</p>
              <p className="font-medium mt-0.5 capitalize">{invoice.paymentMethod}</p>
            </div>
          )}
          {invoice.paymentDate && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Payment Date</p>
              <p className="font-medium mt-0.5">{new Date(invoice.paymentDate).toLocaleDateString()}</p>
            </div>
          )}
        </div>
      </FormSection>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Invoice Lines</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={[
              { key: 'product', header: 'Product', render: (l: any) => l.product?.name || '-' },
              { key: 'quantity', header: 'Qty' },
              { key: 'unitPrice', header: 'Unit Price', render: (l: any) => formatCurrency(l.unitPrice) },
              { key: 'discountAmount', header: 'Discount', render: (l: any) => l.discountAmount ? formatCurrency(l.discountAmount) : '-' },
              { key: 'amount', header: 'Amount', render: (l: any) => formatCurrency(l.amount) },
            ]}
            data={invoice.lines || []}
            keyExtractor={l => String(l.id)}
            emptyMessage="No lines"
          />
          <div className="flex justify-end mt-4 pt-4 border-t">
            <div className="text-right space-y-1">
              <div className="flex gap-8 text-sm text-muted-foreground">
                <span>Untaxed</span><span>{formatCurrency(invoice.untaxedAmount)}</span>
              </div>
              <div className="flex gap-8 text-sm text-muted-foreground">
                <span>Tax</span><span>{formatCurrency(invoice.taxAmount)}</span>
              </div>
              <div className="flex gap-8 text-lg font-bold pt-1 border-t">
                <span>Total</span><span>{formatCurrency(invoice.total)}</span>
              </div>
              {invoice.amountPaid > 0 && (
                <div className="flex gap-8 text-sm text-emerald-600">
                  <span>Paid</span><span>{formatCurrency(invoice.amountPaid)}</span>
                </div>
              )}
              {invoice.amountDue > 0 && (
                <div className="flex gap-8 text-sm font-semibold text-destructive">
                  <span>Amount Due</span><span>{formatCurrency(invoice.amountDue)}</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
