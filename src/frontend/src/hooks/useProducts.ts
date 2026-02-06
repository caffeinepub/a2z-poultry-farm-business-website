import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Product } from '@/backend';
import { demoProducts } from '@/data/demoProducts';

export function useProducts() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        const products = await actor.getProducts();
        return products.length > 0 ? products : demoProducts.map(p => ({
          ...p,
          price: BigInt(p.price)
        }));
      } catch {
        return demoProducts.map(p => ({
          ...p,
          price: BigInt(p.price)
        }));
      }
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSearchProducts(search: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products', 'search', search],
    queryFn: async () => {
      if (!actor) return [];
      try {
        if (!search) {
          const products = await actor.getProducts();
          return products.length > 0 ? products : demoProducts.map(p => ({
            ...p,
            price: BigInt(p.price)
          }));
        }
        const results = await actor.searchProducts(search);
        if (results.length > 0) return results;
        
        const filtered = demoProducts.filter(p =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
        );
        return filtered.map(p => ({ ...p, price: BigInt(p.price) }));
      } catch {
        const filtered = demoProducts.filter(p =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
        );
        return filtered.map(p => ({ ...p, price: BigInt(p.price) }));
      }
    },
    enabled: !!actor && !actorFetching,
  });
}
