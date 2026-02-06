import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Sparkles, Gift, Heart } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { categories } from '@/data/demoProducts';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <img
          src="/assets/generated/cosmetics-hero.dim_1600x800.png"
          alt="Paramount Fashion & Gift Corner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        <div className="relative container h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {siteConfig.businessName}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {siteConfig.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link to="/shop">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white/20" asChild>
                <Link to="/categories">
                  Browse Categories
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-spacing bg-muted/30">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Authentic products from trusted brands
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Gift className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Perfect Gifts</h3>
                <p className="text-sm text-muted-foreground">
                  Thoughtful gift options for every occasion
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Customer Care</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated support for all your needs
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-spacing">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-heading">Shop by Category</h2>
            <p className="section-description">
              Explore our wide range of beauty and gift products
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link key={category} to="/shop" search={{ category }}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {category}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Discover our {category.toLowerCase()} collection
                    </p>
                    <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform">
                      Browse <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-spacing bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-heading">Visit Our Store</h2>
            <p className="section-description">
              Experience our wide selection in person
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <img
              src="/assets/uploaded/Screenshot_20260206-171704.png"
              alt="Store front"
              className="w-full h-64 object-cover rounded-lg"
            />
            <img
              src="/assets/uploaded/Screenshot_20260206-171714.png"
              alt="Product shelves"
              className="w-full h-64 object-cover rounded-lg"
            />
            <img
              src="/assets/uploaded/Screenshot_20260206-171658.png"
              alt="Gift items"
              className="w-full h-64 object-cover rounded-lg"
            />
            <img
              src="/assets/uploaded/Screenshot_20260206-171722.png"
              alt="Customer reviews"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Shop?
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Discover amazing products at great prices
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/shop">
                  Start Shopping <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
