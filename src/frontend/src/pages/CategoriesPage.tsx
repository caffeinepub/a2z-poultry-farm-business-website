import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/demoProducts';

export default function CategoriesPage() {
  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h1>
        <p className="text-muted-foreground">Browse our organized collections</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link key={category} to="/shop" search={{ category }}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group h-full">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {category}
                </h2>
                <p className="text-muted-foreground mb-6">
                  Explore our complete {category.toLowerCase()} collection with premium products
                </p>
                <Button variant="ghost" className="group-hover:translate-x-1 transition-transform">
                  View Products <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
