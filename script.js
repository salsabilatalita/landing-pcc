// Menu HP
const menu = document.getElementById("menu");
document.getElementById("tombol").addEventListener("click", function () {
  menu.classList.toggle("aktif");
});

const bagan = [
  ["", "Administrator", "", ["Alfin Rozzaq Nirwana"]],
  ["", "Sekretaris Umum", "", ["Aisy Tsabita Amru"]],
  ["", "Sekretaris", "Sekretaris", ["Riztika Merista Indriani", "Fanisa Rahmania Hardiani", "Xeny Octavia Anggrainy"]],
  ["Bendahara", "Bendahara", "Bendahara", ["Ajrina Eka Putri", "Benayya Nohan Admiraldo", "Hilwa Azka Amalia Kukuh"]],
  ["Litbang", "Litbang", "Litbang", ["Akbar Hakim Muzaky", "Dwy Noor Fatimah", "Feby Yuanggi Putri", "Hafizh Iman Wicaksono", "Ika Fuji Astuti", "Muhammad Ihsan Naufal", "Muhammad Ilham Rijal Thaariq", "Wahyu Prasetyo Wibowo"]],
  ["Divisi HRD", "Kepala Divisi", "Staff", ["Vanesa Mutiara A.N", "Chelsa Bunga M", "Mikhael Surya Adeputra", "Noverico Dafa Putra Setiawan", "Sevia Sentra Hati"]],
  ["Divisi Humas", "Kepala Divisi", "Staff", ["Gianita Anargya Putri", "Ivan Priya Janitra", "Najwa Frizky Aulia"]],
  ["Divisi KRT", "Kepala Divisi", "Staff", ["Pranaja Luthfi Belian", "Mita Aulya Mustafa", "Muhammad Dzaky Afani", "Muhammad Faiq Audah", "Nur Aini Immawati", "Satrio Adzi Priambodo", "Suci Aulia Putri", "Ulfan Nayaka Dipta"]],
  ["Divisi Redaksi", "Kepala Divisi", "Staff", ["Audy Rahmania Wahyu Aji", "Maisarrah Khairunnisa Az-Zahra", "Nazriel Farras Khairiya Putra Sisworo", "Salma Cahyaningtyas"]],
  ["Divisi Workshop", "Kepala Divisi", "Staff", ["Abimanyu Gilar Waluyo", "DIMAS AJI MIRZA HAKIM", "Kurnia Angga Dimas Pratama", "Muhammad Ziddan Arrahman", "Rafif Ali Fahrezi", "Rahmatul Laila Nuur Arifah"]],
  ["Departemen Multimedia", "Kepala Departemen", "Staff", ["Muhammad Rhafi Hairy Muslim", "Ahmad Adi Nugroho", "Ahmad Fajril Falah", "M. Radhit Ulumudin"]],
  ["Departemen Network", "Kepala Departemen", "Staff", ["Dyo Langgeng Saputra", "Ahmad Aidan Novetra", "Muhammad Ramzi Ro_if", "Mukhlish Pratama Mulya"]],
  ["Departemen Software", "Kepala Departemen", "Staff", ["Riki Ulir Niam", "Labib Fauzi Khoirul Anam", "Muhammad Bahrul Qolbi Shufi", "Shafira Hasna Fauzi"]]
];

bagan.forEach(function ([judul, kepala, lain, daftar]) {
  const kartu = daftar.map(function (nama, i) {
    const foto = "assets/" + encodeURIComponent(nama) + ".webp";
    return `<div class="kartu"><img src="${foto}" alt="${nama}"><h3>${nama}</h3><p>${i === 0 ? kepala : lain}</p></div>`;
  }).join("");
  document.getElementById("bagan").innerHTML +=
    `<h2 class="judul">${judul}</h2><div class="baris">${kartu}</div>`;
});

const kegiatan = [
  ["RAKER.webp", "Raker", "26 Juli 2026"],
  ["SIDUM.webp", "Sidang Umum", "25 Juli 2026"],
  ["FAREWELL.webp", "Farewell", "18 April 2026"],
  ["REGEN.webp", "Regenerasi", "12 April 2026"],
  ["PCC_CLASS.webp", "PCC Class", "7 Maret 2026"],
  ["GTP.webp", "Goes To Public", "11 Februari 2026"],
  ["TECHCOMFEST.webp", "Techcomfest", "20 Januari 2026"]
];

kegiatan.forEach(function ([file, nama, tanggal]) {
  document.getElementById("daftar-kegiatan").innerHTML +=
    `<div class="kartu"><img src="assets/${file}" alt="${nama}"><h3>${nama}</h3><p>${tanggal}</p></div>`;
});