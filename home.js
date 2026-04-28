// ===================================================
// DATA - ຂໍ້ມູນສະຖານທີ່ທັງໝົດ
// ===================================================
const places = [
  {
    id: 1,
    title: 'ເດີ່ນເຕະບານ New Arena',
    location: 'ບ້ານໂພນທອງ, ສີສັດຕະນາກ, ນະຄອນຫຼວງວຽງຈັນ',
    price: '400.000',
    unit: 'ກີບ/ຊົ່ວໂມງ',
    category: '⚽ ສະໜາມກິລາ',
    img: 'https://live.staticflickr.com/1554/26683968316_24d7d4c9e4_b.jpg',
    hours: '06:00 - 22:00 ທຸກວັນ',
    phone: '+856 20 5555 1111',
    rating: 4.8,
    reviews: 124,
    desc: 'ສະໜາມເຕະບານ New Arena ມີສິ່ງອຳນວຍຄວາມສະດວກຄົບຄ້ວງ ທັງຫຍ້າທຽມ FIFA Standard ໄຟ LED ສ່ອງສະຫວ່າງ ຫ້ອງອາບນ້ຳ ແລະ ພື້ນທີ່ຈອດລົດ. ເໝາະສຳລັບ 5 ຄົນ ຫາ 11 ຄົນ.',
    amenities: ['🚿 ຫ້ອງອາບນ້ຳ', '🚗 ທີ່ຈອດລົດ', '💡 ໄຟ LED', '🏆 ຫຍ້າທຽມ', '🥤 ຮ້ານຂາຍເຄື່ອງດື່ມ'],
  },
  {
    id: 2,
    title: 'ຮ້ານອາຫານ ເຂົ້າມັນໄກ່ 3ສະຫາຍ',
    location: 'ບ້ານໂພນທອງ, ສີສັດຕະນາກ, ນະຄອນຫຼວງວຽງຈັນ',
    price: '70.000',
    unit: 'ກີບ/ໂຕະ',
    category: '🍽️ ຮ້ານອາຫານ',
    img: 'https://cheewajit.com/app/uploads/2017/05/%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%82%E0%B8%B2%E0%B8%AB%E0%B8%A1%E0%B8%B9-%E0%B8%94%E0%B8%B4-%E0%B9%80%E0%B8%AD%E0%B8%A1%E0%B9%80%E0%B8%A1%E0%B8%AD%E0%B8%A3%E0%B8%B1%E0%B8%A5%E0%B8%94%E0%B9%8C-01.jpg',
    hours: '08:00 - 21:00 (ຫຍຸດວັນຈັນ)',
    phone: '+856 20 7777 2222',
    rating: 4.6,
    reviews: 89,
    desc: 'ຮ້ານອາຫານຊື່ດັງ ທີ່ຄົນຮັກ ສູດເດັດສ່ວນຕົວ ລົດຊາດເຂົ້າມັນໄກ່ ແທ້ ບໍ່ຜ່ານໄຂ ນ້ຳຊ຿ ຄໍ ອ່ວງໆ ເໝາະກັບທຸກໂອກາດ ທັງສ່ວນຕົວ ແລະ ກຸ່ມ.',
    amenities: ['❄️ ອາກາດເຢັນ', '📶 WiFi ຟຣີ', '🅿️ ທີ່ຈອດລົດ', '💳 ຮັບບັດ'],
  },
  {
    id: 3,
    title: 'ໂຮງແຮມ Landmark Mekong',
    location: 'ຖະໜົນຟ້າງຸ່ມ, ຈັນທະບູລີ, ນະຄອນຫຼວງວຽງຈັນ',
    price: '1.500.000',
    unit: 'ກີບ/ຄືນ',
    category: '🏨 ໂຮງແຮມ',
    img: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/46930155.jpg?k=b1ba5a63789436f56d2b883ffe54c6b69d1295f4d20f62ac5a984b220a919aa4&o=',
    hours: 'Check-in 14:00 / Check-out 12:00',
    phone: '+856 21 265 000',
    rating: 4.9,
    reviews: 312,
    desc: 'ໂຮງແຮມ 5 ດາວ ໃຈກາງນະຄອນຫຼວງ ວິວສວຍງາມຕໍ່ແມ່ນ້ຳຂອງ ຫ້ອງພັກ Deluxe ແລະ Suite ຄົບຄ້ວງ ພ້ອມ Rooftop Bar ແລະ ສະລອຍນ້ຳ.',
    amenities: ['🏊 ສະລອຍນ້ຳ', '🍳 ອາຫານເຊົ້າຟຣີ', '🏋️ ຟິດເນດ', '🧖 Spa', '🚗 ຮັບ-ສົ່ງ', '📶 WiFi ຟຣີ'],
  },
];

// ===================================================
// NAVIGATION - ໄປໜ້າ Detail
// ===================================================
function goToDetail(id) {
  const p = places.find(x => x.id === id);
  if (!p) return;

  // ໃສ່ຂໍ້ມູນລົງໃນໜ້າ Detail
  document.getElementById('detail-img').src = p.img;
  document.getElementById('detail-img').alt = p.title;
  document.getElementById('detail-title').textContent = p.title;
  document.getElementById('detail-badge').textContent = p.category;
  document.getElementById('detail-location').textContent = p.location;
  document.getElementById('detail-hours').textContent = p.hours;
  document.getElementById('detail-phone').textContent = p.phone;
  document.getElementById('detail-price').textContent = p.price + ' ' + p.unit;
  document.getElementById('detail-desc').textContent = p.desc;
  document.getElementById('booking-price').textContent = p.price + ' ກີບ';
  document.getElementById('booking-unit').textContent = '/ ' + p.unit.replace('ກີບ/', '');

  // ສ້າງດາວ Rating
  const full = Math.floor(p.rating);
  const half = p.rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  const stars = '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
  document.getElementById('detail-stars').textContent = stars;
  document.getElementById('detail-score').textContent = p.rating;
  document.getElementById('detail-count').textContent = `(${p.reviews} ຄົມເຫັນ)`;

  // ສ້າງ Amenity Tags
  document.getElementById('detail-amenities').innerHTML =
    p.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join('');

  // ສະລັບໜ້າ
  document.getElementById('page-home').classList.remove('active');
  document.getElementById('page-detail').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // ເກັບຂໍ້ມູນສະຖານທີ່ທີ່ເລືອກໄວ້
  window._currentPlace = p;
}

// ===================================================
// NAVIGATION - ກັບໜ້າ Home
// ===================================================
function goHome() {
  document.getElementById('page-detail').classList.remove('active');
  document.getElementById('page-home').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================================================
// BOOKING - ຢືນຢັນການຈອງ
// ===================================================
function submitBooking() {
  const date = document.getElementById('book-date').value;
  const time = document.getElementById('book-time').value;
  const guests = document.getElementById('book-guests').value;

  if (!date || !time) {
    alert('ກະລຸນາເລືອກວັນທີ ແລະ ເວລາກ່ອນ!');
    return;
  }

  const toast = document.getElementById('toast');
  toast.textContent = `🎉 ຈອງ "${window._currentPlace?.title}" ວັນທີ ${date} ${time} ສຳເລັດ!`;
  toast.style.display = 'block';

  setTimeout(() => {
    toast.style.display = 'none';
  }, 4000);
}

// ===================================================
// INIT - ເລີ່ມຕົ້ນໂປຣແກຣມ
// ===================================================