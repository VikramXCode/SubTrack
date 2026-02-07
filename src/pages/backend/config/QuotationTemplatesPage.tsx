import { useState } from 'react';
import { useQuotationTemplates, useCreateQuotationTemplate, useUpdateQuotationTemplate, useDeleteQuotationTemplate, useRecurringPlans } from '@/hooks/useConfig';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import type { QuotationTemplate } from '@/types';

const emptyForm = { name: '', validityDays: 30, recurringPlanId: undefined as number | undefined, lastForever: false };

export default function QuotationTemplatesPage() {
  const { data: templates, isLoading } = useQuotationTemplates();
  const { data: plans } = useRecurringPlans();
  const createMutation = useCreateQuotationTemplate();
  const updateMutation = useUpdateQuotationTemplate();
  const deleteMutation = useDeleteQuotationTemplate();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditId(null); setForm(emptyForm); setOpen(true); };
  const openEdit = (qt: QuotationTemplate) => {
    setEditId(qt.id);
    setForm({ name: qt.name, validityDays: qt.validityDays, recurringPlanId: qt.recurringPlanId, lastForever: qt.lastForever });
    setOpen(true);
  };

  const handleSave = async () => {
    if (editId) { await updateMutation.mutateAsync({ id: editId, data: form }); }
    else { await createMutation.mutateAsync(form); }
    setOpen(false);
  };

  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (qt: QuotationTemplate) => <span className="font-medium">{qt.name}</span> },
    { key: 'validityDays', header: 'Validity (days)' },
    { key: 'recurringPlan', header: 'Recurring Plan', render: (qt: QuotationTemplate) => qt.recurringPlan?.name || '-' },
    { key: 'lastForever', header: 'Lasts Forever', render: (qt: QuotationTemplate) => qt.lastForever ? 'Yes' : 'No' },
    { key: 'actions', header: '', render: (qt: QuotationTemplate) => (
      <div className="flex gap-1 justify-end">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); openEdit(qt); }}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={(e) => { e.stopPropagation(); deleteMutation.mutate(qt.id); }}><Trash2 className="h-4 w-4" /></Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Quotation Templates" subtitle={`${templates?.length || 0} templates`} actions={<Button size="sm" onClick={openNew}><Plus className="h-4 w-4 mr-1" />New Template</Button>} />

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <DataTable columns={columns} data={templates || []} keyExtractor={t => String(t.id)} emptyMessage="No quotation templates" />
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editId ? 'Edit' : 'New'} Quotation Template</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Validity Days</Label><Input type="number" min={1} value={form.validityDays} onChange={e => setForm({ ...form, validityDays: parseInt(e.target.value) || 30 })} /></div>
              <div className="space-y-2"><Label>Recurring Plan</Label>
                <Select value={form.recurringPlanId ? String(form.recurringPlanId) : ''} onValueChange={v => setForm({ ...form, recurringPlanId: v ? Number(v) : undefined })}>
                  <SelectTrigger><SelectValue placeholder="Select plan" /></SelectTrigger>
                  <SelectContent>{plans?.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-2"><Switch checked={form.lastForever} onCheckedChange={v => setForm({ ...form, lastForever: v })} /><Label>Lasts Forever</Label></div>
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
