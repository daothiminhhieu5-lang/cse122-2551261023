(() => {
    const KHOA_LUU = "ex16-cong-viec";
    const form = document.getElementById("form-them");
    const oNhap = document.getElementById("o-nhap");
    const danhSach = document.getElementById("danh-sach");
    const chanTrang = document.getElementById("chan-trang");
    const thongBaoRong = document.getElementById("danh-sach-rong");

    if (!form || !oNhap || !danhSach || !chanTrang) return;

    const macDinh = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, ten: "Làm bài tập CSS Grid", done: false },
        { id: 3, ten: "Quay video OBS nộp bài", done: false },
    ];

    function docDuLieu() {
        try {
            const tho = localStorage.getItem(KHOA_LUU);
            if (tho === null) return null;
            const duLieu = JSON.parse(tho);
            if (!Array.isArray(duLieu)) return null;
            return duLieu.filter((v) =>
                v &&
                typeof v.id === "number" &&
                typeof v.ten === "string" &&
                typeof v.done === "boolean"
            );
        } catch {
            return null;
        }
    }

    function luuDuLieu() {
        try {
            localStorage.setItem(KHOA_LUU, JSON.stringify(congViec));
        } catch {
            // Bỏ qua nếu trình duyệt không cho lưu.
        }
    }

    let congViec = docDuLieu() || macDinh;

})();