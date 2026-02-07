import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  useSubscription, useCreateSubscription, useUpdateSubscription,
  useSendSubscription, useConfirmSubscription, useCreateInvoiceFromSubscription,
  useRenewSubscription, useCancelSubscription, useCloseSubscription,
} from '@/hooks/useSubscriptions';
import { useContacts } from '@/hooks/useContacts';
import { useProducts } from '@/hooks/useProducts';
import { useRecurringPlans, usePaymentTerms } from '@/hooks/useConfig';
import { PageHeader } from '@/components/ui/page-header';
import { FormSection, FormRow } from '@/components/ui/form-section';
import { StateBar } from '@/components/ui/state-bar';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Send, CheckCircle, FileText, RefreshCw, X, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { FormPageSkeleton } from '@/components/ui/loading-skeletons';
import type { Subscription } from '@/types';

const subStates = [
  { key: 'draft', label: 'Draft' },
  { key: 'quotation_sent', label: 'Quotation Sent' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'cancelled', label: 'Cancelled' },
  { key: 'closed', label: 'Closed' },
];

export default function SubscriptionFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const subId = isNew ? undefined : Number(id);

  const { data: existing, isLoading } = useSubscription(subId);
  const { data: contacts } = useContacts();
  const { data: products } = useProducts();
  const { data: plans } = useRecurringPlans();
  const { data: paymentTerms } = usePaymentTerms();

  const createMutation = useCreateSubscription();
  const updateMutation = useUpdateSubscription();
  const sendMutation = useSendSubscription();
  const confirmMutation = useConfirmSubscription();
  const createInvMutation = useCreateInvoiceFromSubscription();
  const renewMutation = useRenewSubscription();
  const cancelMutation = useCancelSubscription();
  const closeMutation = useCloseSubscription();

  const [form, setForm] = useState({
    customerId: undefined as number | undefined,
    recurringPlanId: undefined as number | undefined,
    paymentTermId: undefined as number | undefined,
    startDate: '', nextInvoiceDate: '',
    orderLines: [] as { productId: number; quantity: number; unitPrice: number; discount: number }[],
  });

  useEffect(() => {
    if (existing) {
      setForm({
        customerId: existing.customerId,
        recurringPlanId: existing.recurringPlanId,
        paymentTermId: existing.paymentTermId,
        startDate: existing.startDate?.slice(0, 10) || '',
        nextInvoiceDate: existing.nextInvoiceDate?.slice(0, 10) || '',
        orderLines: existing.orderLines.map(l => ({
          productId: l.productId,
          quantity: l.quantity,
          unitPrice: l.unitPrice,
          discount: l.discount || 0,
        })),
      });
    }
  }, [existing]);

  const handleSave = async () => {
    if (!form.customerId) { toast.error('Customer is required'); return; }
    if (form.orderLines.length === 0) { toast.error('At least one order line is required'); return; }
    try {
      if (isNew) {
        const result = await createMutation.mutateAsync(form);
        toast.success('Subscription created');
        navigate(`/backend/subscriptions/${result.id}`, { replace: true });
      } else {
        await updateMutation.mutateAsync({ id: subId!, data: form });
        toast.success('Subscription updated');
      }
    } catch {}
  };

  const isDraft = !existing || existing.state === 'draft';
  const state = existing?.state || 'draft';

  if (isLoading && !isNew) {
    return <FormPageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={isNew ? 'New Subscription' : existing?.number || 'Subscription'}
        backLink="/backend/subscriptions"
        actions={
          <div className="flex gap-2 flex-wrap">
            {isDraft && (
              <>
                <Button variant="outline" onClick={() => navigate('/backend/subscriptions')}>Discard</Button>
                <Button onClick={handleSave} disabled={createMutation.isPending || updateMutation.isPending}>
                  {(createMutation.isPending || updateMutation.isPending) && <Loader2 className="h-4 w-4 mr-1 animate-spin" />}
                  Save
                </Button>
              </>
            )}
            {existing && state === 'draft' && (
              <Button variant="secondary" onClick={() => sendMutation.mutate(subId!)} disabled={sendMutation.isPending}>
                <Send className="h-4 w-4 mr-1" /> Send Quotation
              </Button>
            )}
            {existing && state === 'quotation_sent' && (
              <Button onClick={() => confirmMutation.mutate(subId!)} disabled={confirmMutation.isPending}>
                <CheckCircle className="h-4 w-4 mr-1" /> Confirm
              </Button>
            )}
            {existing && state === 'confirmed' && (
              <>
                <Button variant="secondary" onClick={() => createInvMutation.mutate(subId!)} disabled={createInvMutation.isPending}>
                  <FileText className="h-4 w-4 mr-1" /> Create Invoice
                </Button>
                <Button variant="secondary" onClick={() => renewMutation.mutate(subId!)} disabled={renewMutation.isPending}>
                  <RefreshCw className="h-4 w-4 mr-1" /> Renew
                </Button>
                <Button variant="outline" onClick={() => closeMutation.mutate(subId!)} disabled={closeMutation.isPending}>
                  <Lock className="h-4 w-4 mr-1" /> Close
                </Button>
              </>
            )}
            {existing && ['draft', 'quotation_sent', 'confirmed'].includes(state) && (
              <Button variant="destructive" onClick={() => cancelMutation.mutate(subId!)} disabled={cancelMutation.isPending}>
                <X className="h-4 w-4 mr-1" /> Cancel
              </Button>
            )}
          </div>
        }
      />

      {existing && (
        <StateBar items={subStates} currentState={state} />
      )}

      <FormSection title="Subscription Details">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Customer</Label>
            <Select value={form.customerId ? String(form.customerId) : ''} onValueChange={v => setForm({ ...form, customerId: Number(v) })} disabled={!isDraft}>
              <SelectTrigger><SelectValue placeholder="Select customer" /></SelectTrigger>
              <SelectContent>
                {contacts?.filter(c => c.type === 'customer').map(c => <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Recurring Plan</Label>
            <Select value={form.recurringPlanId ? String(form.recurringPlanId) : ''} onValueChange={v => setForm({ ...form, recurringPlanId: Number(v) })} disabled={!isDraft}>
              <SelectTrigger><SelectValue placeholder="Select plan" /></SelectTrigger>
              <SelectContent>
                {plans?.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Payment Term</Label>
            <Select value={form.paymentTermId ? String(form.paymentTermId) : ''} onValueChange={v => setForm({ ...form, paymentTermId: Number(v) })} disabled={!isDraft}>
              <SelectTrigger><SelectValue placeholder="Select payment term" /></SelectTrigger>
              <SelectContent>
                {paymentTerms?.map(pt => <SelectItem key={pt.id} value={String(pt.id)}>{pt.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 mt-4">
          <div className="space-y-2">
            <Label>Start Date</Label>
            <Input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} disabled={!isDraft} />
          </div>
          <div className="space-y-2">
            <Label>Next Invoice Date</Label>
            <Input type="date" value={form.nextInvoiceDate} onChange={e => setForm({ ...form, nextInvoiceDate: e.target.value })} disabled={!isDraft} />
          </div>
        </div>
      </FormSection>

      <Card>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">Order Lines</CardTitle>
          {isDraft && (
            <Button size="sm" variant="outline" onClick={() => setForm({
              ...form,
              orderLines: [...form.orderLines, { productId: 0, quantity: 1, unitPrice: 0, discount: 0 }]
            })}>Add Line</Button>
          )}
        </CardHeader>
        <CardContent>
          {form.orderLines.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-6">No order lines</p>
          ) : (
            <div className="space-y-3">
              {form.orderLines.map((line, idx) => (
                <div key={idx} className="grid grid-cols-5 gap-3 items-end">
                  <div className="space-y-1 col-span-2">
                    <Label className="text-xs">Product</Label>
                    <Select value={line.productId ? String(line.productId) : ''} onValueChange={v => {
                      const prod = products?.find(p => p.id === Number(v));
                      const newLines = [...form.orderLines];
                      newLines[idx] = { ...line, productId: Number(v), unitPrice: prod?.salesPrice || 0 };
                      setForm({ ...form, orderLines: newLines });
                    }} disabled={!isDraft}>
                      <SelectTrigger><SelectValue placeholder="Product" /></SelectTrigger>
                      <SelectContent>
                        {products?.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Qty</Label>
                    <Input type="number" min={1} value={line.quantity} onChange={e => {
                      const newLines = [...form.orderLines]; newLines[idx] = { ...line, quantity: parseInt(e.target.value) || 1 };
                      setForm({ ...form, orderLines: newLines });
                    }} disabled={!isDraft} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Unit Price</Label>
                    <Input type="number" step="0.01" value={line.unitPrice} onChange={e => {
                      const newLines = [...form.orderLines]; newLines[idx] = { ...line, unitPrice: parseFloat(e.target.value) || 0 };
                      setForm({ ...form, orderLines: newLines });
                    }} disabled={!isDraft} />
                  </div>
                  <div className="flex gap-2 items-end">
                    <div className="space-y-1 flex-1">
                      <Label className="text-xs">Discount %</Label>
                      <Input type="number" min={0} max={100} value={line.discount} onChange={e => {
                        const newLines = [...form.orderLines]; newLines[idx] = { ...line, discount: parseFloat(e.target.value) || 0 };
                        setForm({ ...form, orderLines: newLines });
                      }} disabled={!isDraft} />
                    </div>
                    {isDraft && (
                      <Button size="sm" variant="ghost" className="text-destructive" onClick={() => {
                        setForm({ ...form, orderLines: form.orderLines.filter((_, i) => i !== idx) });
                      }}>×</Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {existing && existing.invoices && existing.invoices.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Invoices ({existing.invoices.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={[
                { key: 'name' as const, header: 'Invoice', render: (i: any) => i.name },
                { key: 'state' as const, header: 'Status', render: (i: any) => <span className="capitalize">{i.state}</span> },
                { key: 'createdAt' as const, header: 'Date', render: (i: any) => new Date(i.createdAt).toLocaleDateString() },
              ]}
              data={existing.invoices}
              keyExtractor={i => String(i.id)}
              onRowClick={(i) => navigate(`/backend/invoices/${i.id}`)}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
