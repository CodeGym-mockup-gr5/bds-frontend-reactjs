import Icon from '../../../components/Icon';
import { getFileExtension } from '../utils/bieuMauValidation';
import styles from './BieuMauFileIcon.module.css';

const FILE_TYPES = {
  pdf: { icon: 'file', className: styles.pdf },
  doc: { icon: 'file', className: styles.word },
  docx: { icon: 'file', className: styles.word },
  xls: { icon: 'fileSheet', className: styles.excel },
  xlsx: { icon: 'fileSheet', className: styles.excel },
};

export default function BieuMauFileIcon({ fileName = '', loaiTep = '' }) {
  const extension = (loaiTep || getFileExtension(fileName)).toLowerCase();
  const type = FILE_TYPES[extension] ?? { icon: 'file', className: styles.other };

  return (
    <span className={`${styles.icon} ${type.className}`} title={extension.toUpperCase()}>
      <Icon name={type.icon} size={20} />
    </span>
  );
}
