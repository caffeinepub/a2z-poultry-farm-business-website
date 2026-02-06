import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCart } from '@/hooks/useCart';
import { useSubmitOrder } from '@/hooks/useSubmitOrder';
import { useStripeConfigurationStatus } from '@/hooks/useStripeConfigurationStatus';
import { useCreateCheckoutSession } from '@/hooks/useCreateCheckoutSession';
import { toast } from 'sonner';
import { CustomerInfo } from '@/backend';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const submitOrder = useSubmitOrder();
  const createCheckoutSession = useCreateCheckoutSession();
  const { data: isStripeConfigured } = useStripeConfigurationStatus();

  const [customer, setCustomer] = useState<CustomerInfo>({
    name: '',
    phone: '',
    address: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'demo' | 'stripe'>('demo');
  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

  if (items.length === 0) {
    navigate({ to: '/cart' });
    return null;
  }

  const validate = (): boolean => {
    const newErrors: Partial<CustomerInfo> = {};
    if (!customer.name.trim()) newErrors.name = 'Name is required';
    if (!customer.phone.trim()) newErrors.phone = 'Phone is required';
    if (!customer.address.trim()) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (paymentMethod === 'stripe' && isStripeConfigured) {
        const shoppingItems = items.map(item => ({
          productName: item.product.name,
          productDescription: item.product.description,
          priceInCents: BigInt(Number(item.product.price) * 100),
          quantity: BigInt(item.quantity),
          currency: 'inr',
        }));

        const session = await createCheckoutSession.mutateAsync(shoppingItems);
        
        if (!session?.url) {
          throw new Error('Stripe session missing url');
        }

        window.location.href = session.url;
      } else {
        const orderId = await submitOrder.mutateAsync({
          items: items.map(item => item.product),
          customer,
          totalAmount: BigInt(subtotal),
          makeDemoPayment: true,
        });

        clearCart();
        toast.success('Order placed successfully!');
        navigate({ to: '/order/$orderId', params: { orderId } });
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast.error(error.message || 'Failed to process order');
    }
  };

  return (
    <div className="container py-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className={errors.phone ? 'border-destructive' : ''}
                  />
                  {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <Label htmlFor="address">Delivery Address *</Label>
                  <Input
                    id="address"
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    className={errors.address ? 'border-destructive' : ''}
                  />
                  {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as 'demo' | 'stripe')}>
                  <div className="flex items-center space-x-2 mb-3">
                    <RadioGroupItem value="demo" id="demo" />
                    <Label htmlFor="demo" className="cursor-pointer">Demo Payment (Instant)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="stripe" id="stripe" disabled={!isStripeConfigured} />
                    <Label htmlFor="stripe" className={`cursor-pointer ${!isStripeConfigured ? 'text-muted-foreground' : ''}`}>
                      Online Payment {!isStripeConfigured && '(Not configured)'}
                    </Label>
                  </div>
                </RadioGroup>
                {paymentMethod === 'demo' && (
                  <p className="text-sm text-muted-foreground mt-4">
                    This is a demo payment for testing purposes. Your order will be marked as paid immediately.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span>₹{(Number(item.product.price) * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">₹{subtotal.toLocaleString()}</span>
                  </div>
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={submitOrder.isPending || createCheckoutSession.isPending}
                >
                  {submitOrder.isPending || createCheckoutSession.isPending ? 'Processing...' : 'Place Order'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
