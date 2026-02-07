import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '@/hooks/useProducts';
import { useCartContext } from '@/context/CartContext';
import { useRecurringPlans } from '@/hooks/useConfig';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, ShoppingCart, ArrowLeft, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = Number(id);
  const { data: product, isLoading } = useProduct(productId);
  const { data: plans } = useRecurringPlans();
  const { addItem } = useCartContext();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState<number | undefined>();
  const [selectedPlanId, setSelectedPlanId] = useState<number | undefined>();
  const [adding, setAdding] = useState(false);

  if (isLoading || !product) {
    return <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await addItem(product, quantity, selectedPlanId, selectedVariantId);
      toast.success('Added to cart');
    } catch {
      // handled by CartContext
    } finally {
      setAdding(false);
    }
  };

  const selectedVariant = product.variants?.find(v => v.id === selectedVariantId);
  const calculatedPrice = product.salesPrice + (selectedVariant?.extraPrice || 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="h-80 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
          <ShoppingCart className="h-24 w-24 text-primary/20" />
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-xs uppercase tracking-wide text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{product.type}</span>
            <h1 className="text-3xl font-bold mt-3">{product.name}</h1>
            {product.description && <p className="text-muted-foreground mt-2">{product.description}</p>}
          </div>

          <div className="text-3xl font-bold">{formatCurrency(calculatedPrice)}</div>

          <div className="space-y-4">
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2">
                <Label>Variant</Label>
                <Select value={selectedVariantId ? String(selectedVariantId) : ''} onValueChange={v => setSelectedVariantId(v ? Number(v) : undefined)}>
                  <SelectTrigger><SelectValue placeholder="Select variant" /></SelectTrigger>
                  <SelectContent>
                    {product.variants.map(v => (
                      <SelectItem key={v.id} value={String(v.id)}>
                        {v.attribute?.name}: {v.attributeValue?.value} {v.extraPrice > 0 && `(+${formatCurrency(v.extraPrice)})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {product.recurringPrices && product.recurringPrices.length > 0 && (
              <div className="space-y-2">
                <Label>Recurring Plan</Label>
                <Select value={selectedPlanId ? String(selectedPlanId) : ''} onValueChange={v => setSelectedPlanId(v ? Number(v) : undefined)}>
                  <SelectTrigger><SelectValue placeholder="One-time" /></SelectTrigger>
                  <SelectContent>
                    {product.recurringPrices.map(rp => (
                      <SelectItem key={rp.id} value={String(rp.recurringPlanId)}>
                        {rp.recurringPlan?.name || `Plan #${rp.recurringPlanId}`} - {formatCurrency(rp.price)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label>Quantity</Label>
              <Input type="number" min={1} value={quantity} onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} className="w-24" />
            </div>

            <Button size="lg" className="w-full" onClick={handleAddToCart} disabled={adding}>
              {adding ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <ShoppingCart className="h-5 w-5 mr-2" />}
              Add to Cart - {formatCurrency(calculatedPrice * quantity)}
            </Button>
          </div>
        </div>
      </div>

      {product.tax && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-emerald-500" />
              Tax: {product.tax.name} ({product.tax.computation === 'percentage' ? `${product.tax.amount}%` : `$${product.tax.amount}`})
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
