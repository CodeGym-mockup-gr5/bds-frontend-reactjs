import TableActionButton from '../../../components/TableActionButton';

const DISABLED_TITLE = 'Chỉ xem gợi ý cho nhu cầu đã duyệt';

export default function XemGoiYButton({ nhuCau, onClick }) {
  const isDaDuyet = nhuCau.trangThai === 'DA_DUYET';
  return (
    <TableActionButton
      icon="search"
      label="Xem"
      ariaLabel={`Xem gợi ý bất động sản cho nhu cầu ${nhuCau.maNc}`}
      disabled={!isDaDuyet}
      title={isDaDuyet ? undefined : DISABLED_TITLE}
      onClick={() => onClick(nhuCau)}
    />
  );
}
