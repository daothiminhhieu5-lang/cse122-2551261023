# Bài 12: Lịch ngày (HTML, CSS và JavaScript)

## Mô tả

Trang lịch hiển thị năm, tháng, ngày và thứ (tiếng Việt). Khi mở trang, lịch và các ô nhập được điền sẵn theo ngày hôm nay. Người dùng có thể nhập ngày, tháng, năm khác (năm từ 1900 đến 2100) để xem. Nếu ngày không tồn tại (ví dụ 31/2), trang báo "Ngày không tồn tại, nhập lại!". Trang có lời chào theo thời điểm trong ngày: "Chào buổi sáng!", "Chào buổi chiều!", "Chào buổi tối!".

## Ảnh giao diện

![Giao diện trang lịch ngày](images/screenshot.jpg)

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    └── screenshot.jpg
```

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài extension **Live Server** (tác giả: Ritwick Dey) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Live Server (khuyên dùng):** mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code, hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Web server cục bộ (cần Python 3):** chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex12/
  ```

- **Mở trực tiếp:** mở `index.html` bằng trình duyệt.

## Tệp chính

- `index.html`: cấu trúc trang lịch, form nhập ngày và khu vực hiển thị lời chào.
- `css/style.css`: giao diện và bố cục trang lịch, hỗ trợ màn hình nhỏ và chế độ tối.
- `js/script.js`: hiển thị lịch, kiểm tra ngày hợp lệ, xử lý form và lời chào theo buổi.

## Tác giả

- Họ và tên: Đào Thị Minh Hiếu
- Mã sinh viên: 2551261023
- GitHub: [daothiminhhieu5-lang](https://github.com/daothiminhhieu5-lang)
- Lớp / Môn: Lập trình web cơ bản – CSE122, Đại học Thủy lợi