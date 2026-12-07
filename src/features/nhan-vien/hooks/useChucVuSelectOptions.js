import useDanhSachChucVu from '../../chuc-vu/hooks/useDanhSachChucVu';

export default function useChucVuSelectOptions(current = null) {
  const { items, isPending, isError } = useDanhSachChucVu();
  const options = items.map((item) => ({ value: item.ma, label: item.ten }));
  const currentMa = current?.ma;

  if (currentMa && !options.some((option) => option.value === currentMa)) {
    const ten = current.ten || currentMa;
    const isRetired = !isPending && !isError;
    options.push({ value: currentMa, label: isRetired ? `${ten} (đã ngừng dùng)` : ten });
  }

  let placeholder = '-- Chọn chức vụ --';
  if (isPending) placeholder = 'Đang tải chức vụ...';
  else if (isError) placeholder = 'Không tải được danh sách chức vụ';

  return { options, placeholder, isPending, isError };
}
