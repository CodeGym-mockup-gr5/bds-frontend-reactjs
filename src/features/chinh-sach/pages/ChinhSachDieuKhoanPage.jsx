import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import LegalArticleContent from '../components/LegalArticleContent';
import LegalTableOfContents from '../components/LegalTableOfContents';
import {
  DANH_SACH_TAB_PHAP_LY,
  LOAI_TRANG_PHAP_LY,
  THONG_TIN_LIEN_HE_PHAP_LY,
} from '../constants/chinhSachConfig';
import CHINH_SACH_BAO_MAT_DATA from '../data/chinhSachBaoMatData';
import DIEU_KHOAN_DATA from '../data/dieuKhoanData';
import styles from './ChinhSachDieuKhoanPage.module.css';

const DOCUMENT_MAP = {
  [LOAI_TRANG_PHAP_LY.DIEU_KHOAN]: DIEU_KHOAN_DATA,
  [LOAI_TRANG_PHAP_LY.CHINH_SACH_BAO_MAT]: CHINH_SACH_BAO_MAT_DATA,
};

export default function ChinhSachDieuKhoanPage({ loaiTrang = LOAI_TRANG_PHAP_LY.DIEU_KHOAN }) {
  const titleId = useId();
  const documentData = DOCUMENT_MAP[loaiTrang] || DIEU_KHOAN_DATA;
  const firstSectionId = documentData.cacMuc[0]?.id || '';
  const [activeSectionId, setActiveSectionId] = useState(firstSectionId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveSectionId(firstSectionId);
  }, [loaiTrang, firstSectionId]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sectionElements = documentData.cacMuc
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sectionElements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry?.target?.id) {
          setActiveSectionId(visibleEntry.target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
    );

    sectionElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [documentData]);

  const handleSelectSection = (sectionId) => {
    setActiveSectionId(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
            {documentData.breadcrumbLabel}
          </span>
        </nav>

        <header className={styles.header}>
          <div className={styles.titleRow}>
            <h1 id={titleId} className={styles.title}>
              {documentData.tieuDe}
            </h1>
            <span className={styles.updatedBadge}>
              <Icon name="calendar" size={14} />
              <span>Hiệu lực từ {documentData.ngayCapNhat}</span>
            </span>
          </div>
          <p className={styles.subtitle}>{documentData.moTa}</p>

          <nav className={styles.tabs} aria-label="Chuyển đổi văn bản pháp lý">
            {DANH_SACH_TAB_PHAP_LY.map((tab) => {
              const isActive = tab.id === documentData.id;
              return (
                <Link
                  key={tab.id}
                  to={tab.duongDan}
                  className={`${styles.tabLink} ${isActive ? styles.tabLinkActive : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {tab.nhan}
                </Link>
              );
            })}
          </nav>
        </header>

        <div className={styles.layout}>
          <LegalTableOfContents
            title={documentData.mucLucTieuDe}
            sections={documentData.cacMuc}
            activeSectionId={activeSectionId}
            onSelectSection={handleSelectSection}
          />
          <LegalArticleContent
            sections={documentData.cacMuc}
            contactInfo={THONG_TIN_LIEN_HE_PHAP_LY}
            onScrollTop={handleScrollTop}
          />
        </div>
      </div>
    </section>
  );
}
