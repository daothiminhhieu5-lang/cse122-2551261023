# Bài tập HTML và CSS - Bài 21: Hệ thống bài tập Lập trình Web

## Mô tả

Trang giao diện hệ thống bài tập Lập trình Web với banner, logo, các banner quảng cáo và bố cục nội dung.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>` để phân chia bố cục rõ ràng.
- **CSS Grid (`grid-template-areas`)**: Khung `.khung-4-vung` chia bố cục 4 vùng gồm `banner`, `menu`, `main` và `qc`; cột `200px 1fr 160px`.
- **Bố cục 4 vùng**: `<header class="banner">`, `<nav class="menu-doc">`, `<main>` và `<aside class="quang-cao">`.
- **Flexbox**: Căn chỉnh logo và tiêu đề trong phần `.banner`; xếp dọc 2 banner quảng cáo trong `.quang-cao` (`gap: 14px`).
- **Hộp và khung nội dung**: `.hop-vang` màu vàng `#FFE082` chứa menu con nằm ngang; `.khung-nd` là khung nội dung bên dưới.
- **CSS Variables (`:root`)**: Quản lý tập trung màu sắc, kích thước sidebar/quảng cáo, khoảng cách và bo góc.
- **Hiệu ứng & nền**: Menu dùng `linear-gradient` từ `#C62828` đến `#8E0000`; banner dùng ảnh nền `Nen_banner.jpg` (`center / cover no-repeat`) kết hợp `background-blend-mode: multiply` để giữ nền đỏ `#C62828`.
- **Media query (`max-width: 768px`)**: Gộp bố cục về 1 cột trên màn hình nhỏ.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).
