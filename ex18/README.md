# Bài tập HTML và CSS - Bài 18: Bông điên điển – Món ngon mùa nước nổi

## Mô tả

Trang bài viết giới thiệu về bông điên điển — món ngon mùa nước nổi ở Đồng bằng sông Cửu Long, kèm hình ảnh minh họa và danh sách các hương vị miền Nam.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Dùng `<main>`, `<header>`, `<aside>`, `<figure>` để chia bố cục bài viết và hộp "Hương vị miền Nam".
- **CSS Grid (`grid-template-columns: 2fr 1fr`)**: Chia bài viết thành 2 cột gồm nội dung và ảnh minh họa.
- **Chữ cái đầu (`p:first-of-type::first-letter`)**: Tạo chữ cái lớn màu cam ở đầu đoạn văn đầu tiên bằng `float: left`.
- **CSS Multi-column (`columns: 2`)**: Chia danh sách 7 món trong hộp `.hop-phu` thành 2 cột, cách nhau `32px`.
- **CSS Variables (`:root`)**: Quản lý tập trung màu sắc, bo góc và khoảng cách.
- **Media query (`max-width: 700px`)**: Chuyển bố cục về 1 cột trên màn hình nhỏ.

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── page_illustration .png
```


