// Data proyek. Untuk menambah proyek baru, cukup salin satu objek dan isi.
//
// Kolom yang boleh dikosongkan, tidak akan ditampilkan kalau kosong:
//   jenis, tahun, teknologi, gambar, tautan.demo, tautan.kode
//
// PENTING, mohon periksa dan ganti sebelum dikumpulkan:
//   1. Deskripsi dan teknologi di bawah ini baru perkiraan awal, sesuaikan dengan proyek aslinya.
//   2. Isi tautan.demo (link website yang sudah online) dan tautan.kode (link GitHub).
//   3. Untuk gambar, simpan tangkapan layar di folder img/ lalu isi, misalnya gambar: "img/kostku.png"
export const dataProyek = [
  {
    nama: "KostKu",
    jenis: "Website pemesanan kost",
    deskripsi: "Website untuk membantu pencari kost melihat pilihan kamar dan melakukan pemesanan.",
    teknologi: ["HTML", "CSS", "JavaScript"],
    gambar: "",
    tautan: { demo: "", kode: "" }
  },
  {
    nama: "Pulse",
    jenis: "Website",
    deskripsi: "Proyek website Pulse buatanku.",
    teknologi: [],
    gambar: "",
    tautan: { demo: "", kode: "" }
  }
  // Contoh proyek baru, hapus tanda komentar lalu isi:
  // {
  //   nama: "Nama Proyek",
  //   jenis: "Jenis proyek",
  //   deskripsi: "Satu atau dua kalimat tentang proyek ini.",
  //   teknologi: ["HTML", "CSS"],
  //   gambar: "",
  //   tautan: { demo: "https://...", kode: "https://github.com/..." }
  // }
];
