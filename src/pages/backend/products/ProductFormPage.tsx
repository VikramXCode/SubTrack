import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct, useCreateProduct, useUpdateProduct } from '@/hooks/useProducts';
import { useTaxes, useRecurringPlans } from '@/hooks/useConfig';
import { PageHeader } from '@/components/ui/page-header';
import { FormSection, FormRow } from '@/components/ui/form-section';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { productSchema } from '@/lib/validations';
import { FormPageSkeleton } from '@/components/ui/loading-skeletons';

export default function ProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const productId = isNew ? undefined : Number(id);

  const { data: existingProduct, isLoading } = useProduct(productId);
  const { data: taxes } = useTaxes();
  const { data: plans } = useRecurringPlans();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();

  const [form, setForm] = useState({ name: '', type: 'service' as const, salesPrice: 0, costPrice: 0, taxId: undefined as number | undefined, defaultRecurringPlanId: undefined as number | undefined, description: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (existingProduct) {
      setForm({
        name: existingProduct.name,
        type: existingProduct.type,
        salesPrice: existingProduct.salesPrice,
        costPrice: existingProduct.costPrice,
        taxId: existingProduct.taxId,
        defaultRecurringPlanId: existingProduct.defaultRecurringPlanId,
        description: existingProduct.description || '',
      });
    }
  }, [existingProduct]);

  const handleSave = async () => {
    setErrors({});
    const result = productSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      toast.error('Please fix validation errors');
      return;
    }
    try {
      if (isNew) {
        await createMutation.mutateAsync(form);
        toast.success('Product created');
      } else {
        await updateMutation.mutateAsync({ id: productId!, data: form });
        toast.success('Product updated');
      }
      navigate('/backend/products');
    } catch {}
  };

  if (isLoading && !isNew) {
    return <FormPageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={isNew ? 'New Product' : form.name || 'Product'}
        backLink="/backend/products"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/backend/products')}>Discard</Button>
            <Button onClick={handleSave} disabled={createMutation.isPending || updateMutation.isPending}>
              {(createMutation.isPending || updateMutation.isPending) && <Loader2 className="h-4 w-4 mr-1 animate-spin" />}
              Save
            </Button>
          </div>
        }
      />

      <FormSection title="Product Information">
        <FormRow>
          <div className="space-y-2">
            <Label>Product Name *</Label>
            <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Product name" className={errors.name ? 'border-destructive' : ''} />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={form.type} onValueChange={v => setForm({ ...form, type: v as 'service' | 'goods' })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="service">Service</SelectItem>
                <SelectItem value="goods">Goods</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </FormRow>
        <FormRow>
          <div className="space-y-2">
            <Label>Sales Price</Label>
            <Input type="number" step="0.01" value={form.salesPrice} onChange={e => setForm({ ...form, salesPrice: parseFloat(e.target.value) || 0 })} />
          </div>
          <div className="space-y-2">
            <Label>Cost Price</Label>
            <Input type="number" step="0.01" value={form.costPrice} onChange={e => setForm({ ...form, costPrice: parseFloat(e.target.value) || 0 })} />
          </div>
          <div className="space-y-2">
            <Label>Tax</Label>
            <Select value={form.taxId ? String(form.taxId) : ''} onValueChange={v => setForm({ ...form, taxId: v ? Number(v) : undefined })}>
              <SelectTrigger><SelectValue placeholder="Select tax" /></SelectTrigger>
              <SelectContent>
                {taxes?.map(t => <SelectItem key={t.id} value={String(t.id)}>{t.name} ({t.computation === 'percentage' ? `${t.amount}%` : `$${t.amount}`})</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Default Recurring Plan</Label>
            <Select value={form.defaultRecurringPlanId ? String(form.defaultRecurringPlanId) : ''} onValueChange={v => setForm({ ...form, defaultRecurringPlanId: v ? Number(v) : undefined })}>
              <SelectTrigger><SelectValue placeholder="Select plan (optional)" /></SelectTrigger>
              <SelectContent>
                {plans?.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.name} ({p.billingPeriod} {p.billingInterval})</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </FormRow>
        <div className="space-y-2">
          <Label>Description</Label>
          <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Product description" rows={3} />
        </div>
      </FormSection>

      {existingProduct && (
        <Tabs defaultValue="variants">
          <TabsList>
            <TabsTrigger value="variants">Variants ({existingProduct.variants?.length || 0})</TabsTrigger>
            <TabsTrigger value="prices">Recurring Prices ({existingProduct.recurringPrices?.length || 0})</TabsTrigger>
          </TabsList>
          <TabsContent value="variants">
            <DataTable
              columns={[
                { key: 'attribute' as const, header: 'Attribute', render: (v: any) => v.attribute?.name || '-' },
                { key: 'attributeValue' as const, header: 'Value', render: (v: any) => v.attributeValue?.value || '-' },
                { key: 'extraPrice' as const, header: 'Extra Price', render: (v: any) => `$${v.extraPrice.toFixed(2)}` },
              ]}
              data={existingProduct.variants || []}
              keyExtractor={v => String(v.id)}
              emptyMessage="No variants"
            />
          </TabsContent>
          <TabsContent value="prices">
            <DataTable
              columns={[
                { key: 'recurringPlan' as const, header: 'Plan', render: (rp: any) => rp.recurringPlan?.name || '-' },
                { key: 'price' as const, header: 'Price', render: (rp: any) => `$${rp.price.toFixed(2)}` },
                { key: 'minQty' as const, header: 'Min Qty' },
              ]}
              data={existingProduct.recurringPrices || []}
              keyExtractor={rp => String(rp.id)}
              emptyMessage="No recurring prices"
            />
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
