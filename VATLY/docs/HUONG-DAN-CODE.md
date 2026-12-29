# Giải thích code cho người mới

## 1. Ba loại tệp
- **HTML** (`index.html`, `pages/`): khung trang, giống bộ xương. Trong đó có các ô trống như `<div id="list">` chờ JavaScript đổ dữ liệu vào.
- **CSS** (`css/`): màu sắc, khoảng cách, bố cục. `responsive.css` chỉ có tác dụng khi màn hình hẹp (`@media (max-width: ...)`).
- **JavaScript** (`js/`): làm trang "sống": đọc dữ liệu, bấm nút, vẽ hình.

## 2. Thứ tự nạp tệp (cuối mỗi trang HTML)
`seed.js` (dữ liệu) → `api.js` (cách lấy dữ liệu) → `main.js` (menu, hàm dùng chung) → `modules/*.js` (việc riêng của trang).
Tệp sau dùng được thứ do tệp trước tạo ra, nên không đổi thứ tự.

`<body data-page="courses">` cho JavaScript biết đang ở trang nào. `data-role="student"` nghĩa là chỉ sinh viên được vào.

## 3. LocalStorage và mock API
LocalStorage là một ngăn chứa chữ trong trình duyệt, tắt máy vẫn còn.
- `JSON.stringify` đổi dữ liệu thành chữ để cất; `JSON.parse` đổi ngược lại.
- `API.list/get/create/update/remove` tương ứng Đọc, Đọc một, Tạo, Sửa, Xoá.
- Mỗi hàm trả về **Promise**: "lời hứa sẽ đưa kết quả sau". Viết `.then(function (rows) {...})` nghĩa là "khi có dữ liệu thì làm việc này".
- `setTimeout(..., 250)` cố ý chờ 0,25 giây để thấy trạng thái đang tải.

## 4. main.js
- `$("#id")` lấy một phần tử trên trang, `$$(".lop")` lấy nhiều phần tử.
- `esc()` đổi `<` thành `&lt;`, để người dùng gõ mã vào ô nhập thì nó chỉ hiện ra như chữ.
- `loadInto()` hiện "Đang tải", chạy công việc, lỗi thì hiện nút Thử lại.
- `table()` nhận danh sách cột và hàng rồi tạo bảng.
- `formDialog()` tạo hộp thoại nhập liệu và kiểm tra bắt buộc, min, max.

## 5. Mô phỏng (modules/sim.js)
Thẻ `<canvas>` là tờ giấy vẽ. Gốc toạ độ ở **góc trên trái**, y tăng khi đi **xuống** (vì vậy công thức ném xiên viết `320 - độ_cao`).

Hoạt hình = lặp lại: tăng thời gian `t` → xoá giấy → vẽ lại. `requestAnimationFrame` nhờ trình duyệt gọi hàm ở khung hình kế tiếp (khoảng 60 lần/giây).

Công thức ném xiên:
- Đổi độ sang radian: `a = góc × π / 180`
- Thời gian bay: `T = 2·v·sin(a) / g`
- Vị trí: `x = v·cos(a)·t`, `y = v·sin(a)·t − g·t²/2`
- `k = 3.8` nghĩa là 1 mét vẽ thành 3,8 điểm ảnh.

Mỗi thí nghiệm gồm 4 phần: `name`, `params` (thanh trượt: mã, nhãn, nhỏ nhất, lớn nhất, bước), `info` (số liệu), `draw` (vẽ).

## 6. Biểu đồ lực (modules/fbd.js)
`FORCES` ghi mỗi lực và hướng đúng. `placed` ghi ô nào đang chứa lực nào. Khi chấm: so hướng đúng với ô đã đặt, mỗi lực đúng 2,5 điểm.

## 7. Quản lý (modules/manage.js)
Hàm `crud(cfg)` dùng cho 6 bảng: bài giảng, thí nghiệm, bài tập, đề, tài khoản, chương. Mỗi trang chỉ khai báo: bảng nào, cột nào, ô nhập nào, nút nào.

## 8. Bài tập tự luyện trước khi bảo vệ
1. Thêm học kỳ mới vào ô lọc ở `courses.html`.
2. Thêm một flashcard: sửa mảng `CARDS` trong `student.js`.
3. Đổi màu chính: sửa `--primary` trong `style.css`.
4. Thêm một câu hỏi trong `seed.js`, rồi khôi phục dữ liệu mẫu.
5. Thêm ô "Ghi chú" vào form chương: thêm một dòng vào `fields` trong `manage.js`.
6. Thêm thanh trượt "g" cho con lắc đơn (khó hơn).
