export interface DemoProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
}

export const demoProducts: DemoProduct[] = [
  // Skincare
  { id: 'p1', name: 'Hydrating Face Cream', category: 'Skincare', price: 599, description: 'Deep moisturizing cream for all skin types with vitamin E and aloe vera.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p2', name: 'Vitamin C Serum', category: 'Skincare', price: 899, description: 'Brightening serum that reduces dark spots and evens skin tone.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p3', name: 'Gentle Face Wash', category: 'Skincare', price: 349, description: 'pH-balanced cleanser suitable for sensitive skin.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p4', name: 'Night Repair Cream', category: 'Skincare', price: 749, description: 'Intensive overnight treatment for skin renewal.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p5', name: 'Sunscreen SPF 50', category: 'Skincare', price: 499, description: 'Broad spectrum protection with non-greasy formula.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  
  // Makeup
  { id: 'p6', name: 'Matte Lipstick Set', category: 'Makeup', price: 799, description: 'Long-lasting matte finish in 5 popular shades.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p7', name: 'Compact Powder', category: 'Makeup', price: 449, description: 'Oil-control powder for a flawless finish.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p8', name: 'Kajal Pencil', category: 'Makeup', price: 199, description: 'Smudge-proof kajal for intense eye definition.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p9', name: 'Foundation Stick', category: 'Makeup', price: 649, description: 'Creamy foundation with buildable coverage.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p10', name: 'Eyeshadow Palette', category: 'Makeup', price: 999, description: '12 versatile shades for day and night looks.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  
  // Haircare
  { id: 'p11', name: 'Argan Oil Shampoo', category: 'Haircare', price: 549, description: 'Nourishing shampoo for smooth, shiny hair.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p12', name: 'Deep Conditioning Mask', category: 'Haircare', price: 699, description: 'Intensive treatment for damaged hair.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p13', name: 'Hair Serum', category: 'Haircare', price: 399, description: 'Anti-frizz serum for silky, manageable hair.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p14', name: 'Volumizing Spray', category: 'Haircare', price: 449, description: 'Adds body and bounce to fine hair.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p15', name: 'Hair Oil', category: 'Haircare', price: 299, description: 'Natural oil blend for hair growth and strength.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  
  // Fragrances
  { id: 'p16', name: 'Floral Perfume', category: 'Fragrances', price: 1299, description: 'Elegant floral scent for everyday wear.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p17', name: 'Body Mist', category: 'Fragrances', price: 399, description: 'Light, refreshing fragrance spray.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p18', name: 'Deodorant Spray', category: 'Fragrances', price: 249, description: '48-hour protection with fresh scent.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p19', name: 'Luxury Perfume Set', category: 'Fragrances', price: 1999, description: 'Gift set with 3 premium fragrances.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p20', name: 'Roll-on Perfume', category: 'Fragrances', price: 349, description: 'Portable fragrance for on-the-go freshness.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  
  // Bath & Body
  { id: 'p21', name: 'Body Lotion', category: 'Bath & Body', price: 449, description: '24-hour moisture with shea butter.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p22', name: 'Shower Gel', category: 'Bath & Body', price: 299, description: 'Refreshing gel with natural extracts.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p23', name: 'Body Scrub', category: 'Bath & Body', price: 549, description: 'Exfoliating scrub for smooth skin.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p24', name: 'Hand Cream', category: 'Bath & Body', price: 199, description: 'Non-greasy formula for soft hands.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  { id: 'p25', name: 'Bath Salts', category: 'Bath & Body', price: 399, description: 'Relaxing salts with essential oils.', imageUrl: '/assets/uploaded/Screenshot_20260206-171714.png' },
  
  // Gifts
  { id: 'p26', name: 'Beauty Gift Box', category: 'Gifts', price: 1499, description: 'Curated set of premium beauty products.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p27', name: 'Spa Gift Set', category: 'Gifts', price: 1799, description: 'Complete spa experience at home.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p28', name: 'Makeup Organizer', category: 'Gifts', price: 899, description: 'Stylish storage for cosmetics.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p29', name: 'Vanity Mirror', category: 'Gifts', price: 1299, description: 'LED mirror with adjustable brightness.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
  { id: 'p30', name: 'Gift Voucher', category: 'Gifts', price: 1000, description: 'Let them choose their favorite products.', imageUrl: '/assets/uploaded/Screenshot_20260206-171658.png' },
];

export const categories = [
  'Skincare',
  'Makeup',
  'Haircare',
  'Fragrances',
  'Bath & Body',
  'Gifts',
];
