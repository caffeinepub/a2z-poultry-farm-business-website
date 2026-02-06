import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { XCircle } from 'lucide-react';

export default function PaymentFailurePage() {
  return (
    <div className="container py-16 max-w-2xl mx-auto text-center">
      <Card>
        <CardContent className="p-12">
          <XCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
          <h1 className="text-3xl font-bold mb-2">Payment Cancelled</h1>
          <p className="text-muted-foreground mb-8">
            Your payment was not completed. Your cart items are still saved.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link to="/checkout">Try Again</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/cart">View Cart</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
