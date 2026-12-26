/**
 * Konfigurasi navigasi utama CRM, dikelompokkan agar jelas antara area utama dan sistem.
 * Untuk menambah halaman baru:
 * 1. Tambahkan entri di NAV_ITEMS
 * 2. Daftarkan ikon di components/Icon.jsx
 * 3. Tambahkan renderer halaman di App.jsx
 */
export const NAV_ITEMS = [
  { id: 'Dasbor', label: 'Dasbor', icon: 'home', group: 'main', top: 'text' },
  { id: 'Pipeline', label: 'Pipeline CRM', icon: 'kanban', group: 'main', top: 'text', short: 'Pipeline' },
  { id: 'Pasien', label: 'Pasien & Kontak', icon: 'users', group: 'main', top: 'text', short: 'Pasien' },
  { id: 'Follow-up', label: 'Tugas Follow-up', icon: 'checkSquare', group: 'main', top: 'icon' },
  { id: 'Janji Temu', label: 'Janji Temu', icon: 'calendar', group: 'main', top: 'text' },
  { id: 'Layanan', label: 'Layanan', icon: 'layers', group: 'main', top: 'icon' },
  { id: 'Analitik', label: 'Analitik', icon: 'chart', group: 'main', top: 'icon' },
  { id: 'Keuangan', label: 'Keuangan', icon: 'money', group: 'main', top: 'text' },
  { id: 'Tim', label: 'Tim & Dokter', icon: 'phone', group: 'foot', top: 'icon' },
  { id: 'Pengaturan', label: 'Pengaturan', icon: 'settings', group: 'foot' },
];

export const SERVICES = ['Semua layanan', 'Klinik umum', 'Klinik gigi', 'Klinik anak'];

export const PERIODS = ['Bulan ini', 'Bulan lalu', '7 hari terakhir'];

export const PIPELINE_STAGES = [
  { id: 'baru', label: 'Prospek Baru', accent: '#5fae00' },
  { id: 'dihubungi', label: 'Dihubungi', accent: '#3987e5' },
  { id: 'terjadwal', label: 'Terjadwal', accent: '#d95926' },
  { id: 'konsultasi', label: 'Konsultasi', accent: '#9085e9' },
  { id: 'pasien', label: 'Pasien Aktif', accent: '#c98500' },
];

export const CHANNELS = ['Langsung', 'Facebook', 'Pencarian organik', 'Instagram', 'Iklan pencarian'];
export const CHANNEL_COLORS = ['#5fae00', '#3987e5', '#d95926', '#9085e9', '#c98500'];
export const CHANNEL_SHARES = [36, 27, 16, 7, 14];

export const KPI_METRICS = [
  { label: 'Prospek pasien baru', icon: 'users', base: 4556, growth: 60 },
  { label: 'Janji terjadwal', icon: 'calendar', base: 1856, growth: 45 },
  { label: 'Tingkat konversi', icon: 'conversion', base: 28.56, growth: 35, isPercent: true },
  { label: 'Penggunaan SMS', icon: 'sms', base: 3856, growth: 25 },
];

export const CHART_TITLES = [
  'Pesan suara per hari',
  'Prospek pasien per hari',
  'Agen berkinerja terbaik',
  '5 kanal pemasaran teratas',
  'Alasan belum memesan',
];

export const TOP_AGENTS = [
  { metric: 'Respons prospek', name: 'Kelsey', score: 27 },
  { metric: 'Janji terbanyak', name: 'Marsha', score: 22 },
  { metric: 'Konversi tertinggi', name: 'Marsha', score: 88 },
];

export const SERVICE_CATALOG = [
  {
    name: 'Klinik umum',
    icon: 'layers',
    description: 'Pemeriksaan kesehatan umum, konsultasi gejala, dan rujukan medis.',
    leadsCount: 2415,
    avgTicket: 250000,
    conversionRate: '31%',
  },
  {
    name: 'Klinik gigi',
    icon: 'users',
    description: 'Scaling, tambal gigi, ortodonti, dan perawatan estetika dental.',
    leadsCount: 1321,
    avgTicket: 650000,
    conversionRate: '28%',
  },
  {
    name: 'Klinik anak',
    icon: 'home',
    description: 'Imunisasi, pemantauan tumbuh kembang, dan konsultasi pediatrik.',
    leadsCount: 820,
    avgTicket: 325000,
    conversionRate: '34%',
  },
];

export const INITIAL_LEADS = [
  {
    id: 'LD-101',
    name: 'Nadia Putri',
    phone: '0812-3401-8890',
    email: 'nadia.putri@contoh.test',
    service: 'Klinik gigi',
    channel: 'Instagram',
    stage: 'terjadwal',
    priority: 'Tinggi',
    estimatedValue: 850000,
    agent: 'Kelsey',
    lastContact: 'Hari ini, 09.10',
    notes: [
      { id: 'n1', author: 'Kelsey', time: 'Hari ini, 09.10', text: 'Pasien tertarik paket scaling + konsultasi kawat gigi.' },
    ],
  },
  {
    id: 'LD-102',
    name: 'Raka Wijaya',
    phone: '0813-9921-1142',
    email: 'raka.wijaya@contoh.test',
    service: 'Klinik umum',
    channel: 'Pencarian organik',
    stage: 'baru',
    priority: 'Sedang',
    estimatedValue: 250000,
    agent: 'Marsha',
    lastContact: 'Hari ini, 08.45',
    notes: [
      { id: 'n2', author: 'Sistem', time: 'Hari ini, 08.45', text: 'Formulir web masuk untuk pemeriksaan tekanan darah rutin.' },
    ],
  },
  {
    id: 'LD-103',
    name: 'Sinta Larasati',
    phone: '0856-7712-3304',
    email: 'sinta.larasati@contoh.test',
    service: 'Klinik anak',
    channel: 'Facebook',
    stage: 'dihubungi',
    priority: 'Tinggi',
    estimatedValue: 450000,
    agent: 'Kelsey',
    lastContact: 'Kemarin, 16.20',
    notes: [
      { id: 'n3', author: 'Kelsey', time: 'Kemarin, 16.20', text: 'Sudah dikirim jadwal vaksin anak via WhatsApp, menunggu konfirmasi jam.' },
    ],
  },
  {
    id: 'LD-104',
    name: 'Bima Pratama',
    phone: '0821-4450-9081',
    email: 'bima.pratama@contoh.test',
    service: 'Klinik gigi',
    channel: 'Iklan pencarian',
    stage: 'konsultasi',
    priority: 'Tinggi',
    estimatedValue: 1450000,
    agent: 'Marsha',
    lastContact: 'Hari ini, 11.00',
    notes: [
      { id: 'n4', author: 'Marsha', time: 'Hari ini, 11.00', text: 'Sedang konsultasi awal dengan drg. Arif untuk rencana perawatan saluran akar.' },
    ],
  },
  {
    id: 'LD-105',
    name: 'Ayu Mahendra',
    phone: '0811-2088-6543',
    email: 'ayu.mahendra@contoh.test',
    service: 'Klinik umum',
    channel: 'Langsung',
    stage: 'pasien',
    priority: 'Normal',
    estimatedValue: 300000,
    agent: 'Kelsey',
    lastContact: 'Kemarin, 14.30',
    notes: [
      { id: 'n5', author: 'Kelsey', time: 'Kemarin, 14.30', text: 'Pembayaran selesai, dijadwalkan kontrol ulang bulan depan.' },
    ],
  },
  {
    id: 'LD-106',
    name: 'Dimas Santoso',
    phone: '0817-5540-2190',
    email: 'dimas.santoso@contoh.test',
    service: 'Klinik anak',
    channel: 'Instagram',
    stage: 'baru',
    priority: 'Sedang',
    estimatedValue: 350000,
    agent: 'Marsha',
    lastContact: 'Hari ini, 10.15',
    notes: [
      { id: 'n6', author: 'Sistem', time: 'Hari ini, 10.15', text: 'DM Instagram menanyakan biaya cek tumbuh kembang anak.' },
    ],
  },
  {
    id: 'LD-107',
    name: 'Clarissa Tan',
    phone: '0818-7731-4092',
    email: 'clarissa.tan@contoh.test',
    service: 'Klinik gigi',
    channel: 'Langsung',
    stage: 'pasien',
    priority: 'Tinggi',
    estimatedValue: 2200000,
    agent: 'Marsha',
    lastContact: '2 hari lalu',
    notes: [
      { id: 'n7', author: 'Marsha', time: '2 hari lalu', text: 'Pasien VIP perawatan whitening dan kontrol berkala.' },
    ],
  },
  {
    id: 'LD-108',
    name: 'Hendra Kusuma',
    phone: '0812-8874-1200',
    email: 'hendra.kusuma@contoh.test',
    service: 'Klinik umum',
    channel: 'Facebook',
    stage: 'dihubungi',
    priority: 'Normal',
    estimatedValue: 225000,
    agent: 'Kelsey',
    lastContact: 'Kemarin, 13.00',
    notes: [
      { id: 'n8', author: 'Kelsey', time: 'Kemarin, 13.00', text: 'Ditelepon sekali, minta dihubungi kembali sore ini.' },
    ],
  },
];

export const INITIAL_PATIENTS = [
  {
    id: 'PS-2041',
    name: 'Nadia Putri',
    phone: '0812-3401-8890',
    email: 'nadia.putri@contoh.test',
    segment: 'Pasien Aktif',
    service: 'Klinik gigi',
    doctor: 'drg. Arif',
    lastVisit: '04 Des 2026',
    visitsCount: 4,
    lifetimeValue: 1850000,
    channel: 'Instagram',
    notes: 'Preferensi jadwal pagi (08.00 - 10.00 WIB).',
  },
  {
    id: 'PS-2042',
    name: 'Clarissa Tan',
    phone: '0818-7731-4092',
    email: 'clarissa.tan@contoh.test',
    segment: 'VIP',
    service: 'Klinik gigi',
    doctor: 'drg. Arif',
    lastVisit: '05 Des 2026',
    visitsCount: 9,
    lifetimeValue: 6450000,
    channel: 'Langsung',
    notes: 'Member paket perawatan dental tahunan.',
  },
  {
    id: 'PS-2043',
    name: 'Ayu Mahendra',
    phone: '0811-2088-6543',
    email: 'ayu.mahendra@contoh.test',
    segment: 'Pasien Aktif',
    service: 'Klinik umum',
    doctor: 'dr. Intan',
    lastVisit: '06 Des 2026',
    visitsCount: 3,
    lifetimeValue: 900000,
    channel: 'Langsung',
    notes: 'Kontrol tekanan darah rutin tiap bulan.',
  },
  {
    id: 'PS-2044',
    name: 'Bima Pratama',
    phone: '0821-4450-9081',
    email: 'bima.pratama@contoh.test',
    segment: 'Prospek',
    service: 'Klinik gigi',
    doctor: 'drg. Arif',
    lastVisit: 'Belum berkunjung',
    visitsCount: 0,
    lifetimeValue: 0,
    channel: 'Iklan pencarian',
    notes: 'Dalam tahap konsultasi perawatan saluran akar.',
  },
  {
    id: 'PS-2045',
    name: 'Sinta Larasati',
    phone: '0856-7712-3304',
    email: 'sinta.larasati@contoh.test',
    segment: 'Pasien Aktif',
    service: 'Klinik anak',
    doctor: 'dr. Nisa',
    lastVisit: '28 Nov 2026',
    visitsCount: 5,
    lifetimeValue: 1625000,
    channel: 'Facebook',
    notes: 'Orang tua dari ananda Kenzo (imunisasi berkala).',
  },
  {
    id: 'PS-2046',
    name: 'Raka Wijaya',
    phone: '0813-9921-1142',
    email: 'raka.wijaya@contoh.test',
    segment: 'Prospek',
    service: 'Klinik umum',
    doctor: 'dr. Intan',
    lastVisit: 'Belum berkunjung',
    visitsCount: 0,
    lifetimeValue: 0,
    channel: 'Pencarian organik',
    notes: 'Prospek baru dari form website klinik.',
  },
];

export const INITIAL_APPOINTMENTS = [
  { id: 'APT-01', name: 'Nadia Putri', service: 'Klinik gigi', doctor: 'drg. Arif', time: '08.30', method: 'Tatap muka', status: 'Terkonfirmasi' },
  { id: 'APT-02', name: 'Raka Wijaya', service: 'Klinik umum', doctor: 'dr. Intan', time: '09.15', method: 'Tatap muka', status: 'Menunggu' },
  { id: 'APT-03', name: 'Sinta Larasati', service: 'Klinik anak', doctor: 'dr. Nisa', time: '10.00', method: 'Video', status: 'Terkonfirmasi' },
  { id: 'APT-04', name: 'Bima Pratama', service: 'Klinik gigi', doctor: 'drg. Arif', time: '11.30', method: 'Tatap muka', status: 'Terkonfirmasi' },
  { id: 'APT-05', name: 'Ayu Mahendra', service: 'Klinik umum', doctor: 'dr. Intan', time: '13.00', method: 'Video', status: 'Menunggu' },
  { id: 'APT-06', name: 'Dimas Santoso', service: 'Klinik anak', doctor: 'dr. Nisa', time: '14.45', method: 'Tatap muka', status: 'Terkonfirmasi' },
];

export const INITIAL_FOLLOWUPS = [
  {
    id: 'FU-01',
    leadName: 'Sinta Larasati',
    channel: 'WhatsApp',
    task: 'Kirim pengingat jadwal imunisasi anak & konfirmasi jam hadir',
    due: 'Hari ini, 14.00',
    priority: 'Tinggi',
    assignee: 'Kelsey',
    done: false,
  },
  {
    id: 'FU-02',
    leadName: 'Raka Wijaya',
    channel: 'Telepon',
    task: 'Hubungi prospek baru form website untuk penawaran cek kesehatan',
    due: 'Hari ini, 15.30',
    priority: 'Tinggi',
    assignee: 'Marsha',
    done: false,
  },
  {
    id: 'FU-03',
    leadName: 'Hendra Kusuma',
    channel: 'Telepon',
    task: 'Follow-up kedua sesuai permintaan pasien pada sore hari',
    due: 'Hari ini, 16.30',
    priority: 'Sedang',
    assignee: 'Kelsey',
    done: false,
  },
  {
    id: 'FU-04',
    leadName: 'Dimas Santoso',
    channel: 'SMS',
    task: 'Kirim estimasi biaya konsultasi tumbuh kembang anak',
    due: 'Besok, 09.00',
    priority: 'Normal',
    assignee: 'Marsha',
    done: false,
  },
  {
    id: 'FU-05',
    leadName: 'Nadia Putri',
    channel: 'WhatsApp',
    task: 'Kirim lokasi klinik & pengingat H-1 scaling gigi',
    due: 'Selesai hari ini',
    priority: 'Normal',
    assignee: 'Kelsey',
    done: true,
  },
];

export const INITIAL_INVOICES = [
  { id: 'INV-1048', patient: 'Nadia Putri', service: 'Klinik gigi', amount: 450000, method: 'QRIS', date: '07 Des 2026', status: 'Lunas' },
  { id: 'INV-1049', patient: 'Raka Wijaya', service: 'Klinik umum', amount: 225000, method: 'Transfer', date: '07 Des 2026', status: 'Menunggu' },
  { id: 'INV-1050', patient: 'Sinta Larasati', service: 'Klinik anak', amount: 300000, method: 'Debit', date: '06 Des 2026', status: 'Lunas' },
  { id: 'INV-1051', patient: 'Bima Pratama', service: 'Klinik gigi', amount: 650000, method: 'QRIS', date: '06 Des 2026', status: 'Menunggu' },
  { id: 'INV-1052', patient: 'Ayu Mahendra', service: 'Klinik umum', amount: 150000, method: 'Tunai', date: '05 Des 2026', status: 'Lunas' },
  { id: 'INV-1053', patient: 'Clarissa Tan', service: 'Klinik gigi', amount: 1250000, method: 'Kartu Kredit', date: '05 Des 2026', status: 'Lunas' },
];

export const TEAM_DIRECTORY = [
  { name: 'Kelsey', role: 'Agen CRM Senior', division: 'Layanan pasien', email: 'kelsey@nadi-klinik.test', ext: '201', activeDeals: 14 },
  { name: 'Marsha', role: 'Agen Konversi', division: 'Layanan pasien', email: 'marsha@nadi-klinik.test', ext: '202', activeDeals: 19 },
  { name: 'dr. Intan', role: 'Dokter Umum', division: 'Tim medis', email: 'intan@nadi-klinik.test', ext: '203', activeDeals: 8 },
  { name: 'drg. Arif', role: 'Dokter Gigi', division: 'Tim medis', email: 'arif@nadi-klinik.test', ext: '204', activeDeals: 11 },
  { name: 'dr. Nisa', role: 'Dokter Anak', division: 'Tim medis', email: 'nisa@nadi-klinik.test', ext: '205', activeDeals: 7 },
];
