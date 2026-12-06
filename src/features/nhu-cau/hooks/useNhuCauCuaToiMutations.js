import { useMutation, useQueryClient } from '@tanstack/react-query';
import { guiLaiNhuCauCuaToi, taoNhuCauCuaToi, xoaNhuCauCuaToi } from '../../../api/nhuCauApi';
import { NHU_CAU_QUERY_KEY } from '../constants/nhuCauOptions';

function useNhuCauCuaToiMutation(mutationFn, options) {
  const queryClient = useQueryClient();
  return useMutation({
    ...options,
    mutationFn,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: [NHU_CAU_QUERY_KEY] });
      options?.onSuccess?.(...args);
    },
  });
}

export function useTaoNhuCauCuaToi(options = undefined) {
  return useNhuCauCuaToiMutation((payload) => taoNhuCauCuaToi(payload), options);
}

export function useGuiLaiNhuCauCuaToi(options = undefined) {
  return useNhuCauCuaToiMutation(({ id, payload }) => guiLaiNhuCauCuaToi(id, payload), options);
}

export function useXoaNhuCauCuaToi(options = undefined) {
  return useNhuCauCuaToiMutation((id) => xoaNhuCauCuaToi(id), options);
}
