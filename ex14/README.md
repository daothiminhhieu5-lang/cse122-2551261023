# Bài 14: 6 kỳ quan thiên nhiên Việt Nam

## Mô tả

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam dưới dạng lưới thẻ, mỗi thẻ gồm ảnh, tên và mô tả ngắn. Dữ liệu lưu trong một mảng JavaScript, các thẻ được tạo tự động từ mảng đó.

## Ảnh giao diện

![Giao diện trang 6 kỳ quan](images/page_illustration .png)

## Kiến thức chính

- Mảng các đối tượng và `forEach`.
- Tạo phần tử bằng `createElement` và `DocumentFragment`.
- CSS Grid: 3 cột, còn 2 cột khi màn hình tối đa 800px, 1 cột khi tối đa 520px.
- Hiệu ứng nhấc thẻ khi rê chuột (`:hover`).

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── page_illustration .png
```

## Cách chạy

- Mở `index.html` bằng trình duyệt, hoặc dùng extension **Live Server** trong VS Code.
- Hoặc chạy tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex14/
  ```

## Tác giả

- Họ và tên: Đào Thị Minh Hiếu
- Mã sinh viên: 2551261023
- GitHub: [daothiminhhieu5-lang](https://github.com/daothiminhhieu5-lang)
- Lớp / Môn: Lập trình web cơ bản – CSE122, Đại học Thủy lợi