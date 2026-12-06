import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import styles from './LegalArticleContent.module.css';

export default function LegalArticleContent({ sections, contactInfo, onScrollTop }) {
  return (
    <article className={styles.article}>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.section}>
          <h2 className={styles.sectionTitle}>{section.tieuDe}</h2>
          {section.doanVan.map((item) => (
            <p key={item.id} className={styles.paragraph}>
              {item.noiDung}
            </p>
          ))}
          {section.danhSach.length > 0 && (
            <ul className={styles.bulletList}>
              {section.danhSach.map((bullet) => (
                <li key={bullet.id} className={styles.bulletItem}>
                  <strong className={styles.bulletLabel}>{bullet.nhan}:</strong> {bullet.noiDung}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <div className={styles.contactBox}>
        <h3 className={styles.contactHeading}>Thông tin đầu mối liên hệ</h3>
        <p className={styles.contactText}>{contactInfo.donVi}</p>
        <p className={styles.contactText}>Địa chỉ: {contactInfo.diaChi}</p>
        <p className={styles.contactText}>
          Hotline:{' '}
          <a href={contactInfo.hotlineHref} className={styles.contactLink}>
            {contactInfo.hotline}
          </a>{' '}
          · Email:{' '}
          <a href={contactInfo.emailHref} className={styles.contactLink}>
            {contactInfo.email}
          </a>
        </p>
        <p className={styles.licenseText}>{contactInfo.giayPhep}</p>
      </div>

      <div className={styles.footerActions}>
        <Link to="/" className={styles.secondaryButton}>
          <Icon name="back" size={16} />
          <span>Về trang chủ</span>
        </Link>
        <button type="button" className={styles.secondaryButton} onClick={onScrollTop}>
          <span>Lên đầu trang</span>
        </button>
      </div>
    </article>
  );
}
