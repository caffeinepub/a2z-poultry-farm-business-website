import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Product, CustomerInfo } from '@/backend';

interface SubmitOrderParams {
  items: Product[];
  customer: CustomerInfo;
  totalAmount: bigint;
  makeDemoPayment: boolean;
  sessionId?: string | null;
}

export function useSubmitOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: SubmitOrderParams): Promise<string> => {
      if (!actor) throw new Error('Actor not available');
      
      const orderId = await actor.submitOrder(
        params.items,
        params.customer,
        params.totalAmount,
        params.makeDemoPayment,
        params.sessionId || null
      );
      
      return orderId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
