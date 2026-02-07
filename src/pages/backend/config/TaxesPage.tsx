import { useState } from 'react';
import { useTaxes, useCreateTax, useUpdateTax, useDeleteTax } from '@/hooks/useConfig';
import { formatCurrency } from '@/lib/utils';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import type { Tax } from '@/types';

const emptyForm = { name: '', amount: 0, computation: 'percentage' as const };

export default function TaxesPage() {
  const { data: taxes, isLoading } = useTaxes();
  const createMutation = useCreateTax();
  const updateMutation = useUpdateTax();
  const deleteMutation = useDeleteTax();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditId(null); setForm(emptyForm); setOpen(true); };
  const openEdit = (t: Tax) => { setEditId(t.id); setForm({ name: t.name, amount: t.amount, computation: t.computation }); setOpen(true); };

  const handleSave = async () => {
    if (editId) { await updateMutation.mutateAsync({ id: editId, data: form }); }
    else { await createMutation.mutateAsync(form); }
    setOpen(false);
  };

  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (t: Tax) => <span className="font-medium">{t.name}</span> },
    { key: 'computation', header: 'Computation', render: (t: Tax) => <span className="capitalize">{t.computation}</span> },
    { key: 'amount', header: 'Amount', render: (t: Tax) => t.computation === 'percentage' ? `${t.amount}%` : formatCurrency(t.amount) },
    { key: 'actions', header: '', render: (t: Tax) => (
      <div className="flex gap-1 justify-end">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); openEdit(t); }}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={(e) => { e.stopPropagation(); deleteMutation.mutate(t.id); }}><Trash2 className="h-4 w-4" /></Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Taxes" subtitle={`${taxes?.length || 0} taxes`} actions={<Button size="sm" onClick={openNew}><Plus className="h-4 w-4 mr-1" />New Tax</Button>} />

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable columns={columns} data={taxes || []} keyExtractor={t => String(t.id)} emptyMessage="No taxes" />
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editId ? 'Edit' : 'New'} Tax</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Computation</Label>
                <Select value={form.computation} onValueChange={v => setForm({ ...form, computation: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="percentage">Percentage</SelectItem><SelectItem value="fixed">Fixed</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>Amount</Label><Input type="number" step="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: parseFloat(e.target.value) || 0 })} /></div>
            </div>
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
