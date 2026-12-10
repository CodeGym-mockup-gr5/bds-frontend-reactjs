import { useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import DuAnFeaturedBanner from '../components/DuAnFeaturedBanner';
import DuAnFilterBar from '../components/DuAnFilterBar';
import DuAnResults from '../components/DuAnResults';
import useDuAnFilters from '../hooks/useDuAnFilters';
import useDuAnList from '../hooks/useDuAnList';
import styles from './DuAnPage.module.css';

export default function DuAnPage() {
  const titleId = useId();
  const resultsRef = useRef(null);
  const filterState = useDuAnFilters();
  const list = useDuAnList(filterState.apiParams);

  const handlePageChange = (nextPage) => {
    filterState.goToPage(nextPage);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/" className={styles.breadcrumbLink}>
            Trang chủ
          </Link>
          <span className={styles.breadcrumbSeparator} aria-hidden="true">
            /
          </span>
          <span className={styles.breadcrumbCurrent} aria-current="page">
            Dự án
          </span>
        </nav>

        <header className={styles.header}>
          <h1 id={titleId} className={styles.title}>
            Dự án bất động sản
          </h1>
          <p className={styles.subtitle}>
            Không gian cập nhật các dự án bất động sản nổi bật do REALIA kết nối và phân phối.
          </p>
        </header>

        <DuAnFeaturedBanner />

        <DuAnFilterBar
          filters={filterState.filters}
          hasActiveFilters={filterState.hasActiveFilters}
          onSelectLoaiHinh={filterState.selectLoaiHinh}
          onSelectTinhTrang={filterState.selectTinhTrang}
          onSelectViTri={filterState.selectViTri}
          onSearch={filterState.applySearch}
          onReset={filterState.resetFilters}
        />

        <div ref={resultsRef} className={styles.resultsAnchor}>
          <DuAnResults
            list={list}
            page={filterState.page}
            hasActiveFilters={filterState.hasActiveFilters}
            onPageChange={handlePageChange}
            onReset={filterState.resetFilters}
          />
        </div>
      </div>
    </section>
  );
}
