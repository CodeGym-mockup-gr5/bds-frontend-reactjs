import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getTinNhan, guiTinNhan, markHoiThoaiDaDoc } from '../../../api/hoiThoaiApi';
import useAuth from '../../../hooks/useAuth';
import { HOI_THOAI_QUERY_KEY, themTinNhanVaoCache, tinNhanQueryKey } from '../utils/tinNhanCache';

const PAGE_SIZE = 50;

export default function useTinNhan(hoiThoaiId) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const query = useQuery({
    queryKey: tinNhanQueryKey(hoiThoaiId),
    queryFn: () => getTinNhan(hoiThoaiId, { page: 0, size: PAGE_SIZE }),
    enabled: Boolean(hoiThoaiId),
  });

  const content = query.data?.data?.content;
  const items = Array.isArray(content)
    ? content
        .map((tin) => ({ ...tin, cuaToi: tin.cuaToi || tin.nguoiGuiTaiKhoanId === user?.id }))
        .reverse()
    : [];
  const lastOtherId = [...items].reverse().find((tin) => !tin.cuaToi)?.id;

  const { mutate: markDaDoc } = useMutation({
    mutationFn: () => markHoiThoaiDaDoc(hoiThoaiId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [HOI_THOAI_QUERY_KEY, 'list'] });
      queryClient.invalidateQueries({ queryKey: [HOI_THOAI_QUERY_KEY, 'chua-doc'] });
    },
  });

  useEffect(() => {
    if (hoiThoaiId && query.isSuccess) {
      markDaDoc();
    }
  }, [hoiThoaiId, query.isSuccess, lastOtherId, markDaDoc]);

  const sendMutation = useMutation({
    mutationFn: (noiDung) => guiTinNhan(hoiThoaiId, noiDung),
    onSuccess: (response) => {
      if (response?.data) {
        themTinNhanVaoCache(queryClient, hoiThoaiId, response.data);
      }
      queryClient.invalidateQueries({ queryKey: [HOI_THOAI_QUERY_KEY, 'list'] });
    },
  });

  return {
    items,
    isLoading: query.isPending && Boolean(hoiThoaiId),
    isError: query.isError,
    refetch: query.refetch,
    send: sendMutation.mutateAsync,
    isSending: sendMutation.isPending,
  };
}
