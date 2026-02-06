import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/backend';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  variant?: 'default' | 'outline' | 'secondary';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export default function AddToCartButton({ 
  product, 
  quantity = 1,
  variant = 'default',
  size = 'default',
  className 
}: AddToCartButtonProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success('Added to cart', {
      description: `${product.name} has been added to your cart.`
    });
  };

  return (
    <Button 
      onClick={handleAddToCart}
      variant={variant}
      size={size}
      className={className}
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      Add to Cart
    </Button>
  );
}
