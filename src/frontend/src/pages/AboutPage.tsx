import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Clock } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export default function AboutPage() {
  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">About Us</h1>

        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <img
            src="/assets/uploaded/Screenshot_20260206-171704.png"
            alt="Store front"
            className="w-full h-64 object-cover rounded-lg"
          />
          <img
            src="/assets/uploaded/Screenshot_20260206-171714.png"
            alt="Product display"
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>

        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Welcome to {siteConfig.businessName}</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {siteConfig.description}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We pride ourselves on offering authentic products from trusted brands at competitive prices. 
              Whether you're looking for skincare essentials, makeup must-haves, haircare solutions, or the perfect gift, 
              we have something special for everyone.
            </p>
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mb-6">Visit Our Store</h2>
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Address</h3>
                  <p className="text-sm text-muted-foreground">{siteConfig.address}</p>
                  <Button variant="link" className="px-0 mt-2" asChild>
                    <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                      View on Google Maps
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <a href={`tel:${siteConfig.phone}`} className="text-sm text-muted-foreground hover:text-primary">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Hours</h3>
                  <p className="text-sm text-muted-foreground">{siteConfig.openHours}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-0">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509374!2d82.1!3d22.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE4JzAwLjAiTiA4MsKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890`}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
