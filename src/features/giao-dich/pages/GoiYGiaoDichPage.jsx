import { useState } from 'react';
import { AlertIcon, SearchXIcon } from '../../../components/Icons';
import Pagination from '../../../components/Pagination';
import scrollToTop from '../../../utils/scrollUtils';
import GiaoDichFormModal from '../components/GiaoDichFormModal';
import GiaoDichTabs from '../components/GiaoDichTabs';
import GoiYFilterCard from '../components/GoiYFilterCard';
import GoiYGiaoDichCard from '../components/GoiYGiaoDichCard';
import states from '../components/GiaoDichListStates.module.css';
import useGoiYGiaoDich from '../hooks/useGoiYGiaoDich';
import styles from './GoiYGiaoDichPage.module.css';

const SKELETON_CARDS = ['card-1', 'card-2', 'card-3'];

/** The create form starts with the property, its owner as seller and the demand's customer as buyer. */
function toPrefill(item) {
  const { batDongSan: bds, nhuCau } = item;
  return {
    bds: {
      id: bds.id,
      maBds: bds.maBds,
      khachHangId: bds.chuSoHuu?.id ?? null,
      maKh: bds.chuSoHuu?.maKh ?? '',
      tenChuSoHuu: bds.chuSoHuu?.hoTen ?? '',
    },
    khMua: nhuCau?.khachMua ?? null,
  };
}

function GoiYLoading() {
  return (
    <div className={styles.list} aria-busy="true">
      <span role="status" className={states.srOnly}>
        Đang tải gợi ý giao dịch...
      </span>
      {SKELETON_CARDS.map((card) => (
        <div key={card} className={styles.skeletonCard}>
          <div className={styles.skeletonLine} />
          <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
          <div className={styles.skeletonLine} />
        </div>
      ))}
    </div>
  );
}

/** SRS 5.8.5, with the API agreed by the lead: every approved demand paired with properties for sale. */
export default function GoiYGiaoDichPage() {
  const {
    draftFilter,
    changeFilter,
    hasFilter,
    search,
    resetFilter,
    page,
    setPage,
    items,
    totalElements,
    totalPages,
    isPending,
    isFetching,
    isPlaceholderData,
    isError,
    refetch,
  } = useGoiYGiaoDich();
  const [prefill, setPrefill] = useState(null);

  const handleSearch = () => {
    search();
    scrollToTop();
  };

  const handlePageChange = (newPage) => {
    setPage(newPage - 1);
    scrollToTop();
  };

  const renderContent = () => {
    if (isError) {
      return (
        <div className={`${states.stateContainer} ${styles.panel}`} role="alert">
          <AlertIcon className={states.errorIcon} size={48} />
          <p className={states.title}>Không tải được gợi ý giao dịch</p>
          <p className={states.description}>
            Đã có lỗi kết nối hoặc máy chủ. Bộ lọc của bạn vẫn được giữ nguyên.
          </p>
          <button type="button" className={states.primaryButton} onClick={() => refetch()}>
            Thử lại
          </button>
        </div>
      );
    }

    if (isPending) {
      return <GoiYLoading />;
    }

    if (totalElements === 0) {
      return (
        <div className={`${states.stateContainer} ${styles.panel}`} role="status">
          <SearchXIcon className={states.mutedIcon} size={48} />
          <p className={states.title}>Không tìm thấy thông tin.</p>
          <p className={states.description}>
            Chưa có cặp nhu cầu và bất động sản nào phù hợp với bộ lọc hiện tại.
          </p>
          {hasFilter && (
            <button type="button" className={states.secondaryButton} onClick={resetFilter}>
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      );
    }

    return (
      <>
        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>{`${totalElements} cặp gợi ý`}</h2>
          <span className={styles.summaryNote}>Điểm cao nhất trước</span>
        </div>
        <div
          className={isPlaceholderData ? `${styles.list} ${styles.updating}` : styles.list}
          aria-busy={isPlaceholderData}
        >
          {items.map((item) => (
            <GoiYGiaoDichCard
              key={`${item.nhuCau?.id}-${item.batDongSan?.id}`}
              item={item}
              onCreate={(goiY) => setPrefill(toPrefill(goiY))}
            />
          ))}
        </div>
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <Pagination
              page={page + 1}
              totalPages={totalPages}
              onChange={handlePageChange}
              disabled={isFetching}
            />
          </div>
        )}
      </>
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Gợi ý giao dịch</h1>
        <p className={styles.description}>
          Kết nối bất động sản có sẵn với nhu cầu đã duyệt của khách mua.
        </p>
      </div>

      <GiaoDichTabs />

      <GoiYFilterCard
        filter={draftFilter}
        onChange={changeFilter}
        onSubmit={handleSearch}
        onReset={resetFilter}
        disabled={isFetching && !isPlaceholderData}
      />

      {renderContent()}

      <GiaoDichFormModal
        isOpen={Boolean(prefill)}
        prefill={prefill}
        onClose={() => setPrefill(null)}
        onSaved={() => setPrefill(null)}
      />
    </div>
  );
}
