import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle, ShoppingBag, CreditCard, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const steps = ['Review', 'Details', 'Confirm'];

export default function CheckoutPage() {
  const { cart, subtotal, discountAmount, taxAmount, total, checkout } = useCartContext();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);

  const items = cart?.items || [];

  const handleCheckout = async () => {
    setLoading(true);
    try {
      await checkout();
      setComplete(true);
    } catch {
      // handled by context
    } finally {
      setLoading(false);
    }
  };

  if (complete) {
    return (
      <div className="max-w-md mx-auto text-center py-16 animate-fade-in">
        <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Order Placed!</h2>
        <p className="text-muted-foreground mb-6">Your subscription has been created successfully. You can track it in your orders.</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => navigate('/portal/orders')}>View Orders</Button>
          <Button variant="outline" onClick={() => navigate('/portal/shop')}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Nothing to checkout</h2>
        <Button onClick={() => navigate('/portal/shop')} className="mt-4">Go to Shop</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Checkout</h1>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <button
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                i === step ? 'bg-primary text-primary-foreground' : i < step ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
              }`}
              onClick={() => i < step && setStep(i)}
            >
              {i < step ? <CheckCircle className="h-4 w-4" /> : <span>{i + 1}</span>}
              {s}
            </button>
            {i < steps.length - 1 && <div className={`h-0.5 w-8 ${i < step ? 'bg-primary' : 'bg-muted'}`} />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <Card>
          <CardHeader><CardTitle>Order Review</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b last:border-0">
                <div>
                  <p className="font-medium">{item.product?.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold">${((item.product?.salesPrice || 0) * item.quantity).toFixed(2)}</p>
              </div>
            ))}
            <div className="pt-2 space-y-1">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              {discountAmount > 0 && <div className="flex justify-between text-sm text-emerald-600"><span>Discount</span><span>-${discountAmount.toFixed(2)}</span></div>}
              {taxAmount > 0 && <div className="flex justify-between text-sm"><span>Tax</span><span>${taxAmount.toFixed(2)}</span></div>}
              <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            <Button className="w-full" onClick={() => setStep(1)}>Continue</Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5" /> Contact Details</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>Name</Label><Input defaultValue={user?.name} /></div>
              <div className="space-y-2"><Label>Email</Label><Input defaultValue={user?.email} type="email" /></div>
            </div>
            <div className="space-y-2"><Label>Phone</Label><Input placeholder="+1 (555) 000-0000" /></div>
            <div className="space-y-2"><Label>Address</Label><Input placeholder="Your address" /></div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
              <Button className="flex-1" onClick={() => setStep(2)}>Continue</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Confirm Order</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted/50 rounded-lg space-y-2">
              <p className="text-sm">{items.length} item(s)</p>
              <p className="text-2xl font-bold">${total.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">A subscription will be created upon checkout.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button className="flex-1" onClick={handleCheckout} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <CheckCircle className="h-4 w-4 mr-2" />}
                Place Order
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
