import { useState } from 'react';
import { useAttributes, useCreateAttribute, useUpdateAttribute, useDeleteAttribute, useAddAttributeValue, useDeleteAttributeValue } from '@/hooks/useConfig';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Pencil, Trash2, Loader2, X } from 'lucide-react';
import type { Attribute, AttributeValue } from '@/types';

export default function AttributesPage() {
  const { data: attributes, isLoading } = useAttributes();
  const createMutation = useCreateAttribute();
  const updateMutation = useUpdateAttribute();
  const deleteMutation = useDeleteAttribute();
  const addValueMutation = useAddAttributeValue();
  const deleteValueMutation = useDeleteAttributeValue();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [selectedAttr, setSelectedAttr] = useState<Attribute | null>(null);
  const [newValue, setNewValue] = useState('');
  const [newExtraPrice, setNewExtraPrice] = useState(0);

  const openNew = () => { setEditId(null); setName(''); setOpen(true); };
  const openEdit = (a: Attribute) => { setEditId(a.id); setName(a.name); setOpen(true); };

  const handleSave = async () => {
    if (editId) { await updateMutation.mutateAsync({ id: editId, data: { name } }); }
    else { await createMutation.mutateAsync({ name }); }
    setOpen(false);
  };

  const handleAddValue = async () => {
    if (!selectedAttr || !newValue.trim()) return;
    await addValueMutation.mutateAsync({ attributeId: selectedAttr.id, data: { value: newValue, extraPrice: newExtraPrice } });
    setNewValue('');
    setNewExtraPrice(0);
  };

  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (a: Attribute) => <span className="font-medium">{a.name}</span> },
    { key: 'values', header: 'Values', render: (a: Attribute) => a.values?.length || 0 },
    { key: 'actions', header: '', render: (a: Attribute) => (
      <div className="flex gap-1 justify-end">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); openEdit(a); }}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={(e) => { e.stopPropagation(); deleteMutation.mutate(a.id); }}><Trash2 className="h-4 w-4" /></Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Attributes" subtitle={`${attributes?.length || 0} attributes`} actions={<Button size="sm" onClick={openNew}><Plus className="h-4 w-4 mr-1" />New Attribute</Button>} />

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
          ) : (
            <DataTable
              columns={columns}
              data={attributes || []}
              keyExtractor={a => String(a.id)}
              onRowClick={(a) => setSelectedAttr(a)}
              emptyMessage="No attributes"
            />
          )}
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              {selectedAttr ? `Values for "${selectedAttr.name}"` : 'Select an attribute'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedAttr ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input placeholder="Value" value={newValue} onChange={e => setNewValue(e.target.value)} className="flex-1" />
                  <Input placeholder="Extra ₹" type="number" step="0.01" value={newExtraPrice} onChange={e => setNewExtraPrice(parseFloat(e.target.value) || 0)} className="w-24" />
                  <Button size="sm" onClick={handleAddValue} disabled={addValueMutation.isPending}>
                    {addValueMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  </Button>
                </div>
                <div className="space-y-2">
                  {selectedAttr.values?.map((val: AttributeValue) => (
                    <div key={val.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <div>
                        <span className="font-medium text-sm">{val.value}</span>
                        {val.extraPrice > 0 && <span className="text-xs text-muted-foreground ml-2">+₹{val.extraPrice.toFixed(2)}</span>}
                      </div>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteValueMutation.mutate({ attributeId: selectedAttr.id, valueId: val.id })}>
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                  {(!selectedAttr.values || selectedAttr.values.length === 0) && (
                    <p className="text-center text-sm text-muted-foreground py-4">No values yet</p>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-center text-sm text-muted-foreground py-8">Click an attribute to manage its values</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editId ? 'Edit' : 'New'} Attribute</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Name</Label><Input value={name} onChange={e => setName(e.target.value)} /></div>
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
