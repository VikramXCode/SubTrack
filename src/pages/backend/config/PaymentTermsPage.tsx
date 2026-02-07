import { useState } from 'react';
import { usePaymentTerms, useCreatePaymentTerm, useUpdatePaymentTerm, useDeletePaymentTerm } from '@/hooks/useConfig';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import type { PaymentTerm } from '@/types';

const emptyForm = { name: '', dueDays: 30, earlyDiscountAmount: undefined as number | undefined, earlyDiscountType: undefined as string | undefined };

export default function PaymentTermsPage() {
  const { data: terms, isLoading } = usePaymentTerms();
  const createMutation = useCreatePaymentTerm();
  const updateMutation = useUpdatePaymentTerm();
  const deleteMutation = useDeletePaymentTerm();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditId(null); setForm(emptyForm); setOpen(true); };
  const openEdit = (pt: PaymentTerm) => { setEditId(pt.id); setForm({ name: pt.name, dueDays: pt.dueDays, earlyDiscountAmount: pt.earlyDiscountAmount, earlyDiscountType: pt.earlyDiscountType }); setOpen(true); };

  const handleSave = async () => {
    if (editId) { await updateMutation.mutateAsync({ id: editId, data: form }); }
    else { await createMutation.mutateAsync(form); }
    setOpen(false);
  };

  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (pt: PaymentTerm) => <span className="font-medium">{pt.name}</span> },
    { key: 'dueDays', header: 'Due Days' },
    { key: 'earlyDiscount', header: 'Early Discount', render: (pt: PaymentTerm) => pt.earlyDiscountAmount ? `${pt.earlyDiscountAmount}${pt.earlyDiscountType === 'percentage' ? '%' : '₹'}` : '-' },
    { key: 'actions', header: '', render: (pt: PaymentTerm) => (
      <div className="flex gap-1 justify-end">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); openEdit(pt); }}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={(e) => { e.stopPropagation(); deleteMutation.mutate(pt.id); }}><Trash2 className="h-4 w-4" /></Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Payment Terms" subtitle={`${terms?.length || 0} terms`} actions={<Button size="sm" onClick={openNew}><Plus className="h-4 w-4 mr-1" />New Term</Button>} />

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable columns={columns} data={terms || []} keyExtractor={t => String(t.id)} emptyMessage="No payment terms" />
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editId ? 'Edit' : 'New'} Payment Term</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-2"><Label>Due Days</Label><Input type="number" min={0} value={form.dueDays} onChange={e => setForm({ ...form, dueDays: parseInt(e.target.value) || 0 })} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={createMutation.isPending || updateMutation.isPending}>{(createMutation.isPending || updateMutation.isPending) && <Loader2 className="h-4 w-4 mr-1 animate-spin" />}Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
