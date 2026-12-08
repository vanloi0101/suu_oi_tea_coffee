# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

static HTML/CSS/vanilla JavaScript (delegated to the implementation assistant)

## Users

Gen Z, sinh viên và nhân viên văn phòng muốn tìm một quán cà phê nhỏ bên sông để ghé uống và thư giãn.

## Product Purpose

Giới thiệu SUU ƠI Tea & Coffee, không gian bên sông, các món uống hiện có và địa chỉ quán. Thành công là khách hiểu quán là gì, xem được menu và mở đường đi.

## Operating Context

Trang tĩnh cần mở trực tiếp trên trình duyệt hoặc qua máy chủ tĩnh, ưu tiên dùng trên điện thoại và dễ cập nhật dữ liệu món bằng JavaScript.

## Capabilities and Constraints

- Hiển thị menu theo danh mục, sắp xếp món và trạng thái còn/hết.
- Lọc menu theo danh mục.
- Mở Google Maps theo địa chỉ đã cấu hình và sao chép địa chỉ.
- Giữ dữ liệu menu trong `js/menu-data.js`.
- Không triển khai đặt món, giỏ hàng, thanh toán hoặc đăng nhập.
- Giờ mở cửa, số điện thoại và liên kết mạng xã hội chưa được cung cấp; không hiển thị dữ liệu giả.

## Brand Commitments

- Tên thương hiệu chính thức: SUU ƠI Tea & Coffee.
- Logo chữ: SUU ƠI; dòng phụ: TEA & COFFEE.
- Ngôn ngữ chính: tiếng Việt.
- Tinh thần: "A little coffee spot by the river."

## Evidence on Hand

- `images/douong.jpg`: ảnh quán bên sông.
- `images/quan.jpg`: ảnh hai ly đồ uống; không phải ảnh riêng cho từng món.
- Menu hiện có trong `js/menu-data.js`; cần chủ quán xác nhận giá mẫu trước khi xem là menu công bố.
- Địa chỉ theo brief: 263 Trần Xuân Soạn, Quận 7, TP.HCM.
- Chưa có số điện thoại, giờ mở cửa, đường dẫn TikTok hoặc Facebook.

## Product Principles

- Không tạo nút đặt món khi chưa có quy trình đặt hàng thật.
- Không biến ảnh dùng chung thành ảnh đại diện giả cho từng món.
- Ưu tiên menu và chỉ đường dễ dùng trên điện thoại.
- Giữ dữ liệu nội dung tách biệt để có thể kết nối API/CMS về sau.
