# Bài 13: Đồng hồ điện tử

## Mô tả

Trang hiển thị giờ hiện tại (giờ : phút : giây) bằng ảnh chữ số, cập nhật mỗi giây. Dấu hai chấm nhấp nháy theo giây. Bên dưới là lời chào theo thời gian trong ngày:

- 5h đến trước 11h: "Chào buổi sáng!"
- 11h đến trước 18h: "Chào buổi chiều!"
- Còn lại: "Chào buổi tối!"

## Ảnh giao diện

![Giao diện đồng hồ điện tử](images/page_illustration.png)

## Kiến thức chính

- Đối tượng `Date` để lấy giờ, phút, giây.
- Đổi thuộc tính `src` của ảnh để đổi chữ số.
- `setTimeout` để cập nhật đúng nhịp mỗi giây.
- Flexbox, biến CSS và `@media` cho màn hình nhỏ.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    ├── haicham.gif
    └── screenshot.jpg
```

## Cách chạy

- Mở `index.html` bằng trình duyệt, hoặc dùng extension **Live Server** trong VS Code.
- Hoặc chạy tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex13/
  ```

## Tác giả

- Họ và tên: Đào Thị Minh Hiếu
- Mã sinh viên: 2551261023
- GitHub: [daothiminhhieu5-lang](https://github.com/daothiminhhieu5-lang)
- Lớp / Môn: Lập trình web cơ bản – CSE122, Đại học Thủy lợi