# Panduan Kontribusi — Nadi Clinic CRM

Terima kasih telah tertarik mengembangkan **Nadi Clinic CRM**! Dokumen ini menjelaskan alur kerja standar agar repositori tetap rapi, mudah dipahami, dan konsisten.

---

## Alur Kerja Git

1. **Fork** repositori ini ke akun GitHub Anda, lalu *clone* secara lokal.
2. Buat *branch* baru dari `main` sesuai jenis pekerjaan:
   - Fitur baru: `feat/<nama-fitur>` (contoh: `feat/export-csv-keuangan`)
   - Perbaikan bug: `fix/<deskripsi-singkat>` (contoh: `fix/kanban-mobile-scroll`)
   - Dokumentasi / refactor: `docs/<topik>` atau `refactor/<topik>`
3. Lakukan perubahan secara terfokus pada satu topik per *Pull Request*.

---

## Konvensi Kode & Desain

- **Struktur Modular**:
  - Komponen UI dapat digunakan ulang → `src/components/`
  - Halaman utama → `src/pages/`
  - Hook kustom → `src/hooks/`
  - Utilitas murni (tanpa React state) → `src/utils/`
  - Data contoh & konstanta → `src/data/mockData.js`
- **Ikon**: Gunakan `src/components/Icon.jsx` (`lucide-react`). Hindari menambahkan SVG ikon manual bila sudah tersedia di `lucide-react`.
- **Bahasa UI**: Gunakan bahasa Indonesia yang natural dan konsisten untuk label antarmuka pengguna; gunakan JSDoc ringkas pada fungsi/komponen baru.
- **Desain Full-Screen & Responsif**:
  - Warna latar utama adalah `#0b0e17` (`--bg`), aksen utama `#96ff05` (`--lime`), dan panel terang `#ffffff` (`--sheet`). Token desain ada di `src/styles/shell.css`.
  - Pastikan tidak ada `horizontal overflow` (`scrollWidth <= clientWidth`) di desktop (`1920px`, `1440px`, `1280px`), tablet (`768px`), maupun mobile (`375px`).

---

## Daftar Periksa Sebelum Pull Request

1. Jalankan `npm run build` dan pastikan build selesai tanpa error.
2. Uji aplikasi via `npm run dev` pada ukuran layar desktop dan mobile (minimal `375px` dan `1440px`).
3. Uji alur utama CRM:
   - Pindahkan kartu di **Pipeline CRM** (drag & drop atau dropdown).
   - Buka detail 360° prospek dan tambahkan catatan *follow-up*.
   - Tambah prospek baru, tambah janji temu, dan uji tombol **Reset Data Demo** di **Pengaturan**.
4. Pastikan tidak ada file sensitif (`.env`, kunci API) atau folder build (`dist/`) yang ikut ter-commit.
