import { Link } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import useCurrentUser from '../../../hooks/useCurrentUser';
import useMoHoiThoai from '../hooks/useMoHoiThoai';
import ChatPanel from './ChatPanel';
import styles from './TuVanChatBox.module.css';

const CAU_GOI_Y = [
  'Giấy tờ pháp lý thế nào?',
  'Tôi muốn hẹn xem nhà',
  'Giá còn thương lượng không?',
];
const LOGIN_PATH = '/dang-nhap';

export default function TuVanChatBox({ batDongSan }) {
  const { isLoggedIn, isKhachHang } = useAuth();
  const { isNoiBo } = useCurrentUser();
  const { hoiThoai, open, close, isOpening } = useMoHoiThoai(batDongSan.id);

  if (isNoiBo || batDongSan.tinhTrang !== 'CO_SAN') {
    return null;
  }

  const canChat = isLoggedIn && isKhachHang;

  return (
    <div className={styles.box}>
      {canChat ? (
        <button type="button" className={styles.primary} onClick={open} disabled={isOpening}>
          Chat với tư vấn viên
        </button>
      ) : (
        <Link to={LOGIN_PATH} className={styles.primary}>
          Chat với tư vấn viên
        </Link>
      )}
      <p className={styles.note}>
        Trung tâm sẽ tư vấn và sắp xếp xem nhà; thông tin chủ nhà được bảo mật.
      </p>
      {hoiThoai && (
        <ChatPanel hoiThoai={hoiThoai} maBds={batDongSan.maBds} onClose={close} goiY={CAU_GOI_Y} />
      )}
    </div>
  );
}
