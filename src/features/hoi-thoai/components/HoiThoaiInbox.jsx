import { useState } from 'react';
import Icon from '../../../components/Icon';
import { formatDateTime } from '../../../utils/format';
import resolveAssetUrl from '../../../utils/url';
import useDanhSachHoiThoai from '../hooks/useDanhSachHoiThoai';
import ChatThread from './ChatThread';
import styles from './HoiThoaiInbox.module.css';

function HoiThoaiItem({ hoiThoai, laNoiBo }) {
  const { batDongSan, khachHang, nhanVienPhuTrach, soChuaDoc } = hoiThoai;
  const anh = resolveAssetUrl(batDongSan?.anhDaiDien);
  const title = laNoiBo
    ? [batDongSan?.maBds, khachHang?.hoTen].filter(Boolean).join(' · ')
    : batDongSan?.maBds;

  return (
    <>
      {!laNoiBo && (
        <span className={styles.thumb}>
          {anh && <img src={anh} alt="" className={styles.thumbImage} />}
        </span>
      )}
      <span className={styles.itemBody}>
        <span className={styles.itemTop}>
          <strong className={styles.itemTitle}>{title}</strong>
          <span className={styles.time}>{formatDateTime(hoiThoai.tinNhanCuoiLuc)}</span>
        </span>
        <span className={styles.itemBottom}>
          <span className={styles.preview}>{hoiThoai.tinNhanCuoi || 'Chưa có tin nhắn'}</span>
          {soChuaDoc > 0 && (
            <span className={styles.badge} aria-label={`${soChuaDoc} tin chưa đọc`}>
              {soChuaDoc}
            </span>
          )}
        </span>
        {laNoiBo && (
          <span className={styles.meta}>
            {nhanVienPhuTrach?.hoTen
              ? `Phụ trách: ${nhanVienPhuTrach.hoTen}`
              : 'Chưa có người nhận'}
          </span>
        )}
      </span>
    </>
  );
}

function ListContent({ list, laNoiBo, selectedId, onSelect }) {
  if (list.isLoading) {
    return (
      <p className={styles.state} role="status">
        Đang tải hội thoại...
      </p>
    );
  }
  if (list.isError) {
    return (
      <div className={styles.state} role="alert">
        <p>Không tải được danh sách hội thoại.</p>
        <button type="button" className={styles.retryButton} onClick={() => list.refetch()}>
          Thử lại
        </button>
      </div>
    );
  }
  if (list.items.length === 0) {
    return <p className={styles.state}>Chưa có cuộc trò chuyện nào.</p>;
  }
  return (
    <ul className={styles.list}>
      {list.items.map((hoiThoai) => (
        <li key={hoiThoai.id}>
          <button
            type="button"
            className={`${styles.item} ${hoiThoai.id === selectedId ? styles.itemActive : ''}`}
            aria-current={hoiThoai.id === selectedId ? 'true' : undefined}
            onClick={() => onSelect(hoiThoai.id)}
          >
            <HoiThoaiItem hoiThoai={hoiThoai} laNoiBo={laNoiBo} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function HoiThoaiInbox({ laNoiBo = false, renderHeader }) {
  const list = useDanhSachHoiThoai();
  const [selectedId, setSelectedId] = useState(null);
  const selected = list.items.find((item) => item.id === selectedId) ?? null;

  return (
    <div className={`${styles.inbox} ${selected ? styles.hasSelected : ''}`}>
      <div className={styles.listColumn}>
        <ListContent
          list={list}
          laNoiBo={laNoiBo}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
      <div className={styles.threadColumn}>
        {selected ? (
          <>
            <div className={styles.threadHeader}>
              <button
                type="button"
                className={styles.backButton}
                onClick={() => setSelectedId(null)}
                aria-label="Quay lại danh sách hội thoại"
              >
                <Icon name="back" size={20} />
              </button>
              {renderHeader(selected)}
            </div>
            <div className={styles.threadBody}>
              <ChatThread key={selected.id} hoiThoaiId={selected.id} />
            </div>
          </>
        ) : (
          <p className={styles.state}>Chọn một cuộc trò chuyện để xem tin nhắn.</p>
        )}
      </div>
    </div>
  );
}
