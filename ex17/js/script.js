(() => {
    const form = document.getElementById("formDk");
    const hoten = document.getElementById("hoten");
    const email = document.getElementById("email");
    const matkhau = document.getElementById("matkhau");
    const xacnhan = document.getElementById("xacnhan");
    const thongBao = document.getElementById("tb-thanh-cong");

    if (!form || !hoten || !email || !matkhau || !xacnhan) return;

    const regexEmail =
        /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

    const daCham = {
        hoten: false,
        email: false,
        matkhau: false,
        xacnhan: false,
    };
    let daGui = false;

    function kiemTraHoTen(giaTri) {
        if (giaTri.trim() === "") return "Họ và tên không được để trống";
        if (giaTri.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
        return "";
    }

    function kiemTraEmail(giaTri) {
        const gt = giaTri.trim();
        if (gt === "") return "Email không được để trống";
        if (gt.length > 254) return "Email quá dài (tối đa 254 ký tự)";
        const viTriAt = gt.indexOf("@");
        if (viTriAt === -1) return "Email không hợp lệ (thiếu @)";
        if (viTriAt > 64) return "Email không hợp lệ (phần trước @ quá dài)";
        if (!regexEmail.test(gt)) return "Email không hợp lệ (kiểm tra lại tên miền)";
        return "";
    }

    function kiemTraMatKhau(giaTri) {
        if (giaTri === "") return "Mật khẩu không được để trống";
        if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
        return "";
    }

    function kiemTraXacNhan(giaTri) {
        if (giaTri === "") return "Vui lòng nhập lại mật khẩu";
        if (giaTri !== matkhau.value) return "Mật khẩu xác nhận không khớp";
        return "";
    }

})();