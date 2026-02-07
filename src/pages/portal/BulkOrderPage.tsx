import { useState } from 'react';
import { useQuotationRequests } from '@/hooks/useQuotationRequests';
import { useProducts } from '@/hooks/useProducts';
import { useContacts } from '@/hooks/useContacts';
import { PageHeader } from '@/components/ui/page-header';
import { FormSection, FormRow } from '@/components/ui/form-section';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Send, Clock, CheckCircle, XCircle, MessageSquare } from 'lucide-react';
import { Card } from '@/components/ui/card';

const statusConfig = {
  pending: { label: 'Pending', variant: 'secondary' as const, icon: Clock },
  quoted: { label: 'Quoted', variant: 'default' as const, icon: MessageSquare },
  accepted: { label: 'Accepted', variant: 'default' as const, icon: CheckCircle },
  rejected: { label: 'Rejected', variant: 'destructive' as const, icon: XCircle },
  negotiating: { label: 'Negotiating', variant: 'outline' as const, icon: MessageSquare },
};

export default function BulkOrderPage() {
  const { data: products } = useProducts();
  const { data: contacts } = useContacts();
  const { 
    quotationRequests, 
    loading, 
    createQuotationRequest, 
    updateQuotationStatus 
  } = useQuotationRequests();

  const [form, setForm] = useState({
    productId: '',
    contactId: '',
    quantity: 1,
    requestedPrice: '',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createQuotationRequest({
        productId: Number(form.productId),
        contactId: form.contactId ? Number(form.contactId) : undefined,
        quantity: form.quantity,
        requestedPrice: form.requestedPrice ? parseFloat(form.requestedPrice) : undefined,
        notes: form.notes,
      });
      // Reset form
      setForm({
        productId: '',
        contactId: '',
        quantity: 1,
        requestedPrice: '',
        notes: '',
      });
    } catch {
      // Error handled by hook
    } finally {
      setSubmitting(false);
    }
  };

  const handleAccept = async (id: number) => {
    await updateQuotationStatus(id, 'accepted');
  };

  const handleReject = async (id: number) => {
    await updateQuotationStatus(id, 'rejected');
  };

  const handleNegotiate = async (id: number, newPrice: number) => {
    await updateQuotationStatus(id, 'negotiating', { quotedPrice: newPrice });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bulk Orders & Quotations"
      />

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Request a Quote</h3>
        <form onSubmit={handleSubmit}>
          <FormSection>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Product *</Label>
                <Select value={form.productId} onValueChange={v => setForm({ ...form, productId: v })} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select product" />
                  </SelectTrigger>
                  <SelectContent>
                    {products?.map(p => (
                      <SelectItem key={p.id} value={String(p.id)}>
                        {p.name} (${p.salesPrice.toFixed(2)})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Contact (Optional)</Label>
                <Select value={form.contactId} onValueChange={v => setForm({ ...form, contactId: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select contact" />
                  </SelectTrigger>
                  <SelectContent>
                    {contacts?.map(c => (
                      <SelectItem key={c.id} value={String(c.id)}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Quantity *</Label>
                <Input
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={e => setForm({ ...form, quantity: parseInt(e.target.value) || 1 })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Requested Price (Optional)</Label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="Your target price per unit"
                  value={form.requestedPrice}
                  onChange={e => setForm({ ...form, requestedPrice: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Add any notes or requirements for this quote"
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                rows={3}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={submitting || !form.productId}>
                {submitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                <Send className="h-4 w-4 mr-2" />
                Request Quote
              </Button>
            </div>
          </FormSection>
        </form>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Your Quotation Requests</h3>
        <DataTable
          columns={[
            { 
              key: 'product' as const, 
              header: 'Product', 
              render: (req: any) => req.product?.name || '-' 
            },
            { 
              key: 'quantity' as const, 
              header: 'Quantity',
              render: (req: any) => req.quantity 
            },
            { 
              key: 'requestedPrice' as const, 
              header: 'Requested Price', 
              render: (req: any) => req.requestedPrice ? `$${req.requestedPrice.toFixed(2)}` : '-' 
            },
            { 
              key: 'quotedPrice' as const, 
              header: 'Quoted Price', 
              render: (req: any) => req.quotedPrice ? `$${req.quotedPrice.toFixed(2)}` : '-' 
            },
            { 
              key: 'status' as const, 
              header: 'Status', 
              render: (req: any) => {
                const config = statusConfig[req.status as keyof typeof statusConfig];
                const Icon = config.icon;
                return (
                  <Badge variant={config.variant}>
                    <Icon className="h-3 w-3 mr-1" />
                    {config.label}
                  </Badge>
                );
              }
            },
            { 
              key: 'createdAt' as const, 
              header: 'Date', 
              render: (req: any) => new Date(req.createdAt).toLocaleDateString() 
            },
            {
              key: 'actions' as const,
              header: 'Actions',
              render: (req: any) => (
                <div className="flex gap-2">
                  {req.status === 'quoted' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAccept(req.id)}
                      >
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(req.id)}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              ),
            },
          ]}
          data={quotationRequests}
          keyExtractor={req => String(req.id)}
          emptyMessage="No quotation requests yet"
        />
      </Card>
    </div>
  );
}
