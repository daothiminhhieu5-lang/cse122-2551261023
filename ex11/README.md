# Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

Trang hiển thị 6 danh thắng tiêu biểu của Việt Nam, mỗi ảnh đặt trong thẻ `<figure>` kèm chú thích `<figcaption>`, trên nền giao diện tối.

## Ảnh giao diện

![Giao diện thư viện ảnh Việt Nam](images/screenshot.png)

## Thông tin bài

- Độ khó: Cơ bản
- Trọng tâm: cặp thẻ ngữ nghĩa `<figure>` / `<figcaption>`, lưới 3 cột `repeat(3, 1fr)`, đồng bộ chiều cao ảnh bằng `height: 170px; object-fit: cover;`
- Màu sắc: nền `#0f172a`, chữ `#e2e8f0`, mô tả phụ `#94a3b8`, khung ảnh `#1e293b`
- Bố cục: lưới 3 cột x 2 hàng, khoảng cách 18px, bo góc 10px

## Cấu trúc thư mục

```text
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── screenshot.png
```

## Cách chạy

Cách 1: mở trực tiếp tệp `ex11/index.html` bằng trình duyệt.

Cách 2: chạy bằng máy chủ cục bộ:

```bash
cd ex11
python -m http.server 8000
```

Sau đó mở `http://localhost:8000` trên trình duyệt.

## Mã nguồn

[Xem mã nguồn bài 11](https://github.com/daothiminhhieu5-lang/cse122-2551261023/tree/main/ex11)

## Tác giả

- Họ và tên: Đào Thị Minh Hiếu
- Mã sinh viên: 2551261023
- Lớp / Môn: <lâp trình web cơ bản> – CSE122, Đại học Thủy lợi
- Email liên hệ: <daothiminhhieu5@gmail.com>