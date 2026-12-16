import { useId } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CachTinhDiem from '../../../components/CachTinhDiem';
import useGoiYBatDongSan from '../../khach-hang/hooks/useGoiYBatDongSan';
import GoiYBdsResults from '../components/GoiYBdsResults';
import GoiYBdsSummary from '../components/GoiYBdsSummary';
import styles from './GoiYBdsCuaToiPage.module.css';

function readNhuCau(state, nhuCauId) {
  const nhuCau = state?.nhuCau;
  if (!nhuCau || String(nhuCau.id) !== String(nhuCauId)) return null;
  return nhuCau;
}

export default function GoiYBdsCuaToiPage() {
  const { nhuCauId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const titleId = useId();
  const nhuCau = readNhuCau(location.state, nhuCauId);
  const goiY = useGoiYBatDongSan(nhuCauId);

  const handleBack = () => {
    if (location.key !== 'default') {
      navigate(-1);
      return;
    }
    navigate('/nhu-cau-cua-toi', { replace: true });
  };

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <GoiYBdsSummary titleId={titleId} nhuCauId={nhuCauId} nhuCau={nhuCau} onBack={handleBack} />
      <CachTinhDiem />
      <div className={styles.results} aria-busy={goiY.isFetching}>
        <GoiYBdsResults goiY={goiY} onBack={handleBack} />
      </div>
    </section>
  );
}
