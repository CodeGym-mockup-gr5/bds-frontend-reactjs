import { useId } from 'react';
import Icon from '../../../components/Icon';
import styles from './DangTinBanStatus.module.css';

const STATUS = {
  CHI_MUA: {
    label: 'Chỉ mua',
    tone: 'neutral',
    hint: 'Tài khoản chưa đăng ký bán. Bấm Đăng tin trên thanh đầu trang để gửi yêu cầu.',
  },
  CHO_DUYET: {
    label: 'Chờ duyệt',
    tone: 'warning',
    hint: 'Yêu cầu đăng tin bán đang chờ Admin duyệt.',
  },
  DA_DUYET: {
    label: 'Đã duyệt',
    tone: 'success',
    hint: 'Tài khoản đã được duyệt, bạn có thể đăng tin bán.',
  },
  TU_CHOI: { label: 'Bị từ chối', tone: 'danger', hint: '' },
};

function resolveStatusKey(profile) {
  if (!profile?.laKhBan) return 'CHI_MUA';
  return STATUS[profile.trangThaiDuyet] ? profile.trangThaiDuyet : 'CHO_DUYET';
}

function StatusBadge({ status }) {
  if (status.tone === 'danger') {
    return (
      <span className={`${styles.badge} ${styles.badgeDanger}`}>
        <Icon name="warning" size={14} />
        {status.label}
      </span>
    );
  }
  return (
    <span className={styles.badge}>
      <span className={`${styles.dot} ${styles[status.tone]}`} aria-hidden="true" />
      {status.label}
    </span>
  );
}

export default function DangTinBanStatus({
  profile,
  isPending = false,
  hasUnsavedChanges = false,
  disabled = false,
  onGuiLai,
}) {
  const titleId = useId();
  const unsavedNoteId = useId();
  const statusKey = resolveStatusKey(profile);
  const status = STATUS[statusKey];

  return (
    <section className={styles.block} aria-labelledby={titleId}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          Đăng tin bán
        </h2>
        <StatusBadge status={status} />
      </div>

      {status.hint && <p className={styles.hint}>{status.hint}</p>}

      {statusKey === 'TU_CHOI' && (
        <div className={styles.rejectBox} role="alert">
          <p className={styles.reason}>
            <span className={styles.reasonLabel}>Lý do từ chối:</span>{' '}
            {profile?.lyDoTuChoi || 'Không có lý do cụ thể'}
          </p>
          <p className={styles.guide}>
            Vui lòng sửa lại thông tin (Số CCCD, email, số điện thoại...), bấm Lưu thông tin, sau đó
            gửi lại yêu cầu để Admin duyệt.
          </p>
          <button
            type="button"
            className={styles.resendButton}
            onClick={onGuiLai}
            disabled={isPending || disabled || hasUnsavedChanges}
            aria-busy={isPending}
            aria-describedby={hasUnsavedChanges ? unsavedNoteId : undefined}
          >
            {isPending ? 'Đang gửi...' : 'Gửi lại yêu cầu'}
          </button>
          {hasUnsavedChanges && (
            <p id={unsavedNoteId} className={styles.unsavedNote}>
              Bạn có thay đổi chưa lưu. Bấm Lưu thông tin trước khi gửi lại yêu cầu.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
