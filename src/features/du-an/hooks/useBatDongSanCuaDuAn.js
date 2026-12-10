import { useQuery } from '@tanstack/react-query';
import { getBatDongSanCuaDuAn } from '../../../api/duAnApi';

const ID_PATTERN = /^\d+$/;
const THAM_KHAO_PARAMS = { page: 0, size: 6 };

export default function useBatDongSanCuaDuAn(id, { enabled = true } = {}) {
  const isValidId = ID_PATTERN.test(String(id || ''));

  const query = useQuery({
    queryKey: ['duAn', 'batDongSan', String(id || ''), THAM_KHAO_PARAMS],
    queryFn: () => getBatDongSanCuaDuAn(id, THAM_KHAO_PARAMS),
    enabled: Boolean(enabled && isValidId),
    retry: 1,
  });

  return {
    items: query.data?.data?.content || [],
    isLoading: isValidId && enabled && query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}
