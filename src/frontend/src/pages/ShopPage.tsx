import { useState } from 'react';
import { Link, useSearch } from '@tanstack/react-router';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import { useProducts, useSearchProducts } from '@/hooks/useProducts';
import { categories } from '@/data/demoProducts';
import AddToCartButton from '@/components/cart/AddToCartButton';

export default function ShopPage() {
  const search = useSearch({ from: '/shop' }) as { category?: string };
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(search.category || 'all');

  const { data: allProducts, isLoading: allLoading } = useProducts();
  const { data: searchResults, isLoading: searchLoading } = useSearchProducts(searchText);

  const isLoading = searchText ? searchLoading : allLoading;
  const products = searchText ? searchResults : allProducts;

  const filteredProducts = products?.filter(product => 
    selectedCategory === 'all' || product.category === selectedCategory
  ) || [];

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Shop All Products</h1>
        <p className="text-muted-foreground">Browse our complete collection of beauty and gift products</p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden flex flex-col">
              <Link to="/product/$productId" params={{ productId: product.id }}>
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
              </Link>
              <CardContent className="flex-1 p-4">
                <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                <Link to="/product/$productId" params={{ productId: product.id }}>
                  <h3 className="font-semibold mb-2 hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {product.description}
                </p>
                <p className="text-lg font-bold text-primary">
                  ₹{Number(product.price).toLocaleString()}
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <AddToCartButton product={product} className="w-full" />
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
