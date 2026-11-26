// DanaRumah — data for the Hartono household (fictional), Jakarta.
// All monthly totals are computed from the transactions below, so the
// dashboard, budget bars and report can never disagree with each other.
// Amounts are Indonesian rupiah. November 2026 is the current month,
// with transactions recorded through 26 November.

export const HOUSEHOLD = {
  name: "Keluarga Hartono",
  city: "Jakarta Selatan",
  members: 4,
  currency: "Rp",
};

export const CATEGORIES = [
  { id: "belanja",   name: "Belanja Harian",      budget: 3500000, color: "#1f6b4a", icon: "🛒" },
  { id: "makan",     name: "Makan & Minum",       budget: 1200000, color: "#c97b1e", icon: "🍜" },
  { id: "transport", name: "Transport & Bensin",  budget: 1500000, color: "#2f6fb2", icon: "🛵" },
  { id: "tagihan",   name: "Tagihan & Utilitas",  budget: 2200000, color: "#7a5fb5", icon: "💡" },
  { id: "pendidikan",name: "Pendidikan Anak",    budget: 1800000, color: "#0e7c86", icon: "📚" },
  { id: "kesehatan", name: "Kesehatan",           budget:  800000, color: "#b23a48", icon: "💊" },
  { id: "hiburan",   name: "Hiburan & Langganan", budget:  600000, color: "#8a6d3b", icon: "🎬" },
  { id: "pakaian",   name: "Pakaian & Perawatan", budget:  500000, color: "#4a7c59", icon: "👕" },
];

export const SAVINGS_TARGET = 3000000;

export const MONTHS = [
  { id: "2026-09", label: "September 2026", short: "Sep 2026" },
  { id: "2026-10", label: "Oktober 2026",   short: "Okt 2026" },
  { id: "2026-11", label: "November 2026",  short: "Nov 2026", current: true },
];

// type: "in" (pemasukan) or "out" (pengeluaran). cat "pemasukan" for income rows.
export const TRANSACTIONS = [
  // ---- November 2026 ----
  { d: "2026-11-01", desc: "Gaji bulanan — Ayah", cat: "pemasukan", amt: 12000000, type: "in" },
  { d: "2026-11-01", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 385000, type: "out" },
  { d: "2026-11-01", desc: "Bensin motor", cat: "transport", amt: 60000, type: "out" },
  { d: "2026-11-01", desc: "SPP sekolah anak", cat: "pendidikan", amt: 1500000, type: "out" },
  { d: "2026-11-02", desc: "Warteg — makan siang", cat: "makan", amt: 45000, type: "out" },
  { d: "2026-11-03", desc: "Langganan musik", cat: "hiburan", amt: 54000, type: "out" },
  { d: "2026-11-03", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-11-04", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 512000, type: "out" },
  { d: "2026-11-04", desc: "Obat flu di apotek", cat: "kesehatan", amt: 85000, type: "out" },
  { d: "2026-11-05", desc: "Kopi & sarapan", cat: "makan", amt: 68000, type: "out" },
  { d: "2026-11-05", desc: "Listrik PLN", cat: "tagihan", amt: 685000, type: "out" },
  { d: "2026-11-06", desc: "Buku & alat tulis anak", cat: "pendidikan", amt: 185000, type: "out" },
  { d: "2026-11-06", desc: "Parkir & tol", cat: "transport", amt: 85000, type: "out" },
  { d: "2026-11-07", desc: "Makan malam keluarga", cat: "makan", amt: 285000, type: "out" },
  { d: "2026-11-08", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 298000, type: "out" },
  { d: "2026-11-08", desc: "Baju anak", cat: "pakaian", amt: 220000, type: "out" },
  { d: "2026-11-09", desc: "Bensin motor", cat: "transport", amt: 60000, type: "out" },
  { d: "2026-11-09", desc: "Bioskop akhir pekan", cat: "hiburan", amt: 180000, type: "out" },
  { d: "2026-11-10", desc: "Jajan anak", cat: "makan", amt: 35000, type: "out" },
  { d: "2026-11-10", desc: "Air PDAM", cat: "tagihan", amt: 245000, type: "out" },
  { d: "2026-11-10", desc: "BPJS Kesehatan", cat: "tagihan", amt: 210000, type: "out" },
  { d: "2026-11-10", desc: "Freelance desain — Ibu", cat: "pemasukan", amt: 3500000, type: "in" },
  { d: "2026-11-11", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 645000, type: "out" },
  { d: "2026-11-12", desc: "Les matematika anak", cat: "pendidikan", amt: 350000, type: "out" },
  { d: "2026-11-12", desc: "Ojek online", cat: "transport", amt: 48000, type: "out" },
  { d: "2026-11-13", desc: "Warung makan", cat: "makan", amt: 92000, type: "out" },
  { d: "2026-11-14", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-11-14", desc: "Potong rambut", cat: "pakaian", amt: 100000, type: "out" },
  { d: "2026-11-15", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 342000, type: "out" },
  { d: "2026-11-15", desc: "Internet & TV kabel", cat: "tagihan", amt: 450000, type: "out" },
  { d: "2026-11-15", desc: "Periksa gigi", cat: "kesehatan", amt: 250000, type: "out" },
  { d: "2026-11-16", desc: "Makan malam keluarga", cat: "makan", amt: 320000, type: "out" },
  { d: "2026-11-17", desc: "Parkir & tol", cat: "transport", amt: 72000, type: "out" },
  { d: "2026-11-17", desc: "Mainan anak", cat: "hiburan", amt: 120000, type: "out" },
  { d: "2026-11-18", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 528000, type: "out" },
  { d: "2026-11-18", desc: "Jualan online — Ibu", cat: "pemasukan", amt: 1800000, type: "in" },
  { d: "2026-11-19", desc: "Bensin motor", cat: "transport", amt: 60000, type: "out" },
  { d: "2026-11-20", desc: "Kopi", cat: "makan", amt: 54000, type: "out" },
  { d: "2026-11-20", desc: "Vitamin keluarga", cat: "kesehatan", amt: 130000, type: "out" },
  { d: "2026-11-21", desc: "Ojek online", cat: "transport", amt: 65000, type: "out" },
  { d: "2026-11-22", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 276000, type: "out" },
  { d: "2026-11-23", desc: "Jajan anak", cat: "makan", amt: 42000, type: "out" },
  { d: "2026-11-24", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-11-25", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 434000, type: "out" },
  { d: "2026-11-25", desc: "Makan siang", cat: "makan", amt: 78000, type: "out" },
  { d: "2026-11-25", desc: "Langganan streaming", cat: "hiburan", amt: 149000, type: "out" },
  { d: "2026-11-25", desc: "Bunga tabungan", cat: "pemasukan", amt: 145000, type: "in" },
  // ---- Oktober 2026 ----
  { d: "2026-10-01", desc: "Gaji bulanan — Ayah", cat: "pemasukan", amt: 12000000, type: "in" },
  { d: "2026-10-01", desc: "SPP sekolah anak", cat: "pendidikan", amt: 1500000, type: "out" },
  { d: "2026-10-02", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 402000, type: "out" },
  { d: "2026-10-03", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-10-05", desc: "Listrik PLN", cat: "tagihan", amt: 712000, type: "out" },
  { d: "2026-10-06", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 588000, type: "out" },
  { d: "2026-10-08", desc: "Makan malam keluarga", cat: "makan", amt: 310000, type: "out" },
  { d: "2026-10-09", desc: "Bensin motor", cat: "transport", amt: 60000, type: "out" },
  { d: "2026-10-10", desc: "Air PDAM", cat: "tagihan", amt: 238000, type: "out" },
  { d: "2026-10-10", desc: "BPJS Kesehatan", cat: "tagihan", amt: 210000, type: "out" },
  { d: "2026-10-11", desc: "Freelance desain — Ibu", cat: "pemasukan", amt: 2750000, type: "in" },
  { d: "2026-10-12", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 365000, type: "out" },
  { d: "2026-10-13", desc: "Les matematika anak", cat: "pendidikan", amt: 350000, type: "out" },
  { d: "2026-10-14", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-10-15", desc: "Internet & TV kabel", cat: "tagihan", amt: 450000, type: "out" },
  { d: "2026-10-16", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 610000, type: "out" },
  { d: "2026-10-17", desc: "Warteg — makan siang", cat: "makan", amt: 52000, type: "out" },
  { d: "2026-10-18", desc: "Bioskop akhir pekan", cat: "hiburan", amt: 210000, type: "out" },
  { d: "2026-10-19", desc: "Jualan online — Ibu", cat: "pemasukan", amt: 1400000, type: "in" },
  { d: "2026-10-20", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 388000, type: "out" },
  { d: "2026-10-21", desc: "Ojek online", cat: "transport", amt: 72000, type: "out" },
  { d: "2026-10-22", desc: "Periksa kesehatan anak", cat: "kesehatan", amt: 320000, type: "out" },
  { d: "2026-10-23", desc: "Makan malam keluarga", cat: "makan", amt: 295000, type: "out" },
  { d: "2026-10-24", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-10-25", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 495000, type: "out" },
  { d: "2026-10-26", desc: "Langganan streaming", cat: "hiburan", amt: 149000, type: "out" },
  { d: "2026-10-27", desc: "Baju anak", cat: "pakaian", amt: 265000, type: "out" },
  { d: "2026-10-28", desc: "Kopi & sarapan", cat: "makan", amt: 61000, type: "out" },
  { d: "2026-10-29", desc: "Bunga tabungan", cat: "pemasukan", amt: 138000, type: "in" },
  { d: "2026-10-30", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 341000, type: "out" },
  // ---- September 2026 ----
  { d: "2026-09-01", desc: "Gaji bulanan — Ayah", cat: "pemasukan", amt: 12000000, type: "in" },
  { d: "2026-09-01", desc: "SPP sekolah anak", cat: "pendidikan", amt: 1500000, type: "out" },
  { d: "2026-09-02", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 378000, type: "out" },
  { d: "2026-09-04", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-09-05", desc: "Listrik PLN", cat: "tagihan", amt: 668000, type: "out" },
  { d: "2026-09-07", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 542000, type: "out" },
  { d: "2026-09-08", desc: "Makan malam keluarga", cat: "makan", amt: 275000, type: "out" },
  { d: "2026-09-10", desc: "Air PDAM", cat: "tagihan", amt: 251000, type: "out" },
  { d: "2026-09-10", desc: "BPJS Kesehatan", cat: "tagihan", amt: 210000, type: "out" },
  { d: "2026-09-11", desc: "Freelance desain — Ibu", cat: "pemasukan", amt: 3100000, type: "in" },
  { d: "2026-09-12", desc: "Les matematika anak", cat: "pendidikan", amt: 350000, type: "out" },
  { d: "2026-09-13", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 359000, type: "out" },
  { d: "2026-09-15", desc: "Internet & TV kabel", cat: "tagihan", amt: 450000, type: "out" },
  { d: "2026-09-16", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 601000, type: "out" },
  { d: "2026-09-18", desc: "Jualan online — Ibu", cat: "pemasukan", amt: 1650000, type: "in" },
  { d: "2026-09-19", desc: "Bensin motor", cat: "transport", amt: 60000, type: "out" },
  { d: "2026-09-20", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 322000, type: "out" },
  { d: "2026-09-21", desc: "Makan malam keluarga", cat: "makan", amt: 298000, type: "out" },
  { d: "2026-09-22", desc: "Bioskop akhir pekan", cat: "hiburan", amt: 195000, type: "out" },
  { d: "2026-09-24", desc: "Bensin mobil", cat: "transport", amt: 250000, type: "out" },
  { d: "2026-09-25", desc: "Supermarket — belanja bulanan", cat: "belanja", amt: 468000, type: "out" },
  { d: "2026-09-26", desc: "Langganan streaming", cat: "hiburan", amt: 149000, type: "out" },
  { d: "2026-09-27", desc: "Vitamin keluarga", cat: "kesehatan", amt: 145000, type: "out" },
  { d: "2026-09-28", desc: "Bunga tabungan", cat: "pemasukan", amt: 132000, type: "in" },
  { d: "2026-09-29", desc: "Ojek online", cat: "transport", amt: 58000, type: "out" },
  { d: "2026-09-30", desc: "Belanja mingguan di pasar", cat: "belanja", amt: 305000, type: "out" },
];

// Target tabungan (Rp) untuk bulan berjalan, per bulan.
export const SAVED_BY_MONTH = {
  "2026-09": 3200000,
  "2026-10": 2800000,
  "2026-11": 3000000,
};

export const GOALS = [
  { id: "darurat",  name: "Dana Darurat",              desc: "6 bulan biaya hidup, siap dipakai kapan saja", target: 30000000, saved: 18750000, icon: "🛟" },
  { id: "liburan",  name: "Liburan Keluarga",          desc: "Yogyakarta, 4 hari 3 malam — berangkat Juni 2027", target: 8000000,  saved: 5200000,  icon: "🏖️" },
  { id: "motor",    name: "DP Motor Baru",             desc: "Ganti motor lama yang sudah 9 tahun", target: 6000000,   saved: 2400000,  icon: "🛵" },
  { id: "kuliah",   name: "Pendidikan Anak — Kuliah",  desc: "Tabungan jangka panjang untuk kuliah anak", target: 50000000, saved: 12000000, icon: "🎓" },
];

// Tagihan November 2026. paid = sudah dibayar (dan tercatat sebagai transaksi).
export const BILLS = [
  { id: "spp",       name: "SPP Sekolah Anak",      cat: "pendidikan", due: "2026-11-01", amt: 1500000, paid: true },
  { id: "listrik",   name: "Listrik PLN",           cat: "tagihan",   due: "2026-11-05", amt: 685000,  paid: true },
  { id: "air",       name: "Air PDAM",              cat: "tagihan",   due: "2026-11-10", amt: 245000,  paid: true },
  { id: "bpjs",      name: "BPJS Kesehatan",        cat: "tagihan",   due: "2026-11-10", amt: 210000,  paid: true },
  { id: "internet",  name: "Internet & TV Kabel",   cat: "tagihan",   due: "2026-11-15", amt: 450000,  paid: true },
  { id: "streaming", name: "Langganan Streaming",   cat: "hiburan",   due: "2026-11-25", amt: 149000,  paid: true },
  { id: "cicilan",   name: "Cicilan Motor",         cat: "transport", due: "2026-11-27", amt: 1250000, paid: false },
  { id: "iuran",     name: "Iuran RT/RW & Keamanan",cat: "tagihan",   due: "2026-11-28", amt: 150000,  paid: false },
  { id: "asuransi",  name: "Asuransi Jiwa",         cat: "tagihan",   due: "2026-11-30", amt: 850000,  paid: false },
];

export const TIPS = [
  "Belanja Harian hampir menyentuh batas bulan ini — sisa Rp 80.000 sampai akhir November.",
  "Pendidikan Anak sudah lewat anggaran 13% karena SPP naik dan les tambahan.",
  "Makan di luar turun dibanding Oktober — kebiasaan masak di rumah mulai terasa.",
  "Cicilan motor jatuh tempo besok (27 Nov) — siapkan Rp 1.250.000 dari sisa bulan ini.",
];
