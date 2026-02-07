import { useState } from 'react';
import { useDiscounts, useCreateDiscount, useUpdateDiscount, useDeleteDiscount } from '@/hooks/useConfig';
import { formatCurrency } from '@/lib/utils';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import type { Discount } from '@/types';

const emptyForm = { name: '', code: '', type: 'percentage' as const, amount: 0, limitUsage: false, maxUsage: undefined as number | undefined, minPurchase: undefined as number | undefined };

export default function DiscountsPage() {
  const { data: discounts, isLoading } = useDiscounts();
  const createMutation = useCreateDiscount();
  const updateMutation = useUpdateDiscount();
  const deleteMutation = useDeleteDiscount();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditId(null); setForm(emptyForm); setOpen(true); };
  const openEdit = (d: Discount) => {
    setEditId(d.id);
    setForm({ name: d.name, code: d.code, type: d.type, amount: d.amount, limitUsage: d.limitUsage, maxUsage: d.maxUsage, minPurchase: d.minPurchase });
    setOpen(true);
  };

  const handleSave = async () => {
    if (editId) { await updateMutation.mutateAsync({ id: editId, data: form }); }
    else { await createMutation.mutateAsync(form); }
    setOpen(false);
  };

  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (d: Discount) => <span className="font-medium">{d.name}</span> },
    { key: 'code', header: 'Code', render: (d: Discount) => <code className="text-xs bg-muted px-1.5 py-0.5 rounded">{d.code}</code> },
    { key: 'type', header: 'Type', render: (d: Discount) => <span className="capitalize">{d.type}</span> },
    { key: 'amount', header: 'Amount', render: (d: Discount) => d.type === 'percentage' ? `${d.amount}%` : formatCurrency(d.amount) },
    { key: 'usage', header: 'Usage', render: (d: Discount) => d.limitUsage ? `${d.currentUsage}/${d.maxUsage}` : `${d.currentUsage} (unlimited)` },
    { key: 'actions', header: '', render: (d: Discount) => (
      <div className="flex gap-1 justify-end">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); openEdit(d); }}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={(e) => { e.stopPropagation(); deleteMutation.mutate(d.id); }}><Trash2 className="h-4 w-4" /></Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Discounts" subtitle={`${discounts?.length || 0} discounts`} actions={<Button size="sm" onClick={openNew}><Plus className="h-4 w-4 mr-1" />New Discount</Button>} />

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable columns={columns} data={discounts || []} keyExtractor={d => String(d.id)} emptyMessage="No discounts" />
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editId ? 'Edit' : 'New'} Discount</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div className="space-y-2"><Label>Code</Label><Input value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Type</Label>
                <Select value={form.type} onValueChange={v => setForm({ ...form, type: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="percentage">Percentage</SelectItem><SelectItem value="fixed">Fixed</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>Amount</Label><Input type="number" step="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: parseFloat(e.target.value) || 0 })} /></div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2"><Switch checked={form.limitUsage} onCheckedChange={v => setForm({ ...form, limitUsage: v })} /><Label>Limit Usage</Label></div>
              {form.limitUsage && <div className="space-y-2 flex-1"><Label>Max Usage</Label><Input type="number" value={form.maxUsage || ''} onChange={e => setForm({ ...form, maxUsage: parseInt(e.target.value) || undefined })} /></div>}
            </div>
            <div className="space-y-2"><Label>Min Purchase Amount</Label><Input type="number" step="0.01" value={form.minPurchase || ''} onChange={e => setForm({ ...form, minPurchase: parseFloat(e.target.value) || undefined })} /></div>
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
