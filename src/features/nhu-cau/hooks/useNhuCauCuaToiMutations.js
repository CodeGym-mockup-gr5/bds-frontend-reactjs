import { useMutation, useQueryClient } from '@tanstack/react-query';
import { xoaNhuCauCuaToi } from '../../../api/nhuCauApi';
import { NHU_CAU_QUERY_KEY } from '../constants/nhuCauOptions';

export function useNhuCauMutation(mutationFn, queryKeys, options) {
  const queryClient = useQueryClient();
  return useMutation({
    ...options,
    mutationFn,
    onSuccess: (...args) => {
      queryKeys.forEach((queryKey) => queryClient.invalidateQueries({ queryKey: [queryKey] }));
      options?.onSuccess?.(...args);
    },
  });
}

export function useXoaNhuCauCuaToi(options = undefined) {
  return useNhuCauMutation((id) => xoaNhuCauCuaToi(id), [NHU_CAU_QUERY_KEY], options);
}
