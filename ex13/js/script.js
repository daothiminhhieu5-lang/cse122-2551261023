const gioChuc = document.getElementById('gio-chuc');
const gioDonVi = document.getElementById('gio-donvi');
const phutChuc = document.getElementById('phut-chuc');
const phutDonVi = document.getElementById('phut-donvi');
const giayChuc = document.getElementById('giay-chuc');
const giayDonVi = document.getElementById('giay-donvi');

const dsHaiCham = document.querySelectorAll('.hai-cham');
const loiChao = document.getElementById('loi-chao');


const hienSo = (the, so) => {
  the.src = `images/0${so}.gif`;
};

const hienCapSo = (theChuc, theDonVi, n) => {
  const chuoi = String(n).padStart(2, '0');
  hienSo(theChuc, chuoi[0]);
  hienSo(theDonVi, chuoi[1]);
};