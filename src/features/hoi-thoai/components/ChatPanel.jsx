import { useState } from 'react';
import Icon from '../../../components/Icon';
import useDanhSachHoiThoai from '../hooks/useDanhSachHoiThoai';
import ChatThread from './ChatThread';
import styles from './ChatPanel.module.css';

const ICON_PATHS = {
  minimize: <path d="M5 12h14" />,
  chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
};

function ChatPanelIcon({ name }) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

export default function ChatPanel({ hoiThoai, maBds, onClose, goiY }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const { items } = useDanhSachHoiThoai();
  const moiNhat = items.find((item) => item.id === hoiThoai.id) ?? hoiThoai;
  const tenPhuTrach = moiNhat.nhanVienPhuTrach?.hoTen;
  const soChuaDoc = Number(moiNhat.soChuaDoc) || 0;
  const tieuDe = `Tư vấn ${maBds}`;

  if (isMinimized) {
    return (
      <div className={styles.mini}>
        <button
          type="button"
          className={styles.miniButton}
          onClick={() => setIsMinimized(false)}
          aria-label={`Mở khung chat ${tieuDe}`}
        >
          <ChatPanelIcon name="chat" />
          <span>{tieuDe}</span>
        </button>
        {soChuaDoc > 0 && (
          <span className={styles.badge} role="status" aria-label={`${soChuaDoc} tin nhắn mới`}>
            {soChuaDoc > 99 ? '99+' : soChuaDoc}
          </span>
        )}
      </div>
    );
  }

  return (
    <section className={styles.panel} aria-label={tieuDe}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <p className={styles.title}>{tieuDe}</p>
          {tenPhuTrach && <p className={styles.subtitle}>{`Phụ trách: ${tenPhuTrach}`}</p>}
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setIsMinimized(true)}
            aria-label="Thu nhỏ khung chat"
          >
            <ChatPanelIcon name="minimize" />
          </button>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Đóng khung chat"
          >
            <Icon name="close" size={20} />
          </button>
        </div>
      </header>
      <div className={styles.body}>
        <ChatThread hoiThoaiId={hoiThoai.id} goiY={goiY} />
      </div>
    </section>
  );
}
