Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

Trang web Liên hệ với chúng tôi được xây dựng bằng HTML5 và CSS3, cho phép khách hàng nhập thông tin và gửi yêu cầu liên hệ.

1. Thông tin bài tập
Độ khó: Cơ bản.
Trọng tâm: HTML5 Form, các loại trường nhập liệu và CSS Grid.
Công nghệ: HTML5, CSS3.
Giao diện: Responsive, hỗ trợ máy tính và thiết bị di động.
Tài nguyên hình ảnh: Không sử dụng ảnh ngoài.
2. Các thành phần của biểu mẫu

Biểu mẫu gồm các trường:

Họ và tên: input type="text".
Email: input type="email".
Số điện thoại: input type="tel".
Chủ đề: select gồm Hỏi về khoá học, Hỗ trợ kỹ thuật và Khác.
Nội dung: textarea với 4 hàng.
Hộp kiểm đồng ý nhận email phản hồi.
Hai nút Gửi liên hệ (submit) và Nhập lại (reset).

Các nhãn được liên kết với trường nhập liệu thông qua thuộc tính for và id.

3. Thiết kế giao diện
Khung biểu mẫu rộng tối đa 660px, bo góc 12px, nền trắng và có đổ bóng.
Header sử dụng màu xanh cổ vịt #0f766e, chữ trắng.
Các trường nhập liệu được bố trí thành hai cột bằng CSS Grid.
Khoảng cách giữa hai cột là 16px.
Trên màn hình hẹp, biểu mẫu tự động chuyển thành một cột.
Nút Gửi liên hệ có nền xanh cổ vịt #0f766e.
Nút Nhập lại có nền xám nhạt #e2e8f0.
4. Các cải tiến
Sử dụng required để kiểm tra các trường bắt buộc.
Sử dụng autocomplete hỗ trợ nhập thông tin.
Sử dụng pattern kiểm tra định dạng số điện thoại.
Giới hạn nội dung tối đa 500 ký tự bằng maxlength.
Bổ sung hiệu ứng hover và focus cho các nút, trường nhập liệu.
Thiết kế responsive cho màn hình điện thoại.
5. Cấu trúc thư mục
text
ex10/
├── index.html
├── README.md
└── css/
    └── style.css

6. Cách chạy chương trình

Cách 1: Mở trực tiếp tệp ex10/index.html bằng trình duyệt.

Cách 2: Sử dụng máy chủ cục bộ:

bash
cd ex10
python -m http.server 8000


Sau đó truy cập địa chỉ:

http://localhost:8000

7. Demo và mã nguồn

[Xem mã nguồn bài 10 trên GitHub](https://github.com/daothiminhhieu5-lang/cse122-2551261023/tree/main/ex10)