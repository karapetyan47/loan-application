import { useQuery } from '@tanstack/react-query';
import { dummyJsonService } from '@/services/DummyJsonService';
import { GET_WORKPLACES_QUERY_KEY, STALE_TIME } from './constants';

export const useWorkplaces = () => {
  return useQuery({
    queryKey: GET_WORKPLACES_QUERY_KEY,
    queryFn: () => dummyJsonService.getCategories(),
    staleTime: STALE_TIME,
    select: (data) =>
      data?.map((datum) => ({
        value: datum.slug,
        label: datum.name,
      })),
  });
};
