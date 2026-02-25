import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { TemperatureReading } from '../backend';

export function useGetAllReadings() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[string, Array<TemperatureReading>]>>({
    queryKey: ['readings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReadings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddReading() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      location,
      temperature,
      unit,
    }: {
      location: string;
      temperature: number;
      unit: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addReading(location, temperature, unit);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}
