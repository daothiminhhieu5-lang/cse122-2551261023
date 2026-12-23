const calendarForm = document.getElementById("form-lich");
const dayInput = document.getElementById("nhap-ngay");
const monthInput = document.getElementById("nhap-thang");
const yearInput = document.getElementById("nhap-nam");
const errorMessage = document.getElementById("thong-bao-loi");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
