import { useNavigate, Link } from 'react-router-dom';
import { useCartContext } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function CartPage() {
  const { cart, updateQuantity, removeItem, applyDiscount, removeDiscount, subtotal, discountAmount, taxAmount, total } = useCartContext();
  const navigate = useNavigate();
  const [discountCode, setDiscountCode] = useState('');
  const [applyingDiscount, setApplyingDiscount] = useState(false);

  const items = cart?.items || [];

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) return;
    setApplyingDiscount(true);
    try {
      await applyDiscount(discountCode);
      setDiscountCode('');
    } catch {
      // handled by context
    } finally {
      setApplyingDiscount(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Browse our shop to add products to your cart.</p>
        <Button asChild><Link to="/portal/shop">Continue Shopping</Link></Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Shopping Cart ({items.length} items)</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {items.map(item => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-lg bg-primary/5 flex items-center justify-center shrink-0">
                    <ShoppingBag className="h-6 w-6 text-primary/30" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{item.product?.name || `Product #${item.productId}`}</h3>
                    {item.variant && <p className="text-xs text-muted-foreground">{item.variant.attribute?.name}: {item.variant.attributeValue?.value}</p>}
                    {item.recurringPlan && <p className="text-xs text-muted-foreground">{item.recurringPlan.name}</p>}
                    <p className="font-semibold mt-1">{formatCurrency(item.product?.salesPrice || 0)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency((item.product?.salesPrice || 0) * item.quantity)}</p>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeItem(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Discount Code</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {cart?.discount ? (
                <div className="flex items-center justify-between p-2 bg-emerald-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-emerald-600" />
                    <span className="text-sm font-medium text-emerald-700">{cart.discount.code}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="h-7 text-destructive" onClick={() => removeDiscount()}>Remove</Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input placeholder="Enter code" value={discountCode} onChange={e => setDiscountCode(e.target.value)} />
                  <Button size="sm" onClick={handleApplyDiscount} disabled={applyingDiscount}>
                    {applyingDiscount ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Apply'}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
              {discountAmount > 0 && <div className="flex justify-between text-sm"><span className="text-emerald-600">Discount</span><span className="text-emerald-600">-{formatCurrency(discountAmount)}</span></div>}
              {taxAmount > 0 && <div className="flex justify-between text-sm"><span className="text-muted-foreground">Tax</span><span>{formatCurrency(taxAmount)}</span></div>}
              <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>Total</span><span>{formatCurrency(total)}</span></div>
              <Button className="w-full mt-4" size="lg" onClick={() => navigate('/portal/checkout')}>
                Checkout <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
