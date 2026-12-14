import { Navigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import HomeBdsMoiDangSection from '../components/HomeBdsMoiDangSection';
import HomeDuAnMoiSection from '../components/HomeDuAnMoiSection';
import HomeSearchCard from '../components/HomeSearchCard';
import HomeThongBaoSection from '../components/HomeThongBaoSection';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { hasRole, isAuthLoading } = useAuth();

  if (isAuthLoading) return null;

  if (hasRole([ROLES.ADMIN, ROLES.NHAN_VIEN])) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className={styles.page}>
      <HomeSearchCard />
      <HomeThongBaoSection />
      <HomeDuAnMoiSection />
      <HomeBdsMoiDangSection />
    </div>
  );
}
