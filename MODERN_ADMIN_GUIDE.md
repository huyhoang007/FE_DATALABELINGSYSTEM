# Modern Admin Panel - Hướng dẫn sử dụng

## 🎯 Tổng quan

Modern Admin Panel là phiên bản chuyên dụng dành riêng cho Administrator với giao diện dark theme hiện đại và đầy đủ tính năng quản trị hệ thống Data Labeling.

## 👑 Đặc điểm nổi bật

### 🎨 Giao diện Modern Dark Theme
- **Dark Glassmorphism**: Hiệu ứng kính mờ với backdrop blur
- **Gradient Backgrounds**: Nền gradient đẹp mắt
- **Smooth Animations**: Hiệu ứng chuyển động mượt mà
- **Professional Layout**: Bố cục chuyên nghiệp, dễ sử dụng

### 🔐 Chỉ dành cho Admin
- Chỉ Admin mới có thể truy cập
- Toàn quyền quản lý hệ thống
- Các tính năng quản trị cao cấp
- Bảo mật và kiểm soát truy cập

## 📋 Các trang chức năng

### 1. 📊 Dashboard - Tổng quan hệ thống
**Mục đích**: Theo dõi tổng quan hoạt động hệ thống

**Tính năng**:
- Thống kê tổng quan (người dùng, dự án, nhiệm vụ, dữ liệu)
- Biểu đồ tiến độ và xu hướng
- Hoạt động gần đây của người dùng
- Trạng thái hệ thống real-time
- Thông báo và cảnh báo quan trọng

**Thông tin hiển thị**:
- Tổng số người dùng: 1,234 (+12%)
- Dự án đang hoạt động: 56 (+8%)
- Nhiệm vụ hoàn thành: 2,890 (+23%)
- Dữ liệu đã gán nhãn: 45.2GB (+15%)

### 2. 👥 Quản lý người dùng
**Mục đích**: Quản lý tài khoản và phân quyền người dùng

**Tính năng**:
- Xem danh sách tất cả người dùng
- Tạo tài khoản người dùng mới
- Chỉnh sửa thông tin người dùng
- Phân quyền vai trò (Admin, Manager, Annotator, Reviewer)
- Kích hoạt/vô hiệu hóa tài khoản
- Theo dõi hoạt động đăng nhập
- Tìm kiếm và lọc người dùng

**Vai trò hỗ trợ**:
- 👑 **Admin**: Toàn quyền quản lý hệ thống
- 👨‍💼 **Manager**: Quản lý dự án và nhóm
- ✏️ **Annotator**: Thực hiện gán nhãn dữ liệu
- 👁️ **Reviewer**: Kiểm duyệt chất lượng

### 3. 📁 Quản lý dự án
**Mục đích**: Quản lý các dự án gán nhãn dữ liệu

**Tính năng**:
- Tạo dự án mới với cấu hình chi tiết
- Theo dõi tiến độ dự án real-time
- Phân công thành viên vào dự án
- Quản lý nhiệm vụ và deadline
- Xem thống kê hiệu suất dự án
- Xuất báo cáo dự án
- Chuyển đổi giữa view Grid và List

**Thông tin dự án**:
- Tên và mô tả dự án
- Trạng thái (Active, Completed, Paused)
- Tiến độ hoàn thành (%)
- Số lượng nhiệm vụ và thành viên
- Deadline và mức độ ưu tiên
- Danh mục dự án

### 4. 📜 Nhật ký hệ thống (Audit Logs)
**Mục đích**: Theo dõi và giám sát tất cả hoạt động trong hệ thống

**Tính năng**:
- Ghi lại tất cả hoạt động của người dùng
- Theo dõi đăng nhập/đăng xuất
- Lịch sử thay đổi dữ liệu
- Phát hiện hoạt động bất thường
- Lọc theo thời gian và loại hoạt động
- Xuất báo cáo audit
- Cảnh báo bảo mật

**Loại hoạt động được ghi**:
- 🔐 Đăng nhập/đăng xuất
- 📁 Tạo/sửa/xóa dự án
- 👤 Quản lý người dùng
- 📤 Xuất dữ liệu
- ❌ Đăng nhập thất bại
- 🗑️ Xóa dữ liệu

### 5. ⚙️ Cài đặt hệ thống
**Mục đích**: Cấu hình và tùy chỉnh các thông số hệ thống

**Các tab cài đặt**:

#### ⚙️ Cài đặt chung
- Tên và mô tả hệ thống
- Cho phép đăng ký tự động
- Yêu cầu xác thực email
- Ngôn ngữ mặc định

#### 🔒 Bảo mật
- Thời gian hết hạn phiên đăng nhập
- Số lần đăng nhập sai tối đa
- Bật/tắt nhật ký audit
- Chính sách mật khẩu
- Xác thực 2 yếu tố

#### 📧 Cài đặt Email
- Cấu hình SMTP server
- Thông tin đăng nhập email
- Bật/tắt SSL/TLS
- Template email tự động

#### 💾 Lưu trữ
- Kích thước file tối đa
- Định dạng file được phép
- Thống kê dung lượng sử dụng
- Quản lý thư mục lưu trữ

#### 🔄 Sao lưu
- Lịch sao lưu tự động
- Khôi phục từ backup
- Quản lý file backup
- Thống kê backup

## 🚀 Cách sử dụng

### Bước 1: Truy cập Admin Panel
1. Mở http://localhost:3000
2. Chọn "👑 Vào Admin Panel"
3. Đăng nhập với tài khoản Admin

### Bước 2: Điều hướng
- Sử dụng sidebar bên trái để chuyển đổi giữa các trang
- Click vào toggle button để thu gọn/mở rộng sidebar
- Xem thông tin trang hiện tại ở top bar

### Bước 3: Quản lý người dùng
1. Vào trang "Quản lý người dùng"
2. Xem danh sách người dùng hiện tại
3. Click "Thêm người dùng" để tạo tài khoản mới
4. Sử dụng các nút hành động để chỉnh sửa/phân quyền

### Bước 4: Quản lý dự án
1. Vào trang "Quản lý dự án"
2. Xem thống kê tổng quan ở phần header
3. Chuyển đổi giữa Grid view và List view
4. Click "Tạo dự án mới" để thêm dự án

### Bước 5: Theo dõi hoạt động
1. Vào trang "Nhật ký hệ thống"
2. Xem thống kê hoạt động
3. Lọc theo thời gian và loại hoạt động
4. Xuất báo cáo khi cần

### Bước 6: Cấu hình hệ thống
1. Vào trang "Cài đặt"
2. Chọn tab tương ứng với cài đặt cần thay đổi
3. Điều chỉnh các thông số
4. Click "Lưu cài đặt" để áp dụng

## 🎨 Đặc điểm giao diện

### Color Scheme
- **Primary**: Purple gradient (#8b5cf6 → #7c3aed)
- **Background**: Dark blue gradient (#0f172a → #1e293b)
- **Cards**: Glassmorphism với backdrop blur
- **Text**: White (#f8fafc) và Gray (#94a3b8)

### Hiệu ứng đặc biệt
- **Hover Effects**: Transform và shadow changes
- **Glassmorphism**: Backdrop blur 20px
- **Smooth Transitions**: 0.2s ease cho tất cả animations
- **Gradient Buttons**: Linear gradients với hover effects

### Responsive Design
- Sidebar có thể thu gọn trên màn hình nhỏ
- Grid layout tự động điều chỉnh
- Mobile-friendly touch interactions

## 🔐 Bảo mật

### Kiểm soát truy cập
- Chỉ tài khoản Admin mới truy cập được
- Session management với timeout
- Audit logs cho tất cả hoạt động

### Bảo vệ dữ liệu
- Mã hóa thông tin nhạy cảm
- Backup tự động định kỳ
- Validation đầu vào nghiêm ngặt

## 📊 Thống kê và báo cáo

### Dashboard Metrics
- Real-time system status
- User activity trends
- Project completion rates
- Data processing statistics

### Audit Reports
- User activity logs
- Security incident reports
- System performance metrics
- Compliance reports

## 🛠️ Tính năng kỹ thuật

### Performance
- Lazy loading cho các component lớn
- Optimized rendering với React hooks
- Efficient state management
- Minimal re-renders

### Accessibility
- Keyboard navigation support
- Screen reader compatibility
- High contrast ratios
- Focus indicators

## 🎯 Lợi ích

### Cho Admin
- Toàn quyền kiểm soát hệ thống
- Giao diện trực quan, dễ sử dụng
- Thông tin tổng quan chi tiết
- Công cụ quản lý mạnh mẽ

### Cho tổ chức
- Quản lý tập trung hiệu quả
- Bảo mật và kiểm soát cao
- Báo cáo và thống kê chi tiết
- Khả năng mở rộng tốt

## 🔮 Tương lai

### Tính năng sắp có
- Dashboard customization
- Advanced analytics
- Multi-language support
- API management interface
- Automated workflows

### Cải tiến giao diện
- Theme customization
- Layout preferences
- Keyboard shortcuts
- Advanced filtering

Modern Admin Panel mang đến trải nghiệm quản trị hệ thống chuyên nghiệp với giao diện hiện đại và tính năng toàn diện!