import { useState } from 'react';
import { useRecurringPlans, useCreateRecurringPlan, useUpdateRecurringPlan, useDeleteRecurringPlan } from '@/hooks/useConfig';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import type { RecurringPlan } from '@/types';

const emptyForm = { name: '', billingPeriodValue: 1, billingPeriodUnit: 'month' as const, closable: false, pausable: false, renewable: true };

export default function RecurringPlansPage() {
  const { data: plans, isLoading } = useRecurringPlans();
  const createMutation = useCreateRecurringPlan();
  const updateMutation = useUpdateRecurringPlan();
  const deleteMutation = useDeleteRecurringPlan();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditId(null); setForm(emptyForm); setOpen(true); };
  const openEdit = (p: RecurringPlan) => {
    setEditId(p.id);
    setForm({ name: p.name, billingPeriodValue: p.billingPeriodValue, billingPeriodUnit: p.billingPeriodUnit, closable: p.closable, pausable: p.pausable, renewable: p.renewable });
    setOpen(true);
  };

  const handleSave = async () => {
    if (editId) { await updateMutation.mutateAsync({ id: editId, data: form }); }
    else { await createMutation.mutateAsync(form); }
    setOpen(false);
  };

  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (p: RecurringPlan) => <span className="font-medium">{p.name}</span> },
    { key: 'billing', header: 'Billing Period', render: (p: RecurringPlan) => `${p.billingPeriodValue} ${p.billingPeriodUnit}(s)` },
    { key: 'closable', header: 'Closable', render: (p: RecurringPlan) => p.closable ? 'Yes' : 'No' },
    { key: 'pausable', header: 'Pausable', render: (p: RecurringPlan) => p.pausable ? 'Yes' : 'No' },
    { key: 'renewable', header: 'Renewable', render: (p: RecurringPlan) => p.renewable ? 'Yes' : 'No' },
    { key: 'actions', header: '', render: (p: RecurringPlan) => (
      <div className="flex gap-1 justify-end">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); openEdit(p); }}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={(e) => { e.stopPropagation(); deleteMutation.mutate(p.id); }}><Trash2 className="h-4 w-4" /></Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Recurring Plans" subtitle={`${plans?.length || 0} plans`} actions={<Button size="sm" onClick={openNew}><Plus className="h-4 w-4 mr-1" />New Plan</Button>} />

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable columns={columns} data={plans || []} keyExtractor={p => String(p.id)} emptyMessage="No recurring plans" />
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editId ? 'Edit' : 'New'} Recurring Plan</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Billing Period</Label><Input type="number" min={1} value={form.billingPeriodValue} onChange={e => setForm({ ...form, billingPeriodValue: parseInt(e.target.value) || 1 })} /></div>
              <div className="space-y-2"><Label>Unit</Label>
                <Select value={form.billingPeriodUnit} onValueChange={v => setForm({ ...form, billingPeriodUnit: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="weeks">Weeks</SelectItem><SelectItem value="month">Month</SelectItem><SelectItem value="year">Year</SelectItem></SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2"><Switch checked={form.closable} onCheckedChange={v => setForm({ ...form, closable: v })} /><Label>Closable</Label></div>
              <div className="flex items-center gap-2"><Switch checked={form.pausable} onCheckedChange={v => setForm({ ...form, pausable: v })} /><Label>Pausable</Label></div>
              <div className="flex items-center gap-2"><Switch checked={form.renewable} onCheckedChange={v => setForm({ ...form, renewable: v })} /><Label>Renewable</Label></div>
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
