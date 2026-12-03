import { useQuery } from '@tanstack/react-query';
import { getProfileKhachHang } from '../../../api/khachHangApi';
import { KHACH_HANG_PROFILE_QUERY_KEY } from './useKhachHangProfile';

export default function useLyDoTuChoi({ enabled = false } = {}) {
  const profileQuery = useQuery({
    queryKey: KHACH_HANG_PROFILE_QUERY_KEY,
    queryFn: getProfileKhachHang,
    enabled,
    retry: false,
  });

  return profileQuery.data?.data?.lyDoTuChoi || '';
}
