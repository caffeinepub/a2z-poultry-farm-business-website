import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Order } from '@/backend';

export function useOrder(orderId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Order | null>({
    queryKey: ['order', orderId],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const order = await actor.getOrder(orderId);
        return order;
      } catch (error) {
        console.error('Failed to fetch order:', error);
        return null;
      }
    },
    enabled: !!actor && !actorFetching && !!orderId,
  });
}
