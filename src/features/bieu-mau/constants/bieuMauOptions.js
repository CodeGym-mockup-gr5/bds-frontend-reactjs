export const BIEU_MAU_QUERY_KEY = 'bieuMau';
export const BIEU_MAU_PAGE_SIZE = 10;

export const TEN_BIEU_MAU_MAX_LENGTH = 255;
export const NOI_DUNG_MAX_LENGTH = 5000;
export const TEP_MAX_SIZE = 10 * 1024 * 1024;
export const TEP_EXTENSIONS = ['pdf', 'doc', 'docx', 'xls', 'xlsx'];
export const TEP_ACCEPT = TEP_EXTENSIONS.map((extension) => `.${extension}`).join(',');

export const MSG_THIEU_THONG_TIN = 'Chưa nhập đủ thông tin cần thiết';
export const MSG_TEN_QUA_DAI = 'Tên biểu mẫu không được vượt quá 255 ký tự';
export const MSG_NOI_DUNG_QUA_DAI = 'Nội dung không được vượt quá 5000 ký tự';
export const MSG_LUU_THAT_BAI = 'Không thể lưu biểu mẫu lúc này. Vui lòng thử lại.';
export const MSG_XOA_THAT_BAI = 'Không thể xóa biểu mẫu lúc này. Vui lòng thử lại.';
export const MSG_TEP_CHUA_CO = 'Tệp mẫu chưa có trên hệ thống';
export const MSG_TEP_CONG_KHAI =
  'Không tải lên giấy tờ có thông tin cá nhân (đường dẫn tệp là công khai)';
