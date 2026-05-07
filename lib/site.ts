export const companyInfo = {
  name: "Bisnis Supply",
  shortName: "BISNIS SUPPLY",
  whatsappNumber: "6285280067810",
  whatsappDisplay: "085280067810",
  email: "ksatriaghassan79@gmail.com",
  address: "Jl. Bendungan Jago 005/006",
  hours: "24 Jam",
  area: "Online",
};

export const whatsappMessage =
  "Halo Bisnis Supply, saya tertarik dengan layanan supplier kebutuhan usaha dan ingin konsultasi gratis.";

export const siteUrl = "https://bisnissupply.co.id";

export const createWhatsAppLink = (message = whatsappMessage) =>
  `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const whatsappLink = createWhatsAppLink();

export const navItems = [
  { label: "Layanan", href: "#produk" },
  { label: "Cara Pesan", href: "#cara-pesan" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export const heroHighlights = [
  "WhatsApp dibalas cepat",
  "Bisa order rutin atau mendadak",
  "Bisa request barang sesuai kebutuhan",
];

export const heroStats = [
  { label: "Estimasi respon", value: "< 15 menit*" },
  { label: "Kategori bisnis", value: "Laundry, kantor, UMKM" },
  { label: "Area layanan", value: "Online, 24 jam" },
];

export const trustBarItems = [
  "Fast response",
  "Flexible order",
  "Supply rutin",
  "Bisa request barang",
  "Konsultasi gratis",
];

export const trustedHighlights = [
  {
    title: "Fast Response",
    description: "Kebutuhan harian dibantu cepat agar operasional tidak tertahan.",
    icon: "MessageCircleMore",
  },
  {
    title: "Supply Rutin",
    description: "Cocok untuk bisnis yang butuh pengadaan mingguan atau bulanan.",
    icon: "RefreshCw",
  },
  {
    title: "Harga Fleksibel",
    description: "Penawaran menyesuaikan volume, kebutuhan, dan ritme order Anda.",
    icon: "BadgePercent",
  },
  {
    title: "Request Barang",
    description: "Jika barang belum ada, kami bantu carikan opsi yang paling relevan.",
    icon: "PackageSearch",
  },
];

export const microTrustSignals = [
  "Fast response",
  "Flexible order",
  "Supply rutin",
  "Invoice tersedia",
  "Bisa request barang",
  "Konsultasi gratis",
];

export const businessMetrics = [
  {
    value: "< 15 menit",
    label: "respon awal WhatsApp",
    description: "Untuk konsultasi awal dan cek kebutuhan operasional.",
  },
  {
    value: "Repeat order",
    label: "mingguan atau bulanan",
    description: "Cocok untuk supply rutin tanpa ribet pesan ulang dari nol.",
  },
  {
    value: "100+ produk",
    label: "kategori kebutuhan usaha",
    description: "Mulai dari laundry, ATK, hingga kebutuhan operasional yang sering dibutuhkan bisnis.",
  },
  {
    value: "Multi kategori",
    label: "jenis bisnis terlayani",
    description: "Laundry, kantor, UMKM, cafe kecil, dan cleaning service.",
  },
];

export const quickOrderSteps = [
  {
    step: "01",
    title: "Chat kebutuhan",
    description: "Sampaikan barang yang dibutuhkan, volume, dan pola pembelian Anda lewat WhatsApp.",
  },
  {
    step: "02",
    title: "Cek stok & harga",
    description: "Kami bantu cek ketersediaan, opsi produk, dan penawaran yang paling sesuai.",
  },
  {
    step: "03",
    title: "Pengiriman / supply rutin",
    description: "Setelah cocok, barang dikirim atau dijadwalkan untuk kebutuhan rutin Anda.",
  },
];

export const productCategories = [
  {
    title: "Detergen Laundry",
    description: "Pilihan detergen untuk kebutuhan laundry harian dengan supply stabil dan kualitas konsisten.",
    stockBadge: "Ready Stock",
    repeatOrderBadge: "Repeat Order Friendly",
    inquiryLabel: "Tanya detergen laundry",
    whatsappMessage:
      "Halo, saya ingin tanya harga dan ketersediaan detergen laundry untuk kebutuhan usaha.",
  },
  {
    title: "Softener",
    description: "Pelembut pakaian untuk hasil akhir lebih rapi, nyaman, dan sesuai kebutuhan layanan Anda.",
    stockBadge: "Flexible Order",
    repeatOrderBadge: "Bisa Supply Rutin",
    inquiryLabel: "Tanya softener",
    whatsappMessage:
      "Halo, saya ingin konsultasi kebutuhan softener untuk usaha dan cek pilihan produk yang tersedia.",
  },
  {
    title: "Parfum Laundry",
    description: "Varian aroma untuk meningkatkan pengalaman pelanggan laundry tanpa proses order yang rumit.",
    stockBadge: "Supply Rutin",
    repeatOrderBadge: "Request Varian",
    inquiryLabel: "Tanya parfum laundry",
    whatsappMessage:
      "Halo, saya ingin tanya ketersediaan dan harga parfum laundry untuk kebutuhan usaha.",
  },
  {
    title: "ATK Kantor",
    description: "Kebutuhan alat tulis dan perlengkapan kantor agar tim tetap fokus ke pekerjaan inti.",
    stockBadge: "Ready Stock",
    repeatOrderBadge: "Invoice Available",
    inquiryLabel: "Tanya ATK kantor",
    whatsappMessage:
      "Halo, saya ingin tanya kebutuhan ATK kantor dan opsi pembelian rutin yang tersedia.",
  },
  {
    title: "Operational Supplies",
    description: "Produk penunjang kebersihan dan operasional untuk bisnis yang ingin belanja lebih efisien.",
    stockBadge: "Flexible Order",
    repeatOrderBadge: "Bisa Kebutuhan Mendadak",
    inquiryLabel: "Tanya operational supplies",
    whatsappMessage:
      "Halo, saya ingin konsultasi kebutuhan operational supplies untuk bisnis saya.",
  },
  {
    title: "Custom Request Products",
    description: "Jika belum ada di daftar, kami bantu sourcing barang sesuai spesifikasi dan budget usaha Anda.",
    stockBadge: "By Request",
    repeatOrderBadge: "Sourcing Support",
    inquiryLabel: "Request produk custom",
    whatsappMessage:
      "Halo, saya ingin request produk custom untuk kebutuhan usaha. Bisa bantu sourcing barang?",
  },
];

export const advantages = [
  "Bisnis Supply membalas WhatsApp cepat agar kebutuhan usaha tidak tertahan terlalu lama.",
  "Bisa untuk repeat order maupun kebutuhan mendadak tanpa proses yang bikin repot.",
  "Kalau barang belum ada, kami bantu carikan opsi yang paling relevan dengan kebutuhan Anda.",
  "Proses pembelian dibuat ringkas supaya tim Anda tetap fokus ke operasional utama.",
  "Komunikasi dibuat jelas, ramah, dan enak diajak koordinasi untuk kebutuhan berulang.",
  "Anda bisa konsultasi dulu untuk menentukan pola supply yang paling efisien.",
];

export const markets = [
  { title: "Laundry", description: "Untuk usaha yang butuh bahan habis pakai stabil dan mudah reorder." },
  { title: "UMKM", description: "Untuk bisnis yang ingin pengadaan lebih cepat tanpa proses ribet." },
  { title: "Kantor", description: "Untuk operasional kantor yang perlu supplier responsif dan rapi." },
  { title: "Cafe Kecil", description: "Untuk kebutuhan pendukung usaha yang sering berubah dan fleksibel." },
  { title: "Cleaning Service", description: "Untuk tim lapangan yang perlu request barang sesuai proyek." },
];

export const businessScenes = [
  {
    title: "Produk siap diproses",
    description: "Menunjukkan Bisnis Supply siap menangani kebutuhan harian dengan tampilan stok yang rapi.",
    image: "/scene-products.svg",
  },
  {
    title: "Proses packing",
    description: "Packing yang rapi membantu membangun kepercayaan bahwa order ditangani secara serius.",
    image: "/scene-packing.svg",
  },
  {
    title: "Pengiriman operasional",
    description: "Membantu customer membayangkan proses pemenuhan kebutuhan yang praktis dan cepat.",
    image: "/scene-delivery.svg",
  },
  {
    title: "Gudang & stok",
    description: "Memberi kesan supplier yang siap support operasional, bukan sekadar tampil bagus di website.",
    image: "/scene-warehouse.svg",
  },
];

export const testimonials = [
  {
    name: "Rina",
    business: "Owner Laundry Harian",
    quote:
      "Responnya cepat, barang rutin aman, dan enak diajak koordinasi kalau ada kebutuhan tambahan.",
  },
  {
    name: "Fajar",
    business: "Tim Operasional Kantor",
    quote:
      "Sangat membantu karena kami tidak perlu cari supplier terpisah untuk kebutuhan kantor dan kebersihan.",
  },
  {
    name: "Salsa",
    business: "UMKM Minuman",
    quote:
      "Kami suka karena bisa tanya dulu, order fleksibel, dan dibantu carikan barang yang sesuai budget.",
  },
];

export const faqs = [
  {
    question: "Bisa order rutin?",
    answer:
      "Bisa. Kami melayani kebutuhan supply rutin mingguan maupun bulanan sesuai pola operasional usaha Anda.",
  },
  {
    question: "Bisa request barang?",
    answer:
      "Bisa. Jika barang yang dibutuhkan belum tersedia di daftar, kami bantu carikan sesuai kebutuhan dan spesifikasi Anda.",
  },
  {
    question: "Minimal order?",
    answer:
      "Minimal order fleksibel tergantung kategori produk dan area pengiriman. Kami akan bantu arahkan opsi yang paling efisien.",
  },
  {
    question: "Area layanan?",
    answer:
      "Kami melayani area lokal dan pengiriman menyesuaikan jangkauan operasional. Hubungi kami untuk cek area layanan terbaru.",
  },
];

export const footerQuickLinks = [
  { label: "Produk", href: "#produk" },
  { label: "Cara Pesan", href: "#cara-pesan" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "FAQ", href: "#faq" },
];

export const footerLinks = [
  "Konsultasi gratis sebelum order",
  "Bisa support pembelian rutin",
  "Invoice tersedia untuk kebutuhan bisnis",
];
