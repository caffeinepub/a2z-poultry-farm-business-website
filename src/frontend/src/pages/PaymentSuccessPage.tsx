import { useEffect, useState } from 'react';
import { Link, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Loader2 } from 'lucide-react';
import { useActor } from '@/hooks/useActor';
import { useSubmitOrder } from '@/hooks/useSubmitOrder';
import { useCart } from '@/hooks/useCart';

export default function PaymentSuccessPage() {
  const search = useSearch({ from: '/payment-success' });
  const { actor } = useActor();
  const submitOrder = useSubmitOrder();
  const { items, clearCart } = useCart();
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const processPayment = async () => {
      const sessionId = new URLSearchParams(window.location.search).get('session_id');
      
      if (!sessionId) {
        setError('No payment session found');
        return;
      }

      if (!actor) {
        setError('System not ready');
        return;
      }

      try {
        const status = await actor.getStripeSessionStatus(sessionId);
        
        if (status.__kind__ === 'completed') {
          const customerData = JSON.parse(localStorage.getItem('checkout-customer') || '{}');
          
          const newOrderId = await submitOrder.mutateAsync({
            items: items.map(item => item.product),
            customer: customerData,
            totalAmount: BigInt(items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0)),
            makeDemoPayment: false,
            sessionId,
          });

          setOrderId(newOrderId);
          clearCart();
          localStorage.removeItem('checkout-customer');
        } else {
          setError('Payment verification failed');
        }
      } catch (err: any) {
        console.error('Payment processing error:', err);
        setError(err.message || 'Failed to process payment');
      }
    };

    processPayment();
  }, [actor]);

  if (error) {
    return (
      <div className="container py-16 max-w-2xl mx-auto text-center">
        <Card>
          <CardContent className="p-12">
            <h1 className="text-2xl font-bold mb-4">Payment Error</h1>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button asChild>
              <Link to="/checkout">Back to Checkout</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!orderId) {
    return (
      <div className="container py-16 max-w-2xl mx-auto text-center">
        <Card>
          <CardContent className="p-12">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary mb-4" />
            <h1 className="text-2xl font-bold mb-2">Processing Payment</h1>
            <p className="text-muted-foreground">Please wait while we confirm your payment...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-16 max-w-2xl mx-auto text-center">
      <Card>
        <CardContent className="p-12">
          <CheckCircle className="mx-auto h-16 w-16 text-success mb-4" />
          <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
          <p className="text-muted-foreground mb-8">Your order has been confirmed</p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link to="/order/$orderId" params={{ orderId }}>View Order</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/">Go Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
