import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Product } from '@/backend';
import { demoProducts } from '@/data/demoProducts';

export function useProduct(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ['product', id],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const product = await actor.getProduct(id);
        return product;
      } catch {
        const demo = demoProducts.find(p => p.id === id);
        return demo ? { ...demo, price: BigInt(demo.price) } : null;
      }
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}
