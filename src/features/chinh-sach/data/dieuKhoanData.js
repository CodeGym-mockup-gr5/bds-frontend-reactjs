const DIEU_KHOAN_DATA = {
  id: 'dieu-khoan',
  breadcrumbLabel: 'Điều khoản thỏa thuận',
  tieuDe: 'Điều khoản thỏa thuận',
  moTa:
    'Quy định chung về việc truy cập, đăng ký tài khoản, đăng tin bất động sản và thực hiện giao ' +
    'dịch qua hệ thống Trung tâm Môi giới Bất động sản REALIA.',
  ngayCapNhat: '01/01/2026',
  mucLucTieuDe: 'Mục lục điều khoản',
  cacMuc: [
    {
      id: 'pham-vi-ap-dung',
      tieuDe: '1. Phạm vi áp dụng và giải thích thuật ngữ',
      doanVan: [
        {
          id: 'pv-1',
          noiDung:
            'Điều khoản thỏa thuận này điều chỉnh mối quan hệ giữa Trung tâm Môi giới Bất động ' +
            'sản REALIA và toàn bộ người truy cập, Khách hàng sử dụng dịch vụ mua bán bất động ' +
            'sản trên nền tảng REALIA.',
        },
        {
          id: 'pv-2',
          noiDung:
            'Bằng việc truy cập website, tạo tài khoản hoặc sử dụng các tính năng của hệ thống, ' +
            'Khách hàng xác nhận đã đọc, hiểu rõ và đồng ý tuân thủ toàn bộ quy định dưới đây.',
        },
      ],
      danhSach: [
        {
          id: 'pv-li-1',
          nhan: 'Bất động sản (BĐS)',
          noiDung:
            'Nhà ở, đất ở hoặc tài sản gắn liền với đất được đăng bán hợp pháp trên hệ thống.',
        },
        {
          id: 'pv-li-2',
          nhan: 'Khách hàng (KH)',
          noiDung:
            'Cá nhân hoặc tổ chức đăng ký tài khoản để tìm mua, gửi nhu cầu hoặc đăng tin bán BĐS.',
        },
        {
          id: 'pv-li-3',
          nhan: 'Tin đăng',
          noiDung:
            'Thông tin chi tiết về bất động sản do Khách hàng được cấp quyền bán, Nhân viên hoặc ' +
            'Quản trị viên tạo trên REALIA.',
        },
        {
          id: 'pv-li-4',
          nhan: 'Nhu cầu & Giao dịch',
          noiDung:
            'Nhu cầu mua bất động sản do Khách hàng gửi đến trung tâm và hồ sơ giao dịch mua ' +
            'bán được REALIA hỗ trợ kết nối, xác lập.',
        },
      ],
    },
    {
      id: 'dang-ky-va-duyet-tai-khoan',
      tieuDe: '2. Quy định đăng ký và phê duyệt quyền tài khoản',
      doanVan: [
        {
          id: 'tk-1',
          noiDung:
            'Khách hàng có thể tự đăng ký tài khoản miễn phí để tra cứu danh sách bất động sản, ' +
            'xem chi tiết thông tin và quản lý nhu cầu mua ngay sau khi hoàn tất đăng ký.',
        },
      ],
      danhSach: [
        {
          id: 'tk-li-1',
          nhan: 'Quyền đăng tin bán',
          noiDung:
            'Khách hàng có nhu cầu bán BĐS cần chọn yêu cầu đăng tin bán khi đăng ký (hoặc gửi ' +
            'yêu cầu bổ sung sau khi đăng nhập), cung cấp số CCCD hợp lệ và chờ Quản trị viên ' +
            'xác minh, phê duyệt.',
        },
        {
          id: 'tk-li-2',
          nhan: 'Trạng thái chờ duyệt',
          noiDung:
            'Trong thời gian chờ Quản trị viên duyệt quyền bán, tài khoản vẫn đăng nhập, xem ' +
            'BĐS và gửi nhu cầu mua bình thường nhưng chức năng đăng tin bán tạm khóa.',
        },
        {
          id: 'tk-li-3',
          nhan: 'Trách nhiệm bảo mật',
          noiDung:
            'Khách hàng chịu trách nhiệm giữ kín tên đăng nhập và mật khẩu; thông báo ngay cho ' +
            'REALIA nếu phát hiện dấu hiệu truy cập trái phép.',
        },
      ],
    },
    {
      id: 'quy-dinh-dang-tin-bds',
      tieuDe: '3. Quy định đăng tin bất động sản',
      doanVan: [
        {
          id: 'dt-1',
          noiDung:
            'Hệ thống REALIA chỉ hỗ trợ giao dịch mua và bán bất động sản, không cung cấp danh ' +
            'mục cho thuê. Tin đăng được hiển thị ngay sau khi tạo mà không qua bước duyệt tin ' +
            'trung gian, do đó người đăng chịu hoàn toàn trách nhiệm về tính chính xác của nội ' +
            'dung đã công bố.',
        },
      ],
      danhSach: [
        {
          id: 'dt-li-1',
          nhan: 'Trạng thái tin đăng',
          noiDung:
            'Mỗi tin đăng BĐS chỉ có 2 trạng thái: Có sẵn và Đã bán. Tin đăng không áp dụng ' +
            'trạng thái nháp hoặc chờ duyệt.',
        },
        {
          id: 'dt-li-2',
          nhan: 'Thông tin bắt buộc & định dạng',
          noiDung:
            'Người đăng phải cung cấp trung thực loại BĐS, địa chỉ, vị trí, hướng, diện tích, ' +
            'giá kỳ vọng (VNĐ) và thông tin pháp lý; ghi chú kèm theo tối đa 50 ký tự.',
        },
        {
          id: 'dt-li-3',
          nhan: 'Tiêu chuẩn hình ảnh',
          noiDung:
            'Ảnh tải lên phải đúng định dạng JPG hoặc PNG, tối thiểu 1 ảnh và tối đa 10 ảnh ' +
            'mỗi tin đăng, dung lượng mỗi ảnh không vượt quá 5MB; ảnh đầu tiên là ảnh đại diện.',
        },
        {
          id: 'dt-li-4',
          nhan: 'Nội dung bị nghiêm cấm',
          noiDung:
            'Cấm đăng tải thông tin giả mạo, tài sản đang tranh chấp pháp lý, nội dung vi phạm ' +
            'thuần phong mỹ tục hoặc chèn thông tin quảng cáo ngoài phạm vi giao dịch BĐS.',
        },
      ],
    },
    {
      id: 'nhu-cau-va-giao-dich',
      tieuDe: '4. Quy định về Nhu cầu mua và Giao dịch môi giới',
      doanVan: [
        {
          id: 'gd-1',
          noiDung:
            'Nhằm đảm bảo chất lượng kết nối giữa bên mua và bên bán, các yêu cầu nhu cầu và ' +
            'hồ sơ giao dịch được xử lý theo quy trình nghiệp vụ thống nhất của trung tâm.',
        },
      ],
      danhSach: [
        {
          id: 'gd-li-1',
          nhan: 'Xét duyệt nhu cầu',
          noiDung:
            'Nhu cầu mua BĐS do Khách hàng gửi có trạng thái Chờ duyệt và được Quản trị viên ' +
            'xem xét chuyển sang Đã duyệt trước khi phân bổ tư vấn.',
        },
        {
          id: 'gd-li-2',
          nhan: 'Cập nhật trạng thái sau giao dịch',
          noiDung:
            'Khi giao dịch mua bán được xác nhận hoàn tất, trạng thái bất động sản tương ứng ' +
            'tự động chuyển sang Đã bán để tránh bán trùng.',
        },
        {
          id: 'gd-li-3',
          nhan: 'Hạn chế xóa dữ liệu có giao dịch',
          noiDung:
            'Bất động sản đã bán hoặc đang có lịch sử giao dịch không được phép xóa nhằm bảo ' +
            'toàn chứng từ đối soát và quyền lợi các bên.',
        },
      ],
    },
    {
      id: 'quyen-va-nghia-vu',
      tieuDe: '5. Quyền và nghĩa vụ của Khách hàng và REALIA',
      doanVan: [
        {
          id: 'qn-1',
          noiDung:
            'Hai bên cam kết hợp tác minh bạch, tuân thủ đúng pháp luật Việt Nam về kinh doanh ' +
            'bất động sản và giao dịch điện tử.',
        },
      ],
      danhSach: [
        {
          id: 'qn-li-1',
          nhan: 'Quyền và nghĩa vụ của Khách hàng',
          noiDung:
            'Được sử dụng đầy đủ tính năng theo đúng vai trò đã được cấp; có nghĩa vụ cung cấp ' +
            'thông tin trung thực, cập nhật kịp thời khi thay đổi tình trạng tài sản và chịu ' +
            'trách nhiệm pháp lý đối với tin đăng của mình.',
        },
        {
          id: 'qn-li-2',
          nhan: 'Quyền và nghĩa vụ của REALIA',
          noiDung:
            'Duy trì hệ thống vận hành ổn định, hỗ trợ tư vấn và đối soát hồ sơ giao dịch; có ' +
            'quyền gỡ bỏ tin đăng vi phạm hoặc tạm khóa tài khoản có hành vi gian lận, gây ' +
            'ảnh hưởng đến uy tín trung tâm.',
        },
      ],
    },
    {
      id: 'trach-nhiem-va-tranh-chap',
      tieuDe: '6. Giới hạn trách nhiệm và giải quyết tranh chấp',
      doanVan: [
        {
          id: 'tc-1',
          noiDung:
            'REALIA đóng vai trò trung tâm môi giới kết nối thông tin và hỗ trợ quy trình giao ' +
            'dịch. Chúng tôi không chịu trách nhiệm đối với các thỏa thuận ngoài hệ thống không ' +
            'được xác nhận trong hồ sơ giao dịch chính thức của trung tâm.',
        },
        {
          id: 'tc-2',
          noiDung:
            'Mọi tranh chấp phát sinh liên quan đến việc sử dụng nền tảng sẽ được ưu tiên giải ' +
            'quyết thông qua thương lượng, hòa giải trên tinh thần thiện chí. Trường hợp không ' +
            'đạt được thỏa thuận, vụ việc sẽ được đưa ra cơ quan có thẩm quyền tại Việt Nam ' +
            'giải quyết theo quy định pháp luật hiện hành.',
        },
        {
          id: 'tc-3',
          noiDung:
            'REALIA có quyền cập nhật Điều khoản thỏa thuận khi cần thiết để phù hợp với quy ' +
            'định pháp luật và hoạt động vận hành. Phiên bản mới có hiệu lực ngay khi được ' +
            'công bố trên trang này.',
        },
      ],
      danhSach: [],
    },
  ],
};

export default DIEU_KHOAN_DATA;
