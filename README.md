# SUU ƠI Tea & Coffee

Website giới thiệu cho SUU ƠI Tea & Coffee, xây dựng bằng HTML, CSS và JavaScript thuần. Phiên bản hiện tại chỉ giới thiệu quán, thực đơn và địa chỉ; chưa có đặt món hoặc thanh toán.

## 🚀 Cách chạy website
1. Mở thư mục dự án trong VS Code.
2. Chạy `python -m http.server 8000` trong PowerShell hoặc dùng Live Server.
3. Mở `http://localhost:8000`.

## 🛠 Hướng dẫn cập nhật nội dung

### 1. Cập nhật Hình ảnh
- `images/douong.jpg`: ảnh không gian quán bên sông, dùng trong Hero và gallery.
- `images/quan.jpg`: ảnh hai ly đồ uống, dùng làm ảnh biên tập trong phần menu/gallery.
- `images/logongang.jpg` và `images/logonho.jpg`: logo gốc do quán cung cấp.
- `images/logongang.png`: logo ngang đã bỏ nền đen để dùng trên header sáng; `images/logongang-light.png` là bản sáng cho footer tối.
- Ảnh món hiện tại cùng trỏ tới `quan.jpg`, nên giao diện không lặp ảnh đó trên từng món. Mỗi món sẽ dùng ô minh họa theo danh mục cho đến khi có ảnh riêng.
- Khi có ảnh thật cho từng món hoặc góc quán, thêm file vào `images/` và cập nhật đường dẫn tương ứng trong `js/menu-data.js` hoặc `index.html`.

### 2. Cập nhật Thông tin quán
Thông tin quán tập trung trong `SUUOI_DATA.store` tại `js/menu-data.js`. Chỉ thêm giờ, điện thoại hoặc mạng xã hội khi quán cung cấp thông tin và đường dẫn chính xác. Địa chỉ này được dùng để tạo liên kết Google Maps, nội dung địa chỉ và chức năng sao chép.

### 3. Cập nhật Menu (Món uống)
Tất cả danh mục và dữ liệu món uống được quản lý tại file **`js/menu-data.js`**.

**Thêm/Sửa món:**
Mở file `js/menu-data.js`, tìm mảng `menuItems`. Thêm một object mới với cấu trúc:
```javascript
{
    id: 'ma-mon-khong-trung', // Bắt buộc, không dấu, không khoảng trắng
    name: 'Tên món',
    categoryId: 'ca-phe', // Phải khớp với id trong mảng categories
    price: 45000, // Số nguyên VNĐ. Nếu chưa công bố, để null
    image: 'images/ten-anh.jpg', // Ảnh riêng của món; nếu trùng đường dẫn, giao diện dùng minh họa danh mục
    description: 'Mô tả ngắn về món',
    status: 'available', // 'available' (Bán), 'sold_out' (Tạm hết), 'hidden' (Ẩn)
    sortOrder: 1 // Thứ tự hiển thị
}
```

Giữ nguyên `id` và `categoryId` ổn định. Giao diện ẩn món có `status: 'hidden'`, đánh dấu `sold_out` khi tạm hết, và không hiển thị giá khi `price` là `null`.