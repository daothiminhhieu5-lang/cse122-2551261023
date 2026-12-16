# Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

Trang "Liên hệ với chúng tôi" gồm họ tên, email, số điện thoại, chủ đề, nội dung, hộp kiểm đồng ý nhận email và hai nút Gửi liên hệ / Nhập lại.

## Thông tin bài

- Độ khó: Cơ bản
- Trọng tâm: `<form>`, `<label for>` liên kết `<input id>`, các kiểu `text` / `email` / `tel`, `<select>`, `<textarea>`, `checkbox`, nút `submit` / `reset`
- Bố cục: CSS Grid cho hàng 2 cột (`1fr 1fr`, khoảng cách 16px), responsive xuống 1 cột trên màn hình hẹp
- Màu sắc: xanh cổ vịt `#0f766e` (header, nút Gửi liên hệ), xám nhạt `#e2e8f0` (nút Nhập lại)
- Không dùng ảnh ngoài

## Cấu trúc thư mục

```text
ex10/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Cách chạy

Cách 1: mở trực tiếp tệp `ex10/index.html` bằng trình duyệt.

Cách 2: chạy bằng máy chủ cục bộ:

```bash
cd ex10
python -m http.server 8000
```

Sau đó mở `http://localhost:8000` trên trình duyệt.

## Demo

[Xem mã nguồn bài 10](https://github.com/daothiminhhieu5-lang/cse122-2551261023/tree/main/ex10)