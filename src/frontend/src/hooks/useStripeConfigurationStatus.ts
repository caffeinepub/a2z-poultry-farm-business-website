import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useStripeConfigurationStatus() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['stripe-configured'],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isStripeConfigured();
      } catch {
        return false;
      }
    },
    enabled: !!actor && !actorFetching,
  });
}
