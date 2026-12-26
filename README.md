# Nadi Dasbor Klinik (Nadi Clinic CRM)

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.1.1-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19.1.1" /></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-6.4.1-20232A?style=for-the-badge&logo=vite&logoColor=646CFF" alt="Vite 6.4.1" /></a>
  <a href="https://lucide.dev/"><img src="https://img.shields.io/badge/Lucide_React-1.88.0-20232A?style=for-the-badge&logo=lucide&logoColor=F56565" alt="Lucide React" /></a>
  <a href="https://developer.mozilla.org/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS-Native_CSS-20232A?style=for-the-badge&logo=css&logoColor=38BDF8" alt="Native CSS" /></a>
  <a href="https://developer.mozilla.org/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-ES_Modules-20232A?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript ES Modules" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-96ff05?style=for-the-badge" alt="MIT License" /></a>
</p>

Aplikasi **Dasbor Admin & CRM Klinik** berbasis **React 19 + Vite 6** untuk mengelola operasional harian klinik dan layanan pasien secara terpadu — mulai dari pelacakan prospek Kanban, profil pasien 360°, antrean tugas *follow-up*, penjadwalan janji temu, katalog layanan, analitik *funnel*, hingga manajemen faktur keuangan.

![Tampilan Utama Dasbor Nadi Clinic CRM](./docs/images/01-dasbor.png)

---

## Tampilan Web

| Pipeline CRM (Kanban 5 Tahap) | Modal Profil Prospek 360° |
| :---: | :---: |
| ![Pipeline CRM Kanban](./docs/images/02-pipeline-kanban.png) | ![Modal Profil Prospek 360°](./docs/images/03-profil-360.png) |

| Direktori Pasien & Kontak 360° | Keuangan & Riwayat Faktur |
| :---: | :---: |
| ![Direktori Pasien & Kontak](./docs/images/04-pasien-kontak.png) | ![Keuangan & Riwayat Faktur](./docs/images/05-keuangan.png) |

<details>
<summary>Lihat Tampilan Responsif Mobile (390px)</summary>

<p align="center">
  <img src="./docs/images/06-mobile-dasbor.png" alt="Tampilan Responsif Mobile Nadi Dasbor Klinik" width="360" />
</p>

</details>

---

## Highlight Tampilan & UX

- **Tema Navy & Neon Lime**: Latar gradien navy (`#303d50` → `#0b0e17`), kartu gelap berpadu panel putih, warna aksen lime (`#96ff05` / `--lime`), tipografi `Outfit` (dimuat lokal), serta scrollbar kustom ramping.
- **Responsif Desktop, Tablet & Mobile**: Tata letak adaptif penuh dari layar lebar hingga mobile (`360px`–`1920px+`). Navigasi kapsul di bagian atas otomatis berubah menjadi *drawer* geser di bawah `1040px`, dan tabel data (`DataTable`) otomatis berubah menjadi daftar kartu bertumpuk.
- **Ikon Konsisten (`lucide-react`)**: Seluruh ikon dikelola terpusat di `src/components/Icon.jsx` dengan gaya garis bersih seragam ala shadcn/ui.
- **Komponen Interaktif Seragam**:
  - Dialog modal aksesibel (`src/components/Modal.jsx`) dengan *focus trap*, dukungan tombol `Escape`, serta klik area luar untuk menutup.
  - Notifikasi *toast* otomatis saat terjadi aksi (pindah tahap, tambah data, konfirmasi jadwal, pelunasan faktur, reset demo).
  - Dukungan pengurangan animasi (*Animasi antarmuka* pada Pengaturan maupun `prefers-reduced-motion`).

---

## Fitur & Halaman Lengkap

### Fitur Global (App Shell)
- **Pencarian Global (`Ctrl+K` / `Cmd+K`)**: Bilah pencarian di header untuk melompat cepat ke halaman mana saja, membuka profil prospek (`LD-xxx`), profil pasien (`PS-xxx`), atau pratinjau grafik analitik (tekan `Enter` untuk membuka hasil teratas).
- **Filter Global Dinamis**:
  - **Filter Layanan** (*Semua layanan*, *Klinik umum*, *Klinik gigi*, *Klinik anak*) aktif pada halaman `Dasbor`, `Pipeline CRM`, `Pasien & Kontak`, `Janji Temu`, `Analitik`, dan `Keuangan`.
  - **Filter Periode** (*Bulan ini*, *Bulan lalu*, *7 hari terakhir*) aktif pada halaman `Dasbor` dan `Analitik` untuk menskalakan metrik & visualisasi grafik.
- **Pesan Tim CRM & Notifikasi**: Tombol header untuk membuka modal percakapan tim (mendukung pengiriman balasan yang tersimpan lokal) dan modal ringkasan notifikasi harian dengan indikator titik belum dibaca (*unread*) serta pintasan ke `Pipeline CRM`.
- **Profil Pengguna**: Menampilkan nama administrator aktif, peran, dan *workspace* saat avatar header diklik.
- **Persistensi Lokal Otomatis (`localStorage`)**: Seluruh perubahan data (`leads`, `patients`, `appointments`, `followUps`, `invoices`, `settings`, `replies`, `unread`) tersimpan otomatis di peramban menggunakan hook `useLocalStorage` (prefix `nadi-crm-`).

### Daftar 10 Halaman Utama

1. **Dasbor (`Dasbor` — `DashboardPage.jsx`)**
   - **4 Kartu KPI Interaktif**: *Prospek pasien baru*, *Janji terjadwal*, *Tingkat konversi*, dan *Penggunaan SMS*, lengkap dengan grafik mini (batang/garis SVG), persentase pertumbuhan, dan klik untuk membuka modal rincian KPI.
   - **Strip Ringkasan Pipeline & Follow-up Prioritas**: Menampilkan total prospek aktif, estimasi nilai potensi (`Rp`), jumlah prospek pada 5 tahap *funnel*, jumlah tugas menunggu, serta 2 prospek teratas yang dapat diklik langsung ke profil 360°.
   - **5 Grafik Analitik Interaktif (`Charts.jsx`)** (masing-masing memiliki tombol `...` untuk membuka tampilan modal):
     - *Pesan suara per hari*: Heatmap kepadatan pesan per hari (`Sab`–`Jum`) & jam (`08.00`–`16.00 WIB`), tiap sel dapat diklik untuk rincian jumlah pesan.
     - *Prospek pasien per hari*: Grafik batang harian interaktif dengan sorotan *hover/focus/click* yang menampilkan persentase kenaikan dan jumlah prospek.
     - *Agen berkinerja terbaik*: Peringkat 3 metrik agen (*Respons prospek*, *Janji terbanyak*, *Konversi tertinggi*) beserta grafik *sparkline* SVG dan klik baris untuk detail capaian.
     - *5 kanal pemasaran teratas*: Grafik donat SVG interaktif (*Langsung* 36%, *Facebook* 27%, *Pencarian organik* 16%, *Iklan pencarian* 14%, *Instagram* 7%) dengan sorotan segmen & klik untuk rincian prospek per kanal.
     - *Alasan belum memesan*: Grafik batang sebar interaktif untuk 8 alasan batal/tunda (*Jadwal penuh*, *Menunda*, *Biaya*, *Lokasi*, *Belum siap*, *Jadwal bentrok*, *Lainnya*, *Tanpa respons*) dengan tooltip dan klik detail.

2. **Pipeline CRM (`Pipeline` — `PipelinePage.jsx`)**
   - Papan **Kanban 5 Tahap**: `Prospek Baru` → `Dihubungi` → `Terjadwal` → `Konsultasi` → `Pasien Aktif`, lengkap dengan jumlah prospek dan subtotal nilai (`Rp`) per kolom.
   - **Drag & Drop + Dropdown Tahap**: Kartu prospek dapat digeser antar kolom di desktop atau dipindahkan langsung lewat dropdown pada tiap kartu (ramah mobile & aksesibilitas).
   - **Filter Prioritas**: `Semua`, `Tinggi`, `Sedang`, dan `Normal` (berpadu dengan filter layanan global).
   - **Tambah Prospek Baru**: Modal form untuk menambahkan prospek baru beserta nomor telepon, email, layanan, kanal sumber, prioritas, agen PIC (`Kelsey` / `Marsha`), estimasi nilai (`Rp`), dan catatan awal.
   - **Modal Profil Prospek 360°**: Klik kartu mana saja untuk melihat info lengkap, mengganti tahap pipeline via chip tombol, melihat *timeline* catatan, serta menambahkan catatan *follow-up* baru.

3. **Pasien & Kontak (`Pasien` — `ContactsPage.jsx`)**
   - Direktori pasien dalam tabel responsif (`DataTable`) yang menampilkan kontak, layanan, segmen (`StatusPill`), jumlah & tanggal kunjungan terakhir, serta **Total Lifetime Value (LTV)**.
   - **Filter Segmen & Pencarian Cepat**: Filter segmen (`Semua`, `Pasien Aktif`, `VIP`, `Prospek`) dan kolom pencarian *inline* berdasarkan nama, nomor telepon, atau nama dokter.
   - **Modal Profil 360° Pasien**: Klik baris pasien untuk melihat ID pasien, segmen, dokter pilihan, total LTV, kontak telepon/WhatsApp & email, riwayat kunjungan, catatan medis/CRM, dan tombol pintasan ke halaman `Janji Temu`.

4. **Tugas Follow-up (`Follow-up` — `FollowUpPage.jsx`)**
   - Antrean tugas tindak lanjut tim CRM lintas kanal (`WhatsApp`, `Telepon`, `SMS`, `Email`) lengkap dengan *checkbox* untuk menandai selesai/menunggu.
   - **Filter Status Tugas**: `Semua`, `Menunggu`, dan `Selesai`.
   - **Tambah Tugas Follow-up**: Modal form untuk membuat tugas baru lengkap dengan nama pasien/prospek, deskripsi tugas, kanal, prioritas, tenggat waktu, dan agen PIC.

5. **Janji Temu (`Janji Temu` — `AppointmentsPage.jsx`)**
   - Daftar jadwal konsultasi pasien (`Tatap muka` maupun `Video`) beserta dokter penanggung jawab, pukul (WIB), dan status.
   - **Filter Status**: `Semua`, `Terkonfirmasi`, dan `Menunggu`.
   - **Aksi Konfirmasi & Tambah Jadwal**: Klik baris janji temu untuk melihat rincian dan menekan tombol **Konfirmasi janji temu** (jika status masih `Menunggu`), atau klik **Tambah janji** untuk menjadwalkan konsultasi baru (`dr. Intan`, `drg. Arif`, `dr. Nisa`).

6. **Layanan (`Layanan` — `ServicesPage.jsx`)**
   - Katalog kartu unit layanan klinik (*Klinik umum*, *Klinik gigi*, *Klinik anak*) yang menampilkan deskripsi layanan, total prospek, rata-rata nilai transaksi, dan tingkat konversi.
   - Klik salah satu kartu layanan untuk otomatis mengaktifkan filter layanan tersebut dan menuju `Pipeline CRM`.

7. **Analitik (`Analitik` — `AnalyticsPage.jsx`)**
   - Menampilkan 5 kartu ringkasan *funnel* per tahap pipeline (jumlah prospek & total potensi nilai `Rp`) serta seluruh 5 panel grafik analitik yang terhubung dengan filter Layanan & Periode global.

8. **Keuangan (`Keuangan` — `FinancePage.jsx`)**
   - Ringkasan **Menunggu Pembayaran**, **Pendapatan Lunas**, dan **Total Faktur**, lengkap dengan porsi lunas per tanggal.
   - Kartu metode pembayaran yang dapat diklik, serta filter layanan, metode, tanggal, dan pencarian nomor faktur/pasien.
   - Daftar faktur dengan tab status (`Semua`, `Lunas`, `Menunggu`) dan panel rincian di sampingnya (modal di layar kecil), termasuk tombol **Tandai lunas** bagi faktur berstatus `Menunggu`.

9. **Tim & Dokter (`Tim` — `TeamPage.jsx`)**
   - Direktori agen layanan pasien & tim medis (*Kelsey*, *Marsha*, *dr. Intan*, *drg. Arif*, *dr. Nisa*) beserta peran, bagian, email, dan beban aktif.
   - Klik baris anggota tim untuk membuka modal rincian termasuk nomor ekstensi telepon internal.

10. **Pengaturan (`Pengaturan` — `SettingsPage.jsx`)**
    - Ubah **Nama administrator** (otomatis disimpan saat keluar fokus input dan digunakan sebagai penulis catatan baru di CRM).
    - Toggle **Animasi antarmuka** dan **Indikator notifikasi belum dibaca**.
    - Tombol **Reset Demo** untuk mengembalikan seluruh data CRM ke kondisi awal bawaan.

---

## Tech Stack & Dependensi

| Teknologi / Library | Versi | Peran |
| :--- | :--- | :--- |
| ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) **React & React DOM** | `19.1.1` | Framework UI & manajemen state komponen |
| ![Vite](https://img.shields.io/badge/Vite-20232A?style=flat-square&logo=vite&logoColor=646CFF) **Vite** | `^6.4.1` | Build tool & server pengembangan cepat |
| ![Lucide React](https://img.shields.io/badge/Lucide_React-20232A?style=flat-square&logo=lucide&logoColor=F56565) **lucide-react** | `^1.88.0` | Library ikon vektor konsisten (`src/components/Icon.jsx`) |
| ![Native CSS](https://img.shields.io/badge/CSS-20232A?style=flat-square&logo=css&logoColor=38BDF8) **Native CSS** | `ES / CSS3` | Styling tema navy & lime (`src/styles/`) dengan CSS Custom Properties, Grid & Flexbox |
| ![JavaScript](https://img.shields.io/badge/JavaScript-20232A?style=flat-square&logo=javascript&logoColor=F7DF1E) **ES Modules & localStorage** | `ESM` | Persistensi data lokal (`useLocalStorage`) tanpa backend eksternal |

---

## Struktur Folder

```text
.
├── index.html                  # Entry HTML utama
├── package.json                # Konfigurasi proyek, skrip & dependensi
├── .gitignore                  # Daftar file/folder yang diabaikan Git
├── CONTRIBUTING.md             # Panduan kontribusi & konvensi kode
├── LICENSE                     # Lisensi MIT
├── README.md                   # Dokumentasi aplikasi
├── docs/
│   └── images/                 # Tangkapan layar tampilan web untuk dokumentasi
└── src/
    ├── main.jsx                # Mount root React ke DOM
    ├── App.jsx                 # Shell aplikasi, state CRM, filter & pencarian global
    ├── components/
    │   ├── Charts.jsx          # Komponen SVG Spark, Mini, Heat, Leads, Donut & Reasons
    │   ├── DataTable.jsx       # Tabel responsif (auto-card di mobile) & StatusPill
    │   ├── Icon.jsx            # Registry ikon terpusat berbasis lucide-react
    │   ├── Initials.jsx        # Avatar inisial pasien
    │   └── Modal.jsx           # Dialog aksesibel (360°, grafik, form & notifikasi)
    ├── data/
    │   └── mockData.js         # Data awal & konfigurasi navigasi, layanan, tim & CRM
    ├── hooks/
    │   └── useLocalStorage.js  # Hook persistensi state ke localStorage + reset
    ├── pages/
    │   ├── AnalyticsPage.jsx   # Halaman Analitik & funnel pipeline
    │   ├── AppointmentsPage.jsx# Halaman Jadwal Janji Temu
    │   ├── ContactsPage.jsx    # Halaman Direktori Pasien & Kontak 360°
    │   ├── DashboardPage.jsx   # Halaman Dasbor Eksekutif
    │   ├── FinancePage.jsx     # Halaman Keuangan & Faktur
    │   ├── FollowUpPage.jsx    # Halaman Antrean Tugas Follow-up
    │   ├── PipelinePage.jsx    # Halaman Kanban Pipeline CRM
    │   ├── ServicesPage.jsx    # Halaman Katalog Layanan Klinik
    │   ├── SettingsPage.jsx    # Halaman Pengaturan & Reset Demo
    │   └── TeamPage.jsx        # Halaman Direktori Tim & Dokter
    ├── styles/
    │   ├── main.css            # Gaya dasar komponen & responsif
    │   ├── shell.css           # Token desain, header, navigasi & drawer
    │   ├── theme.css           # Kartu gelap, panel putih & warna grafik
    │   └── finance.css         # Tata letak halaman Keuangan
    └── utils/
        └── format.js           # Helper format angka, persentase & Rupiah (IDR)
```

---

## Instalasi & Menjalankan Secara Lokal

Prasyarat: **Node.js 18+** dan **npm**.

```bash
# 1. Clone repositori
git clone https://github.com/flabs04/nadi-dasbor-klinik.git
cd nadi-dasbor-klinik

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan (default: http://localhost:5173)
npm run dev

# 4. Build produksi
npm run build

# 5. Pratinjau hasil build produksi
npm run preview
```

---

## Kontribusi & Lisensi

- Baca [CONTRIBUTING.md](./CONTRIBUTING.md) untuk panduan alur kerja Git dan konvensi kode.
- Proyek ini dirilis di bawah lisensi [MIT](./LICENSE).
