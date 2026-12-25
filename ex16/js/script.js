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
    const taoPhanTu = (viec) => {
        const li = document.createElement("li");
        li.dataset.id = viec.id;
        if (viec.done) li.classList.add("done");

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";
        oKiem.setAttribute("role", "checkbox");
        oKiem.setAttribute("tabindex", "0");
        oKiem.setAttribute("aria-checked", String(viec.done));
        oKiem.setAttribute("aria-label", "Hoàn thành: " + viec.ten);

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.className = "nut-xoa";
        nutXoa.type = "button";
        nutXoa.textContent = "Xoá";
        nutXoa.setAttribute("aria-label", "Xoá: " + viec.ten);

        li.append(oKiem, tenViec, nutXoa);
        return li;
    };

    function capNhatGiaoDien() {
        const conLai = congViec.filter((v) => !v.done).length;
        chanTrang.textContent = "Còn " + conLai + " việc chưa hoàn thành";
        if (thongBaoRong) thongBaoRong.hidden = congViec.length > 0;
    }

    function render() {
        const frag = document.createDocumentFragment();
        congViec.forEach((viec) => frag.appendChild(taoPhanTu(viec)));
        danhSach.innerHTML = "";
        danhSach.appendChild(frag);
        capNhatGiaoDien();
    }

    const timViec = (id) => congViec.find((v) => v.id === id);

    function datTrangThaiLoi(coLoi) {
        oNhap.classList.toggle("loi", coLoi);
        oNhap.setAttribute("aria-invalid", String(coLoi));
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const ten = oNhap.value.trim();
        if (ten === "") {
            datTrangThaiLoi(true);
            oNhap.focus();
            return;
        }
        datTrangThaiLoi(false);

        const viec = { id: Date.now(), ten: ten, done: false };
        congViec.push(viec);
        danhSach.appendChild(taoPhanTu(viec));
        luuDuLieu();
        capNhatGiaoDien();

        oNhap.value = "";
        oNhap.focus();
    });

    oNhap.addEventListener("input", () => {
        if (oNhap.value.trim() !== "") datTrangThaiLoi(false);
    });

    render();
})();