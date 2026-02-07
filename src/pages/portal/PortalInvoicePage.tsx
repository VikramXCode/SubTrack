import { useParams, useNavigate } from 'react-router-dom';
import { useInvoice, usePayInvoice } from '@/hooks/useInvoices';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { Loader2, ArrowLeft, CreditCard, Download, FileText } from 'lucide-react';

export default function PortalInvoicePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const invoiceId = Number(id);
  const { data: invoice, isLoading } = useInvoice(invoiceId);
  const payMutation = usePayInvoice();

  if (isLoading || !invoice) {
    return <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Orders
      </Button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <FileText className="h-6 w-6" /> {invoice.number}
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <StatusBadge status={invoice.state} />
            <span className="text-sm text-muted-foreground">Issued: {new Date(invoice.invoiceDate).toLocaleDateString()}</span>
            {invoice.dueDate && <span className="text-sm text-muted-foreground">Due: {new Date(invoice.dueDate).toLocaleDateString()}</span>}
          </div>
        </div>
        {invoice.state === 'confirmed' && (
          <Button onClick={() => payMutation.mutate({ id: invoiceId })} disabled={payMutation.isPending}>
            {payMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <CreditCard className="h-4 w-4 mr-2" />}
            Pay Now
          </Button>
        )}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Invoice Lines</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground text-left">
                <th className="pb-2 font-medium">Item</th>
                <th className="pb-2 font-medium text-right">Qty</th>
                <th className="pb-2 font-medium text-right">Unit Price</th>
                <th className="pb-2 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lines?.map(line => (
                <tr key={line.id} className="border-b last:border-0">
                  <td className="py-3">{line.product?.name || '-'}</td>
                  <td className="py-3 text-right">{line.quantity}</td>
                  <td className="py-3 text-right">{formatCurrency(line.unitPrice)}</td>
                  <td className="py-3 text-right font-medium">{formatCurrency(line.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 pt-4 border-t space-y-1 text-right">
            <div className="flex justify-end gap-8 text-sm"><span className="text-muted-foreground">Untaxed</span><span>{formatCurrency(invoice.untaxedAmount)}</span></div>
            <div className="flex justify-end gap-8 text-sm"><span className="text-muted-foreground">Tax</span><span>{formatCurrency(invoice.taxAmount)}</span></div>
            <div className="flex justify-end gap-8 text-lg font-bold pt-1 border-t"><span>Total</span><span>{formatCurrency(invoice.total)}</span></div>
            {invoice.amountPaid > 0 && <div className="flex justify-end gap-8 text-sm text-emerald-600"><span>Paid</span><span>{formatCurrency(invoice.amountPaid)}</span></div>}
            {invoice.amountDue > 0 && <div className="flex justify-end gap-8 text-sm font-semibold text-destructive"><span>Due</span><span>{formatCurrency(invoice.amountDue)}</span></div>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
