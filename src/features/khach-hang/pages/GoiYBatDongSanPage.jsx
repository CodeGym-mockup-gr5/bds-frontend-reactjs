import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CachTinhDiem from '../../../components/CachTinhDiem';
import GoiYBatDongSanHeader from '../components/GoiYBatDongSanHeader';
import GoiYBatDongSanTable from '../components/GoiYBatDongSanTable';
import useGoiYBatDongSan from '../hooks/useGoiYBatDongSan';
import styles from './NhuCauPhuHopBdsPage.module.css';

function readRouterState(state, nhuCauId) {
  const nhuCau = state?.nhuCau;
  if (!nhuCau || String(nhuCau.id) !== String(nhuCauId)) {
    return { nhuCau: null, khachHang: null };
  }
  return { nhuCau, khachHang: state.khachHang || null };
}

export default function GoiYBatDongSanPage() {
  const { id, nhuCauId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { nhuCau, khachHang } = readRouterState(location.state, nhuCauId);
  const { items, isLoading, isFetching, isError, errorStatus, errorMessage, refetch } =
    useGoiYBatDongSan(nhuCauId);

  const handleBack = () => {
    if (location.key !== 'default') {
      navigate(-1);
      return;
    }
    navigate(`/admin/khach-hang/${id}/nhu-cau`, { replace: true });
  };

  return (
    <div className={styles.page}>
      <GoiYBatDongSanHeader
        khachHangId={id}
        nhuCauId={nhuCauId}
        nhuCau={nhuCau}
        khachHang={khachHang}
        onBack={handleBack}
      />

      <CachTinhDiem />

      <GoiYBatDongSanTable
        items={items}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        errorStatus={errorStatus}
        errorMessage={errorMessage}
        onRetry={refetch}
        onBack={handleBack}
      />
    </div>
  );
}
