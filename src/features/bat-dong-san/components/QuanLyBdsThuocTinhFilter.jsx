import { HUONG_OPTIONS, LOAI_BDS_OPTIONS, VI_TRI_OPTIONS } from '../constants/batDongSanOptions';
import { FilterInput, FilterSelect } from './QuanLyBdsFilterFields';

const SELECT_FIELDS = [
  { name: 'loaiBds', label: 'Loại BĐS', options: LOAI_BDS_OPTIONS, allLabel: 'Tất cả loại' },
  { name: 'viTri', label: 'Vị trí', options: VI_TRI_OPTIONS, allLabel: 'Tất cả vị trí' },
  { name: 'huong', label: 'Hướng', options: HUONG_OPTIONS, allLabel: 'Tất cả hướng' },
];

const NUMBER_FIELDS = [
  { name: 'dienTichTu', label: 'Diện tích từ (m²)', placeholder: 'Ví dụ 50', inputMode: 'decimal' },
  {
    name: 'dienTichDen',
    label: 'Diện tích đến (m²)',
    placeholder: 'Ví dụ 120,5',
    inputMode: 'decimal',
  },
  {
    name: 'giaTu',
    label: 'Giá từ (VNĐ)',
    placeholder: 'Ví dụ 1.000.000.000',
    inputMode: 'numeric',
  },
  {
    name: 'giaDen',
    label: 'Giá đến (VNĐ)',
    placeholder: 'Ví dụ 3.200.000.000',
    inputMode: 'numeric',
  },
];

export function QuanLyBdsSelectFilters({ filter, onChange }) {
  return SELECT_FIELDS.map((field) => (
    <FilterSelect
      key={field.name}
      name={field.name}
      label={field.label}
      options={field.options}
      allLabel={field.allLabel}
      value={filter[field.name]}
      onChange={onChange}
    />
  ));
}

export function QuanLyBdsRangeFilters({ filter, errors, onChange, onBlur }) {
  return NUMBER_FIELDS.map((field) => (
    <FilterInput
      key={field.name}
      name={field.name}
      label={field.label}
      placeholder={field.placeholder}
      inputMode={field.inputMode}
      value={filter[field.name]}
      error={errors[field.name]}
      onChange={onChange}
      onBlur={onBlur}
    />
  ));
}
