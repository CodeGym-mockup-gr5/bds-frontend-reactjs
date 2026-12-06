import DiemPhuHop from '../../../components/DiemPhuHop';
import BatDongSanCard from '../../bat-dong-san/components/BatDongSanCard';
import { GoiYBdsEmpty, GoiYBdsError, GoiYBdsLoading } from './GoiYBdsStates';
import styles from './GoiYBdsResults.module.css';

export default function GoiYBdsResults({ goiY, onBack }) {
  if (goiY.isLoading) return <GoiYBdsLoading />;
  if (goiY.isError && goiY.items.length === 0) {
    return (
      <GoiYBdsError
        errorStatus={goiY.errorStatus}
        errorMessage={goiY.errorMessage}
        onRetry={() => goiY.refetch()}
        onBack={onBack}
      />
    );
  }
  if (goiY.items.length === 0) return <GoiYBdsEmpty onBack={onBack} />;

  return (
    <>
      <p className={styles.count} role="status">
        {`Tìm thấy ${goiY.items.length} bất động sản phù hợp`}
      </p>
      <ul className={styles.grid}>
        {goiY.items.map(({ batDongSan, diemPhuHop, lyDo }) => (
          <li key={batDongSan.id} className={styles.item}>
            <BatDongSanCard batDongSan={batDongSan}>
              <div className={styles.score}>
                <DiemPhuHop diemPhuHop={diemPhuHop} lyDo={lyDo} />
              </div>
            </BatDongSanCard>
          </li>
        ))}
      </ul>
    </>
  );
}
