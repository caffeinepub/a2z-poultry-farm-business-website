import { useParams, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { useProduct } from '@/hooks/useProduct';
import AddToCartButton from '@/components/cart/AddToCartButton';

export default function ProductDetailsPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const { data: product, isLoading } = useProduct(productId);

  if (isLoading) {
    return (
      <div className="container py-8">
        <p className="text-center text-muted-foreground">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-8 text-center">
        <p className="text-muted-foreground mb-4">Product not found</p>
        <Button asChild>
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <Button variant="ghost" className="mb-6" asChild>
        <Link to="/shop">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Shop
        </Link>
      </Button>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-lg bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <Badge variant="secondary" className="w-fit mb-4">{product.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-primary mb-6">
            ₹{Number(product.price).toLocaleString()}
          </p>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          <Card className="mb-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Product Details</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Category:</dt>
                  <dd className="font-medium">{product.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Product ID:</dt>
                  <dd className="font-medium">{product.id}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <AddToCartButton product={product} size="lg" className="w-full" />
        </div>
      </div>
    </div>
  );
}
