import Icon from '../../../components/Icon';
import ChatThread from './ChatThread';
import styles from './ChatPanel.module.css';

export default function ChatPanel({ hoiThoai, maBds, onClose }) {
  const tenPhuTrach = hoiThoai.nhanVienPhuTrach?.hoTen;

  return (
    <section className={styles.panel} aria-label={`Tư vấn ${maBds}`}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <p className={styles.title}>{`Tư vấn ${maBds}`}</p>
          {tenPhuTrach && <p className={styles.subtitle}>{`Phụ trách: ${tenPhuTrach}`}</p>}
        </div>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Đóng khung chat"
        >
          <Icon name="close" size={20} />
        </button>
      </header>
      <div className={styles.body}>
        <ChatThread hoiThoaiId={hoiThoai.id} />
      </div>
    </section>
  );
}
