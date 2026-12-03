const CHINH_SACH_BAO_MAT_DATA = {
  id: 'chinh-sach-bao-mat',
  breadcrumbLabel: 'Chính sách bảo mật',
  tieuDe: 'Chính sách bảo mật',
  moTa:
    'Cam kết của Trung tâm Môi giới Bất động sản REALIA về việc thu thập, sử dụng, lưu trữ và ' +
    'bảo vệ dữ liệu cá nhân của Khách hàng.',
  ngayCapNhat: '01/01/2026',
  mucLucTieuDe: 'Mục lục chính sách',
  cacMuc: [
    {
      id: 'muc-dich-va-pham-vi-thu-thap',
      tieuDe: '1. Mục đích và phạm vi thu thập thông tin cá nhân',
      doanVan: [
        {
          id: 'tt-1',
          noiDung:
            'REALIA chỉ thu thập các thông tin cần thiết để xác thực tài khoản, hỗ trợ kết nối ' +
            'nhu cầu mua bán bất động sản, lập hồ sơ giao dịch và chăm sóc Khách hàng.',
        },
      ],
      danhSach: [
        {
          id: 'tt-li-1',
          nhan: 'Thông tin định danh tài khoản',
          noiDung:
            'Tên đăng nhập, họ và tên, số điện thoại, địa chỉ email và thông tin liên hệ cơ ' +
            'bản khi Khách hàng đăng ký hoặc được Nhân viên tạo hồ sơ.',
        },
        {
          id: 'tt-li-2',
          nhan: 'Thông tin xác minh quyền bán',
          noiDung:
            'Số Căn cước công dân (CCCD) được thu thập khi Khách hàng đăng ký hoặc gửi yêu ' +
            'cầu mở quyền đăng tin bán bất động sản.',
        },
        {
          id: 'tt-li-3',
          nhan: 'Dữ liệu nghiệp vụ trên hệ thống',
          noiDung:
            'Thông tin tin đăng bất động sản, hình ảnh tài sản, nhu cầu mua và lịch sử giao ' +
            'dịch phát sinh tại trung tâm.',
        },
      ],
    },
    {
      id: 'pham-vi-su-dung-va-phan-quyen',
      tieuDe: '2. Phạm vi sử dụng và phân quyền tiếp cận dữ liệu',
      doanVan: [
        {
          id: 'sd-1',
          noiDung:
            'Thông tin cá nhân của Khách hàng chỉ được sử dụng trong phạm vi nội bộ Trung tâm ' +
            'Môi giới Bất động sản REALIA phục vụ đúng mục đích tư vấn, xác minh quyền bán, ' +
            'hỗ trợ giao dịch và gửi thông báo liên quan đến tài khoản.',
        },
      ],
      danhSach: [
        {
          id: 'sd-li-1',
          nhan: 'Phân quyền hiển thị thông tin chủ sở hữu',
          noiDung:
            'Trên hệ thống, Nhân viên môi giới chỉ được xem Mã khách hàng và họ tên chủ sở ' +
            'hữu bất động sản để phục vụ tư vấn; số điện thoại cá nhân chỉ Quản trị viên và ' +
            'chính Khách hàng chủ sở hữu mới có quyền xem.',
        },
        {
          id: 'sd-li-2',
          nhan: 'Cam kết không chia sẻ trái phép',
          noiDung:
            'REALIA không bán, trao đổi hoặc cung cấp thông tin cá nhân của Khách hàng cho ' +
            'bên thứ ba vì mục đích thương mại, trừ trường hợp có yêu cầu bằng văn bản từ cơ ' +
            'quan nhà nước có thẩm quyền.',
        },
      ],
    },
    {
      id: 'thoi-gian-luu-tru-du-lieu',
      tieuDe: '3. Thời gian lưu trữ dữ liệu',
      doanVan: [
        {
          id: 'lt-1',
          noiDung:
            'Dữ liệu cá nhân và hồ sơ Khách hàng được lưu trữ trong suốt thời gian tài khoản ' +
            'còn hoạt động trên hệ thống REALIA hoặc đến khi Khách hàng có yêu cầu chấm dứt ' +
            'sử dụng dịch vụ.',
        },
        {
          id: 'lt-2',
          noiDung:
            'Đối với các bản ghi liên quan đến giao dịch bất động sản đã phát sinh, hệ thống ' +
            'áp dụng cơ chế xóa mềm và lưu trữ lịch sử theo thời hạn quy định của pháp luật ' +
            'về kế toán, môi giới bất động sản nhằm phục vụ đối soát và bảo vệ quyền lợi hợp ' +
            'pháp của các bên.',
        },
      ],
      danhSach: [],
    },
    {
      id: 'cam-ket-bao-mat-thong-tin',
      tieuDe: '4. Cam kết bảo mật thông tin khách hàng',
      doanVan: [
        {
          id: 'bm-1',
          noiDung:
            'REALIA áp dụng các biện pháp kỹ thuật và quản trị phù hợp nhằm ngăn chặn việc ' +
            'truy cập, sử dụng hoặc tiết lộ trái phép dữ liệu cá nhân của Khách hàng.',
        },
      ],
      danhSach: [
        {
          id: 'bm-li-1',
          nhan: 'Bảo vệ thông tin xác thực',
          noiDung:
            'Mật khẩu của người dùng được mã hóa một chiều trên máy chủ, không lưu trữ dưới ' +
            'dạng văn bản thuần và không hiển thị trong nhật ký hệ thống.',
        },
        {
          id: 'bm-li-2',
          nhan: 'Kiểm soát phiên đăng nhập',
          noiDung:
            'Phiên đăng nhập sử dụng mã xác thực theo từng phiên trình duyệt và tự động khóa ' +
            'tài khoản tạm thời sau nhiều lần nhập sai mật khẩu liên tiếp để ngăn ngừa tấn ' +
            'công dò mật khẩu.',
        },
        {
          id: 'bm-li-3',
          nhan: 'Phân quyền chặt chẽ phía máy chủ',
          noiDung:
            'Mọi yêu cầu truy xuất dữ liệu đều được xác thực và kiểm tra vai trò trực tiếp ' +
            'tại máy chủ trước khi phản hồi.',
        },
      ],
    },
    {
      id: 'quyen-cua-khach-hang',
      tieuDe: '5. Quyền tra cứu, chỉnh sửa và yêu cầu xóa dữ liệu',
      doanVan: [
        {
          id: 'qk-1',
          noiDung:
            'Khách hàng hoàn toàn chủ động kiểm soát thông tin cá nhân của mình trên nền tảng ' +
            'REALIA thông qua khu vực quản lý tài khoản hoặc liên hệ trực tiếp bộ phận hỗ trợ.',
        },
      ],
      danhSach: [
        {
          id: 'qk-li-1',
          nhan: 'Tra cứu và tự cập nhật',
          noiDung:
            'Khách hàng có thể đăng nhập để xem, chỉnh sửa thông tin cá nhân, đổi mật khẩu ' +
            'hoặc quản lý danh sách tin đăng và nhu cầu của mình.',
        },
        {
          id: 'qk-li-2',
          nhan: 'Yêu cầu chỉnh sửa hoặc xóa dữ liệu',
          noiDung:
            'Khi cần cập nhật thông tin định danh đặc biệt hoặc yêu cầu ngừng xử lý, xóa ' +
            'dữ liệu cá nhân, Khách hàng gửi yêu cầu qua Hotline hoặc Email của trung tâm để ' +
            'được xác minh và phản hồi trong thời gian sớm nhất.',
        },
      ],
    },
    {
      id: 'dau-moi-lien-he-bao-mat',
      tieuDe: '6. Đầu mối liên hệ và tiếp nhận phản hồi bảo mật',
      doanVan: [
        {
          id: 'lh-1',
          noiDung:
            'Nếu có bất kỳ câu hỏi, góp ý hoặc khiếu nại nào liên quan đến Chính sách bảo mật ' +
            'hay nghi ngờ rò rỉ thông tin cá nhân, Khách hàng vui lòng liên hệ trực tiếp đầu ' +
            'mối quản trị của Trung tâm Môi giới Bất động sản REALIA theo thông tin bên dưới.',
        },
      ],
      danhSach: [
        {
          id: 'lh-li-1',
          nhan: 'Đơn vị quản lý',
          noiDung: 'Trung tâm Môi giới Bất động sản REALIA',
        },
        {
          id: 'lh-li-2',
          nhan: 'Địa chỉ trụ sở',
          noiDung: 'Tầng 31, Keangnam Hanoi Landmark, Phạm Hùng, Nam Từ Liêm, Hà Nội',
        },
        {
          id: 'lh-li-3',
          nhan: 'Hotline hỗ trợ',
          noiDung: '1900 1881',
        },
        {
          id: 'lh-li-4',
          nhan: 'Email tiếp nhận',
          noiDung: 'hotro@realia.com.vn',
        },
      ],
    },
  ],
};

export default CHINH_SACH_BAO_MAT_DATA;
